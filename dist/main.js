var t = Object.create,
  e = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  i = Object.getOwnPropertyNames,
  r = Object.getPrototypeOf,
  s = Object.prototype.hasOwnProperty,
  o = (t, e, n) => () => {
    if (n) throw n[0];
    try {
      return (t && (e = t((t = 0))), e);
    } catch (i) {
      throw ((n = [i]), i);
    }
  },
  a = (t, e) => () => (
    e || (t((e = { exports: {} }).exports, e), (t = null)),
    e.exports
  ),
  l = (t, n) => {
    let i = {};
    for (var r in t) e(i, r, { get: t[r], enumerable: !0 });
    return (n || e(i, Symbol.toStringTag, { value: "Module" }), i);
  },
  c = (o, a, l) => (
    (l = null != o ? t(r(o)) : {}),
    ((t, r, o, a) => {
      if ((r && "object" == typeof r) || "function" == typeof r)
        for (var l, c = i(r), p = 0, h = c.length; p < h; p++)
          ((l = c[p]),
            s.call(t, l) ||
              l === o ||
              e(t, l, {
                get: ((t) => r[t]).bind(null, l),
                enumerable: !(a = n(r, l)) || a.enumerable,
              }));
      return t;
    })(
      !a && o && o.__esModule && s.call(o, "default")
        ? l
        : e(l, "default", { value: o, enumerable: !0 }),
      o,
    )
  ),
  p = [],
  h = new WeakMap();
var u = {
    silent: Number.NEGATIVE_INFINITY,
    fatal: 0,
    error: 0,
    warn: 1,
    log: 2,
    info: 3,
    success: 3,
    fail: 3,
    ready: 3,
    start: 3,
    box: 3,
    debug: 4,
    trace: 5,
    verbose: Number.POSITIVE_INFINITY,
  },
  d = {
    silent: { level: -1 },
    fatal: { level: u.fatal },
    error: { level: u.error },
    warn: { level: u.warn },
    log: { level: u.log },
    info: { level: u.info },
    success: { level: u.success },
    fail: { level: u.fail },
    ready: { level: u.info },
    start: { level: u.info },
    box: { level: u.info },
    debug: { level: u.debug },
    trace: { level: u.trace },
    verbose: { level: u.verbose },
  };
function v(t) {
  if (null === t || "object" != typeof t) return !1;
  const e = Object.getPrototypeOf(t);
  return (
    (null === e ||
      e === Object.prototype ||
      null === Object.getPrototypeOf(e)) &&
    !(Symbol.iterator in t) &&
    (!(Symbol.toStringTag in t) ||
      "[object Module]" === Object.prototype.toString.call(t))
  );
}
function m(t, e, n = ".", i) {
  if (!v(e)) return m(t, {}, n, i);
  const r = Object.assign({}, e);
  for (const s in t) {
    if ("__proto__" === s || "constructor" === s) continue;
    const e = t[s];
    null != e &&
      ((i && i(r, s, e, n)) ||
        (Array.isArray(e) && Array.isArray(r[s])
          ? (r[s] = [...e, ...r[s]])
          : v(e) && v(r[s])
            ? (r[s] = m(e, r[s], (n ? `${n}.` : "") + s.toString(), i))
            : (r[s] = e)));
  }
  return r;
}
var f,
  g = (...t) => t.reduce((t, e) => m(t, e, "", f), {});
function b(t) {
  return (
    (e = t),
    "[object Object]" === Object.prototype.toString.call(e) &&
      !(!t.message && !t.args) &&
      !t.stack
  );
  var e;
}
var w = !1,
  _ = [],
  y = class t {
    options;
    _lastLog;
    _mockFn;
    constructor(t = {}) {
      const e = t.types || d;
      this.options = g(
        {
          ...t,
          defaults: { ...t.defaults },
          level: x(t.level, e),
          reporters: [...(t.reporters || [])],
        },
        {
          types: d,
          throttle: 1e3,
          throttleMin: 5,
          formatOptions: { date: !0, colors: !1, compact: !0 },
        },
      );
      for (const n in e) {
        const t = { type: n, ...this.options.defaults, ...e[n] };
        ((this[n] = this._wrapLogFn(t)),
          (this[n].raw = this._wrapLogFn(t, !0)));
      }
      (this.options.mockFn && this.mockTypes(), (this._lastLog = {}));
    }
    get level() {
      return this.options.level;
    }
    set level(t) {
      this.options.level = x(t, this.options.types, this.options.level);
    }
    prompt(t, e) {
      if (!this.options.prompt) throw new Error("prompt is not supported!");
      return this.options.prompt(t, e);
    }
    create(e) {
      const n = new t({ ...this.options, ...e });
      return (this._mockFn && n.mockTypes(this._mockFn), n);
    }
    withDefaults(t) {
      return this.create({
        ...this.options,
        defaults: { ...this.options.defaults, ...t },
      });
    }
    withTag(t) {
      return this.withDefaults({
        tag: this.options.defaults.tag
          ? this.options.defaults.tag + ":" + t
          : t,
      });
    }
    addReporter(t) {
      return (this.options.reporters.push(t), this);
    }
    removeReporter(t) {
      if (t) {
        const e = this.options.reporters.indexOf(t);
        if (-1 !== e) return this.options.reporters.splice(e, 1);
      } else this.options.reporters.splice(0);
      return this;
    }
    setReporters(t) {
      return ((this.options.reporters = Array.isArray(t) ? t : [t]), this);
    }
    wrapAll() {
      (this.wrapConsole(), this.wrapStd());
    }
    restoreAll() {
      (this.restoreConsole(), this.restoreStd());
    }
    wrapConsole() {
      for (const t in this.options.types)
        (console["__" + t] || (console["__" + t] = console[t]),
          (console[t] = this[t].raw));
    }
    restoreConsole() {
      for (const t in this.options.types)
        console["__" + t] &&
          ((console[t] = console["__" + t]), delete console["__" + t]);
    }
    wrapStd() {
      (this._wrapStream(this.options.stdout, "log"),
        this._wrapStream(this.options.stderr, "log"));
    }
    _wrapStream(t, e) {
      t &&
        (t.__write || (t.__write = t.write),
        (t.write = (t) => {
          this[e].raw(String(t).trim());
        }));
    }
    restoreStd() {
      (this._restoreStream(this.options.stdout),
        this._restoreStream(this.options.stderr));
    }
    _restoreStream(t) {
      t && t.__write && ((t.write = t.__write), delete t.__write);
    }
    pauseLogs() {
      w = !0;
    }
    resumeLogs() {
      w = !1;
      const t = _.splice(0);
      for (const e of t) e[0]._logFn(e[1], e[2]);
    }
    mockTypes(t) {
      const e = t || this.options.mockFn;
      if (((this._mockFn = e), "function" == typeof e))
        for (const n in this.options.types)
          ((this[n] = e(n, this.options.types[n]) || this[n]),
            (this[n].raw = this[n]));
    }
    _wrapLogFn(t, e) {
      return (...n) => {
        if (!w) return this._logFn(t, n, e);
        _.push([this, t, n, e]);
      };
    }
    _logFn(t, e, n) {
      if ((t.level || 0) > this.level) return !1;
      const i = {
        date: new Date(),
        args: [],
        ...t,
        level: x(t.level, this.options.types),
      };
      (!n && 1 === e.length && b(e[0])
        ? Object.assign(i, e[0])
        : (i.args = [...e]),
        i.message && (i.args.unshift(i.message), delete i.message),
        i.additional &&
          (Array.isArray(i.additional) ||
            (i.additional = i.additional.split("\n")),
          i.args.push("\n" + i.additional.join("\n")),
          delete i.additional),
        (i.type = "string" == typeof i.type ? i.type.toLowerCase() : "log"),
        (i.tag = "string" == typeof i.tag ? i.tag : ""));
      const r = (t = !1) => {
        const e = (this._lastLog.count || 0) - this.options.throttleMin;
        if (this._lastLog.object && e > 0) {
          const t = [...this._lastLog.object.args];
          (e > 1 && t.push(`(repeated ${e} times)`),
            this._log({ ...this._lastLog.object, args: t }),
            (this._lastLog.count = 1));
        }
        t && ((this._lastLog.object = i), this._log(i));
      };
      clearTimeout(this._lastLog.timeout);
      const s =
        this._lastLog.time && i.date
          ? i.date.getTime() - this._lastLog.time.getTime()
          : 0;
      if (((this._lastLog.time = i.date), s < this.options.throttle))
        try {
          const t = JSON.stringify([i.type, i.tag, i.args]),
            e = this._lastLog.serialized === t;
          if (
            ((this._lastLog.serialized = t),
            e &&
              ((this._lastLog.count = (this._lastLog.count || 0) + 1),
              this._lastLog.count > this.options.throttleMin))
          )
            return void (this._lastLog.timeout = setTimeout(
              r,
              this.options.throttle,
            ));
        } catch {}
      r(!0);
    }
    _log(t) {
      for (const e of this.options.reporters)
        e.log(t, { options: this.options });
    }
  };
function x(t, e = {}, n = 3) {
  return void 0 === t
    ? n
    : "number" == typeof t
      ? t
      : e[t] && void 0 !== e[t].level
        ? e[t].level
        : n;
}
((y.prototype.add = y.prototype.addReporter),
  (y.prototype.remove = y.prototype.removeReporter),
  (y.prototype.clear = y.prototype.removeReporter),
  (y.prototype.withScope = y.prototype.withTag),
  (y.prototype.mock = y.prototype.mockTypes),
  (y.prototype.pause = y.prototype.pauseLogs),
  (y.prototype.resume = y.prototype.resumeLogs));
var C = class {
  options;
  defaultColor;
  levelColorMap;
  typeColorMap;
  constructor(t) {
    ((this.options = { ...t }),
      (this.defaultColor = "#7f8c8d"),
      (this.levelColorMap = { 0: "#c0392b", 1: "#f39c12", 3: "#00BCD4" }),
      (this.typeColorMap = { success: "#2ecc71" }));
  }
  _getLogFn(t) {
    return t < 1
      ? console.__error || console.error
      : 1 === t
        ? console.__warn || console.warn
        : console.__log || console.log;
  }
  log(t) {
    const e = this._getLogFn(t.level),
      n = "log" === t.type ? "" : t.type,
      i = t.tag || "",
      r = `\n      background: ${this.typeColorMap[t.type] || this.levelColorMap[t.level] || this.defaultColor};\n      border-radius: 0.5em;\n      color: white;\n      font-weight: bold;\n      padding: 2px 0.5em;\n    `,
      s = `%c${[i, n].filter(Boolean).join(":")}`;
    "string" == typeof t.args[0]
      ? e(`${s}%c ${t.args[0]}`, r, "", ...t.args.slice(1))
      : e(s, r, ...t.args);
  }
};
function P(t = {}) {
  return (function (t = {}) {
    return new y(t);
  })({
    reporters: t.reporters || [new C({})],
    prompt: (t, e = {}) =>
      "confirm" === e.type
        ? Promise.resolve(confirm(t))
        : Promise.resolve(prompt(t)),
    ...t,
  });
}
P();
var E = P({ defaults: { tag: "minhub" } });
var k = new TextEncoder();
function S(t, e, n) {
  t.length > 50
    ? (function (t, e, n) {
        k.encodeInto(t, e.subarray(n));
      })(t, e, n)
    : (function (t, e, n) {
        const i = t.length;
        let r = n,
          s = 0;
        for (; s < i;) {
          let n = t.charCodeAt(s++);
          if (4294967168 & n) {
            if (4294965248 & n) {
              if (n >= 55296 && n <= 56319 && s < i) {
                const e = t.charCodeAt(s);
                56320 == (64512 & e) &&
                  (++s, (n = ((1023 & n) << 10) + (1023 & e) + 65536));
              }
              4294901760 & n
                ? ((e[r++] = ((n >> 18) & 7) | 240),
                  (e[r++] = ((n >> 12) & 63) | 128),
                  (e[r++] = ((n >> 6) & 63) | 128))
                : ((e[r++] = ((n >> 12) & 15) | 224),
                  (e[r++] = ((n >> 6) & 63) | 128));
            } else e[r++] = ((n >> 6) & 31) | 192;
            e[r++] = (63 & n) | 128;
          } else e[r++] = n;
        }
      })(t, e, n);
}
function V(t, e, n) {
  let i = e;
  const r = i + n,
    s = [];
  let o = "";
  for (; i < r;) {
    const e = t[i++];
    if (128 & e)
      if (192 == (224 & e)) {
        const n = 63 & t[i++];
        s.push(((31 & e) << 6) | n);
      } else if (224 == (240 & e)) {
        const n = 63 & t[i++],
          r = 63 & t[i++];
        s.push(((31 & e) << 12) | (n << 6) | r);
      } else if (240 == (248 & e)) {
        let n =
          ((7 & e) << 18) |
          ((63 & t[i++]) << 12) |
          ((63 & t[i++]) << 6) |
          (63 & t[i++]);
        (n > 65535 &&
          ((n -= 65536),
          s.push(((n >>> 10) & 1023) | 55296),
          (n = 56320 | (1023 & n))),
          s.push(n));
      } else s.push(e);
    else s.push(e);
    s.length >= 4096 && ((o += String.fromCharCode(...s)), (s.length = 0));
  }
  return (s.length > 0 && (o += String.fromCharCode(...s)), o);
}
var M = new TextDecoder();
function L(t, e, n) {
  return n > 200
    ? (function (t, e, n) {
        const i = t.subarray(e, e + n);
        return M.decode(i);
      })(t, e, n)
    : V(t, e, n);
}
var D = class {
    type;
    data;
    constructor(t, e) {
      ((this.type = t), (this.data = e));
    }
  },
  O = class t extends Error {
    constructor(e) {
      super(e);
      const n = Object.create(t.prototype);
      (Object.setPrototypeOf(this, n),
        Object.defineProperty(this, "name", {
          configurable: !0,
          enumerable: !1,
          value: t.name,
        }));
    }
  };
function T(t, e, n) {
  const i = Math.floor(n / 4294967296),
    r = n;
  (t.setUint32(e, i), t.setUint32(e + 4, r));
}
function A(t, e) {
  return 4294967296 * t.getInt32(e) + t.getUint32(e + 4);
}
var j = {
    type: -1,
    encode: function (t) {
      return t instanceof Date
        ? (function ({ sec: t, nsec: e }) {
            if (t >= 0 && e >= 0 && t <= 17179869183) {
              if (0 === e && t <= 4294967295) {
                const e = new Uint8Array(4);
                return (new DataView(e.buffer).setUint32(0, t), e);
              }
              {
                const n = t / 4294967296,
                  i = 4294967295 & t,
                  r = new Uint8Array(8),
                  s = new DataView(r.buffer);
                return (
                  s.setUint32(0, (e << 2) | (3 & n)),
                  s.setUint32(4, i),
                  r
                );
              }
            }
            {
              const n = new Uint8Array(12),
                i = new DataView(n.buffer);
              return (i.setUint32(0, e), T(i, 4, t), n);
            }
          })(
            (function (t) {
              const e = t.getTime(),
                n = Math.floor(e / 1e3),
                i = 1e6 * (e - 1e3 * n),
                r = Math.floor(i / 1e9);
              return { sec: n + r, nsec: i - 1e9 * r };
            })(t),
          )
        : null;
    },
    decode: function (t) {
      const e = (function (t) {
        const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
        switch (t.byteLength) {
          case 4:
            return { sec: e.getUint32(0), nsec: 0 };
          case 8: {
            const t = e.getUint32(0);
            return {
              sec: 4294967296 * (3 & t) + e.getUint32(4),
              nsec: t >>> 2,
            };
          }
          case 12:
            return { sec: A(e, 4), nsec: e.getUint32(0) };
          default:
            throw new O(
              `Unrecognized data size for timestamp (expected 4, 8, or 12): ${t.length}`,
            );
        }
      })(t);
      return new Date(1e3 * e.sec + e.nsec / 1e6);
    },
  },
  I = class t {
    static defaultCodec = new t();
    __brand;
    builtInEncoders = [];
    builtInDecoders = [];
    encoders = [];
    decoders = [];
    constructor() {
      this.register(j);
    }
    register({ type: t, encode: e, decode: n }) {
      if (t >= 0) ((this.encoders[t] = e), (this.decoders[t] = n));
      else {
        const i = -1 - t;
        ((this.builtInEncoders[i] = e), (this.builtInDecoders[i] = n));
      }
    }
    tryToEncode(t, e) {
      for (let n = 0; n < this.builtInEncoders.length; n++) {
        const i = this.builtInEncoders[n];
        if (null != i) {
          const r = i(t, e);
          if (null != r) {
            return new D(-1 - n, r);
          }
        }
      }
      for (let n = 0; n < this.encoders.length; n++) {
        const i = this.encoders[n];
        if (null != i) {
          const r = i(t, e);
          if (null != r) return new D(n, r);
        }
      }
      return t instanceof D ? t : null;
    }
    decode(t, e, n) {
      const i = e < 0 ? this.builtInDecoders[-1 - e] : this.decoders[e];
      return i ? i(t, e, n) : new D(e, t);
    }
  };
function z(t) {
  return t instanceof Uint8Array
    ? t
    : ArrayBuffer.isView(t)
      ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength)
      : (function (t) {
            return (
              t instanceof ArrayBuffer ||
              ("undefined" != typeof SharedArrayBuffer &&
                t instanceof SharedArrayBuffer)
            );
          })(t)
        ? new Uint8Array(t)
        : Uint8Array.from(t);
}
var B = class t {
  extensionCodec;
  context;
  useBigInt64;
  maxDepth;
  initialBufferSize;
  sortKeys;
  forceFloat32;
  ignoreUndefined;
  forceIntegerToFloat;
  pos;
  view;
  bytes;
  entered = !1;
  constructor(t) {
    ((this.extensionCodec = t?.extensionCodec ?? I.defaultCodec),
      (this.context = t?.context),
      (this.useBigInt64 = t?.useBigInt64 ?? !1),
      (this.maxDepth = t?.maxDepth ?? 100),
      (this.initialBufferSize = t?.initialBufferSize ?? 2048),
      (this.sortKeys = t?.sortKeys ?? !1),
      (this.forceFloat32 = t?.forceFloat32 ?? !1),
      (this.ignoreUndefined = t?.ignoreUndefined ?? !1),
      (this.forceIntegerToFloat = t?.forceIntegerToFloat ?? !1),
      (this.pos = 0),
      (this.view = new DataView(new ArrayBuffer(this.initialBufferSize))),
      (this.bytes = new Uint8Array(this.view.buffer)));
  }
  clone() {
    return new t({
      extensionCodec: this.extensionCodec,
      context: this.context,
      useBigInt64: this.useBigInt64,
      maxDepth: this.maxDepth,
      initialBufferSize: this.initialBufferSize,
      sortKeys: this.sortKeys,
      forceFloat32: this.forceFloat32,
      ignoreUndefined: this.ignoreUndefined,
      forceIntegerToFloat: this.forceIntegerToFloat,
    });
  }
  reinitializeState() {
    this.pos = 0;
  }
  encodeSharedRef(t) {
    if (this.entered) return this.clone().encodeSharedRef(t);
    try {
      return (
        (this.entered = !0),
        this.reinitializeState(),
        this.doEncode(t, 1),
        this.bytes.subarray(0, this.pos)
      );
    } finally {
      this.entered = !1;
    }
  }
  encode(t) {
    if (this.entered) return this.clone().encode(t);
    try {
      return (
        (this.entered = !0),
        this.reinitializeState(),
        this.doEncode(t, 1),
        this.bytes.slice(0, this.pos)
      );
    } finally {
      this.entered = !1;
    }
  }
  doEncode(t, e) {
    if (e > this.maxDepth) throw new Error(`Too deep objects in depth ${e}`);
    null == t
      ? this.encodeNil()
      : "boolean" == typeof t
        ? this.encodeBoolean(t)
        : "number" == typeof t
          ? this.forceIntegerToFloat
            ? this.encodeNumberAsFloat(t)
            : this.encodeNumber(t)
          : "string" == typeof t
            ? this.encodeString(t)
            : this.useBigInt64 && "bigint" == typeof t
              ? this.encodeBigInt64(t)
              : this.encodeObject(t, e);
  }
  ensureBufferSizeToWrite(t) {
    const e = this.pos + t;
    this.view.byteLength < e && this.resizeBuffer(2 * e);
  }
  resizeBuffer(t) {
    const e = new ArrayBuffer(t),
      n = new Uint8Array(e),
      i = new DataView(e);
    (n.set(this.bytes), (this.view = i), (this.bytes = n));
  }
  encodeNil() {
    this.writeU8(192);
  }
  encodeBoolean(t) {
    !1 === t ? this.writeU8(194) : this.writeU8(195);
  }
  encodeNumber(t) {
    !this.forceIntegerToFloat && Number.isSafeInteger(t)
      ? t >= 0
        ? t < 128
          ? this.writeU8(t)
          : t < 256
            ? (this.writeU8(204), this.writeU8(t))
            : t < 65536
              ? (this.writeU8(205), this.writeU16(t))
              : t < 4294967296
                ? (this.writeU8(206), this.writeU32(t))
                : this.useBigInt64
                  ? this.encodeNumberAsFloat(t)
                  : (this.writeU8(207), this.writeU64(t))
        : t >= -32
          ? this.writeU8(224 | (t + 32))
          : t >= -128
            ? (this.writeU8(208), this.writeI8(t))
            : t >= -32768
              ? (this.writeU8(209), this.writeI16(t))
              : t >= -2147483648
                ? (this.writeU8(210), this.writeI32(t))
                : this.useBigInt64
                  ? this.encodeNumberAsFloat(t)
                  : (this.writeU8(211), this.writeI64(t))
      : this.encodeNumberAsFloat(t);
  }
  encodeNumberAsFloat(t) {
    this.forceFloat32
      ? (this.writeU8(202), this.writeF32(t))
      : (this.writeU8(203), this.writeF64(t));
  }
  encodeBigInt64(t) {
    t >= BigInt(0)
      ? (this.writeU8(207), this.writeBigUint64(t))
      : (this.writeU8(211), this.writeBigInt64(t));
  }
  writeStringHeader(t) {
    if (t < 32) this.writeU8(160 + t);
    else if (t < 256) (this.writeU8(217), this.writeU8(t));
    else if (t < 65536) (this.writeU8(218), this.writeU16(t));
    else {
      if (!(t < 4294967296))
        throw new Error(`Too long string: ${t} bytes in UTF-8`);
      (this.writeU8(219), this.writeU32(t));
    }
  }
  encodeString(t) {
    const e = (function (t) {
      const e = t.length;
      let n = 0,
        i = 0;
      for (; i < e;) {
        let r = t.charCodeAt(i++);
        if (4294967168 & r)
          if (4294965248 & r) {
            if (r >= 55296 && r <= 56319 && i < e) {
              const e = t.charCodeAt(i);
              56320 == (64512 & e) &&
                (++i, (r = ((1023 & r) << 10) + (1023 & e) + 65536));
            }
            n += 4294901760 & r ? 4 : 3;
          } else n += 2;
        else n++;
      }
      return n;
    })(t);
    (this.ensureBufferSizeToWrite(5 + e),
      this.writeStringHeader(e),
      S(t, this.bytes, this.pos),
      (this.pos += e));
  }
  encodeObject(t, e) {
    const n = this.extensionCodec.tryToEncode(t, this.context);
    if (null != n) this.encodeExtension(n);
    else if (Array.isArray(t)) this.encodeArray(t, e);
    else if (ArrayBuffer.isView(t)) this.encodeBinary(t);
    else {
      if ("object" != typeof t)
        throw new Error(
          `Unrecognized object: ${Object.prototype.toString.apply(t)}`,
        );
      this.encodeMap(t, e);
    }
  }
  encodeBinary(t) {
    const e = t.byteLength;
    if (e < 256) (this.writeU8(196), this.writeU8(e));
    else if (e < 65536) (this.writeU8(197), this.writeU16(e));
    else {
      if (!(e < 4294967296)) throw new Error(`Too large binary: ${e}`);
      (this.writeU8(198), this.writeU32(e));
    }
    const n = z(t);
    this.writeU8a(n);
  }
  encodeArray(t, e) {
    const n = t.length;
    if (n < 16) this.writeU8(144 + n);
    else if (n < 65536) (this.writeU8(220), this.writeU16(n));
    else {
      if (!(n < 4294967296)) throw new Error(`Too large array: ${n}`);
      (this.writeU8(221), this.writeU32(n));
    }
    for (const i of t) this.doEncode(i, e + 1);
  }
  countWithoutUndefined(t, e) {
    let n = 0;
    for (const i of e) void 0 !== t[i] && n++;
    return n;
  }
  encodeMap(t, e) {
    const n = Object.keys(t);
    this.sortKeys && n.sort();
    const i = this.ignoreUndefined
      ? this.countWithoutUndefined(t, n)
      : n.length;
    if (i < 16) this.writeU8(128 + i);
    else if (i < 65536) (this.writeU8(222), this.writeU16(i));
    else {
      if (!(i < 4294967296)) throw new Error(`Too large map object: ${i}`);
      (this.writeU8(223), this.writeU32(i));
    }
    for (const r of n) {
      const n = t[r];
      (this.ignoreUndefined && void 0 === n) ||
        (this.encodeString(r), this.doEncode(n, e + 1));
    }
  }
  encodeExtension(t) {
    if ("function" == typeof t.data) {
      const e = t.data(this.pos + 6),
        n = e.length;
      if (n >= 4294967296) throw new Error(`Too large extension object: ${n}`);
      return (
        this.writeU8(201),
        this.writeU32(n),
        this.writeI8(t.type),
        void this.writeU8a(e)
      );
    }
    const e = t.data.length;
    if (1 === e) this.writeU8(212);
    else if (2 === e) this.writeU8(213);
    else if (4 === e) this.writeU8(214);
    else if (8 === e) this.writeU8(215);
    else if (16 === e) this.writeU8(216);
    else if (e < 256) (this.writeU8(199), this.writeU8(e));
    else if (e < 65536) (this.writeU8(200), this.writeU16(e));
    else {
      if (!(e < 4294967296))
        throw new Error(`Too large extension object: ${e}`);
      (this.writeU8(201), this.writeU32(e));
    }
    (this.writeI8(t.type), this.writeU8a(t.data));
  }
  writeU8(t) {
    (this.ensureBufferSizeToWrite(1),
      this.view.setUint8(this.pos, t),
      this.pos++);
  }
  writeU8a(t) {
    const e = t.length;
    (this.ensureBufferSizeToWrite(e),
      this.bytes.set(t, this.pos),
      (this.pos += e));
  }
  writeI8(t) {
    (this.ensureBufferSizeToWrite(1),
      this.view.setInt8(this.pos, t),
      this.pos++);
  }
  writeU16(t) {
    (this.ensureBufferSizeToWrite(2),
      this.view.setUint16(this.pos, t),
      (this.pos += 2));
  }
  writeI16(t) {
    (this.ensureBufferSizeToWrite(2),
      this.view.setInt16(this.pos, t),
      (this.pos += 2));
  }
  writeU32(t) {
    (this.ensureBufferSizeToWrite(4),
      this.view.setUint32(this.pos, t),
      (this.pos += 4));
  }
  writeI32(t) {
    (this.ensureBufferSizeToWrite(4),
      this.view.setInt32(this.pos, t),
      (this.pos += 4));
  }
  writeF32(t) {
    (this.ensureBufferSizeToWrite(4),
      this.view.setFloat32(this.pos, t),
      (this.pos += 4));
  }
  writeF64(t) {
    (this.ensureBufferSizeToWrite(8),
      this.view.setFloat64(this.pos, t),
      (this.pos += 8));
  }
  writeU64(t) {
    (this.ensureBufferSizeToWrite(8),
      (function (t, e, n) {
        const i = n / 4294967296,
          r = n;
        (t.setUint32(e, i), t.setUint32(e + 4, r));
      })(this.view, this.pos, t),
      (this.pos += 8));
  }
  writeI64(t) {
    (this.ensureBufferSizeToWrite(8),
      T(this.view, this.pos, t),
      (this.pos += 8));
  }
  writeBigUint64(t) {
    (this.ensureBufferSizeToWrite(8),
      this.view.setBigUint64(this.pos, t),
      (this.pos += 8));
  }
  writeBigInt64(t) {
    (this.ensureBufferSizeToWrite(8),
      this.view.setBigInt64(this.pos, t),
      (this.pos += 8));
  }
};
function U(t) {
  return `${t < 0 ? "-" : ""}0x${Math.abs(t).toString(16).padStart(2, "0")}`;
}
var R = "array",
  N = "map_key",
  F = "map_value",
  K = (t) => {
    if ("string" == typeof t || "number" == typeof t) return t;
    throw new O("The type of key must be string or number but " + typeof t);
  },
  $ = class {
    stack = [];
    stackHeadPosition = -1;
    get length() {
      return this.stackHeadPosition + 1;
    }
    top() {
      return this.stack[this.stackHeadPosition];
    }
    pushArrayState(t) {
      const e = this.getUninitializedStateFromPool();
      ((e.type = R), (e.position = 0), (e.size = t), (e.array = new Array(t)));
    }
    pushMapState(t) {
      const e = this.getUninitializedStateFromPool();
      ((e.type = N), (e.readCount = 0), (e.size = t), (e.map = {}));
    }
    getUninitializedStateFromPool() {
      return (
        this.stackHeadPosition++,
        this.stackHeadPosition === this.stack.length &&
          this.stack.push({
            type: void 0,
            size: 0,
            array: void 0,
            position: 0,
            readCount: 0,
            map: void 0,
            key: null,
          }),
        this.stack[this.stackHeadPosition]
      );
    }
    release(t) {
      if (this.stack[this.stackHeadPosition] !== t)
        throw new Error(
          "Invalid stack state. Released state is not on top of the stack.",
        );
      if (t.type === R) {
        const e = t;
        ((e.size = 0), (e.array = void 0), (e.position = 0), (e.type = void 0));
      }
      if (t.type === N || t.type === F) {
        const e = t;
        ((e.size = 0), (e.map = void 0), (e.readCount = 0), (e.type = void 0));
      }
      this.stackHeadPosition--;
    }
    reset() {
      ((this.stack.length = 0), (this.stackHeadPosition = -1));
    }
  },
  q = new DataView(new ArrayBuffer(0)),
  H = new Uint8Array(q.buffer);
try {
  q.getInt8(0);
} catch (Cm) {
  if (!(Cm instanceof RangeError))
    throw new Error(
      "This module is not supported in the current JavaScript engine because DataView does not throw RangeError on out-of-bounds access",
    );
}
var G = new RangeError("Insufficient data"),
  Y = new (class {
    hit = 0;
    miss = 0;
    caches;
    maxKeyLength;
    maxLengthPerKey;
    constructor(t = 16, e = 16) {
      ((this.maxKeyLength = t), (this.maxLengthPerKey = e), (this.caches = []));
      for (let n = 0; n < this.maxKeyLength; n++) this.caches.push([]);
    }
    canBeCached(t) {
      return t > 0 && t <= this.maxKeyLength;
    }
    find(t, e, n) {
      const i = this.caches[n - 1];
      t: for (const r of i) {
        const i = r.bytes;
        for (let r = 0; r < n; r++) if (i[r] !== t[e + r]) continue t;
        return r.str;
      }
      return null;
    }
    store(t, e) {
      const n = this.caches[t.length - 1],
        i = { bytes: t, str: e };
      n.length >= this.maxLengthPerKey
        ? (n[(Math.random() * n.length) | 0] = i)
        : n.push(i);
    }
    decode(t, e, n) {
      const i = this.find(t, e, n);
      if (null != i) return (this.hit++, i);
      this.miss++;
      const r = V(t, e, n),
        s = Uint8Array.prototype.slice.call(t, e, e + n);
      return (this.store(s, r), r);
    }
  })(),
  W = class t {
    extensionCodec;
    context;
    useBigInt64;
    rawStrings;
    maxStrLength;
    maxBinLength;
    maxArrayLength;
    maxMapLength;
    maxExtLength;
    keyDecoder;
    mapKeyConverter;
    totalPos = 0;
    pos = 0;
    view = q;
    bytes = H;
    headByte = -1;
    stack = new $();
    entered = !1;
    constructor(t) {
      ((this.extensionCodec = t?.extensionCodec ?? I.defaultCodec),
        (this.context = t?.context),
        (this.useBigInt64 = t?.useBigInt64 ?? !1),
        (this.rawStrings = t?.rawStrings ?? !1),
        (this.maxStrLength = t?.maxStrLength ?? 4294967295),
        (this.maxBinLength = t?.maxBinLength ?? 4294967295),
        (this.maxArrayLength = t?.maxArrayLength ?? 4294967295),
        (this.maxMapLength = t?.maxMapLength ?? 4294967295),
        (this.maxExtLength = t?.maxExtLength ?? 4294967295),
        (this.keyDecoder = void 0 !== t?.keyDecoder ? t.keyDecoder : Y),
        (this.mapKeyConverter = t?.mapKeyConverter ?? K));
    }
    clone() {
      return new t({
        extensionCodec: this.extensionCodec,
        context: this.context,
        useBigInt64: this.useBigInt64,
        rawStrings: this.rawStrings,
        maxStrLength: this.maxStrLength,
        maxBinLength: this.maxBinLength,
        maxArrayLength: this.maxArrayLength,
        maxMapLength: this.maxMapLength,
        maxExtLength: this.maxExtLength,
        keyDecoder: this.keyDecoder,
      });
    }
    reinitializeState() {
      ((this.totalPos = 0), (this.headByte = -1), this.stack.reset());
    }
    setBuffer(t) {
      const e = z(t);
      ((this.bytes = e),
        (this.view = new DataView(e.buffer, e.byteOffset, e.byteLength)),
        (this.pos = 0));
    }
    appendBuffer(t) {
      if (-1 !== this.headByte || this.hasRemaining(1)) {
        const e = this.bytes.subarray(this.pos),
          n = z(t),
          i = new Uint8Array(e.length + n.length);
        (i.set(e), i.set(n, e.length), this.setBuffer(i));
      } else this.setBuffer(t);
    }
    hasRemaining(t) {
      return this.view.byteLength - this.pos >= t;
    }
    createExtraByteError(t) {
      const { view: e, pos: n } = this;
      return new RangeError(
        `Extra ${e.byteLength - n} of ${e.byteLength} byte(s) found at buffer[${t}]`,
      );
    }
    decode(t) {
      if (this.entered) return this.clone().decode(t);
      try {
        ((this.entered = !0), this.reinitializeState(), this.setBuffer(t));
        const e = this.doDecodeSync();
        if (this.hasRemaining(1)) throw this.createExtraByteError(this.pos);
        return e;
      } finally {
        this.entered = !1;
      }
    }
    *decodeMulti(t) {
      if (this.entered) yield* this.clone().decodeMulti(t);
      else
        try {
          for (
            this.entered = !0, this.reinitializeState(), this.setBuffer(t);
            this.hasRemaining(1);
          )
            yield this.doDecodeSync();
        } finally {
          this.entered = !1;
        }
    }
    async decodeAsync(t) {
      if (this.entered) return this.clone().decodeAsync(t);
      try {
        this.entered = !0;
        let e,
          n = !1;
        for await (const o of t) {
          if (n)
            throw (
              (this.entered = !1),
              this.createExtraByteError(this.totalPos)
            );
          this.appendBuffer(o);
          try {
            ((e = this.doDecodeSync()), (n = !0));
          } catch (Cm) {
            if (!(Cm instanceof RangeError)) throw Cm;
          }
          this.totalPos += this.pos;
        }
        if (n) {
          if (this.hasRemaining(1))
            throw this.createExtraByteError(this.totalPos);
          return e;
        }
        const { headByte: i, pos: r, totalPos: s } = this;
        throw new RangeError(
          `Insufficient data in parsing ${U(i)} at ${s} (${r} in the current buffer)`,
        );
      } finally {
        this.entered = !1;
      }
    }
    decodeArrayStream(t) {
      return this.decodeMultiAsync(t, !0);
    }
    decodeStream(t) {
      return this.decodeMultiAsync(t, !1);
    }
    async *decodeMultiAsync(t, e) {
      if (this.entered) yield* this.clone().decodeMultiAsync(t, e);
      else
        try {
          this.entered = !0;
          let n = e,
            i = -1;
          for await (const r of t) {
            if (e && 0 === i) throw this.createExtraByteError(this.totalPos);
            (this.appendBuffer(r),
              n && ((i = this.readArraySize()), (n = !1), this.complete()));
            try {
              for (; yield this.doDecodeSync(), 0 !== --i;);
            } catch (Cm) {
              if (!(Cm instanceof RangeError)) throw Cm;
            }
            this.totalPos += this.pos;
          }
        } finally {
          this.entered = !1;
        }
    }
    doDecodeSync() {
      t: for (;;) {
        const t = this.readHeadByte();
        let e;
        if (t >= 224) e = t - 256;
        else if (t < 192)
          if (t < 128) e = t;
          else if (t < 144) {
            const n = t - 128;
            if (0 !== n) {
              (this.pushMapState(n), this.complete());
              continue t;
            }
            e = {};
          } else if (t < 160) {
            const n = t - 144;
            if (0 !== n) {
              (this.pushArrayState(n), this.complete());
              continue t;
            }
            e = [];
          } else {
            const n = t - 160;
            e = this.decodeString(n, 0);
          }
        else if (192 === t) e = null;
        else if (194 === t) e = !1;
        else if (195 === t) e = !0;
        else if (202 === t) e = this.readF32();
        else if (203 === t) e = this.readF64();
        else if (204 === t) e = this.readU8();
        else if (205 === t) e = this.readU16();
        else if (206 === t) e = this.readU32();
        else if (207 === t)
          e = this.useBigInt64 ? this.readU64AsBigInt() : this.readU64();
        else if (208 === t) e = this.readI8();
        else if (209 === t) e = this.readI16();
        else if (210 === t) e = this.readI32();
        else if (211 === t)
          e = this.useBigInt64 ? this.readI64AsBigInt() : this.readI64();
        else if (217 === t) {
          const t = this.lookU8();
          e = this.decodeString(t, 1);
        } else if (218 === t) {
          const t = this.lookU16();
          e = this.decodeString(t, 2);
        } else if (219 === t) {
          const t = this.lookU32();
          e = this.decodeString(t, 4);
        } else if (220 === t) {
          const t = this.readU16();
          if (0 !== t) {
            (this.pushArrayState(t), this.complete());
            continue t;
          }
          e = [];
        } else if (221 === t) {
          const t = this.readU32();
          if (0 !== t) {
            (this.pushArrayState(t), this.complete());
            continue t;
          }
          e = [];
        } else if (222 === t) {
          const t = this.readU16();
          if (0 !== t) {
            (this.pushMapState(t), this.complete());
            continue t;
          }
          e = {};
        } else if (223 === t) {
          const t = this.readU32();
          if (0 !== t) {
            (this.pushMapState(t), this.complete());
            continue t;
          }
          e = {};
        } else if (196 === t) {
          const t = this.lookU8();
          e = this.decodeBinary(t, 1);
        } else if (197 === t) {
          const t = this.lookU16();
          e = this.decodeBinary(t, 2);
        } else if (198 === t) {
          const t = this.lookU32();
          e = this.decodeBinary(t, 4);
        } else if (212 === t) e = this.decodeExtension(1, 0);
        else if (213 === t) e = this.decodeExtension(2, 0);
        else if (214 === t) e = this.decodeExtension(4, 0);
        else if (215 === t) e = this.decodeExtension(8, 0);
        else if (216 === t) e = this.decodeExtension(16, 0);
        else if (199 === t) {
          const t = this.lookU8();
          e = this.decodeExtension(t, 1);
        } else if (200 === t) {
          const t = this.lookU16();
          e = this.decodeExtension(t, 2);
        } else {
          if (201 !== t) throw new O(`Unrecognized type byte: ${U(t)}`);
          {
            const t = this.lookU32();
            e = this.decodeExtension(t, 4);
          }
        }
        this.complete();
        const n = this.stack;
        for (; n.length > 0;) {
          const t = n.top();
          if (t.type === R) {
            if (
              ((t.array[t.position] = e), t.position++, t.position !== t.size)
            )
              continue t;
            ((e = t.array), n.release(t));
          } else {
            if (t.type === N) {
              if ("__proto__" === e)
                throw new O("The key __proto__ is not allowed");
              ((t.key = this.mapKeyConverter(e)), (t.type = F));
              continue t;
            }
            if (((t.map[t.key] = e), t.readCount++, t.readCount !== t.size)) {
              ((t.key = null), (t.type = N));
              continue t;
            }
            ((e = t.map), n.release(t));
          }
        }
        return e;
      }
    }
    readHeadByte() {
      return (
        -1 === this.headByte && (this.headByte = this.readU8()),
        this.headByte
      );
    }
    complete() {
      this.headByte = -1;
    }
    readArraySize() {
      const t = this.readHeadByte();
      switch (t) {
        case 220:
          return this.readU16();
        case 221:
          return this.readU32();
        default:
          if (t < 160) return t - 144;
          throw new O(`Unrecognized array type byte: ${U(t)}`);
      }
    }
    pushMapState(t) {
      if (t > this.maxMapLength)
        throw new O(
          `Max length exceeded: map length (${t}) > maxMapLengthLength (${this.maxMapLength})`,
        );
      this.stack.pushMapState(t);
    }
    pushArrayState(t) {
      if (t > this.maxArrayLength)
        throw new O(
          `Max length exceeded: array length (${t}) > maxArrayLength (${this.maxArrayLength})`,
        );
      this.stack.pushArrayState(t);
    }
    decodeString(t, e) {
      return !this.rawStrings || this.stateIsMapKey()
        ? this.decodeUtf8String(t, e)
        : this.decodeBinary(t, e);
    }
    decodeUtf8String(t, e) {
      if (t > this.maxStrLength)
        throw new O(
          `Max length exceeded: UTF-8 byte length (${t}) > maxStrLength (${this.maxStrLength})`,
        );
      if (this.bytes.byteLength < this.pos + e + t) throw G;
      const n = this.pos + e;
      let i;
      return (
        (i =
          this.stateIsMapKey() && this.keyDecoder?.canBeCached(t)
            ? this.keyDecoder.decode(this.bytes, n, t)
            : L(this.bytes, n, t)),
        (this.pos += e + t),
        i
      );
    }
    stateIsMapKey() {
      return this.stack.length > 0 && this.stack.top().type === N;
    }
    decodeBinary(t, e) {
      if (t > this.maxBinLength)
        throw new O(
          `Max length exceeded: bin length (${t}) > maxBinLength (${this.maxBinLength})`,
        );
      if (!this.hasRemaining(t + e)) throw G;
      const n = this.pos + e,
        i = this.bytes.subarray(n, n + t);
      return ((this.pos += e + t), i);
    }
    decodeExtension(t, e) {
      if (t > this.maxExtLength)
        throw new O(
          `Max length exceeded: ext length (${t}) > maxExtLength (${this.maxExtLength})`,
        );
      const n = this.view.getInt8(this.pos + e),
        i = this.decodeBinary(t, e + 1);
      return this.extensionCodec.decode(i, n, this.context);
    }
    lookU8() {
      return this.view.getUint8(this.pos);
    }
    lookU16() {
      return this.view.getUint16(this.pos);
    }
    lookU32() {
      return this.view.getUint32(this.pos);
    }
    readU8() {
      const t = this.view.getUint8(this.pos);
      return (this.pos++, t);
    }
    readI8() {
      const t = this.view.getInt8(this.pos);
      return (this.pos++, t);
    }
    readU16() {
      const t = this.view.getUint16(this.pos);
      return ((this.pos += 2), t);
    }
    readI16() {
      const t = this.view.getInt16(this.pos);
      return ((this.pos += 2), t);
    }
    readU32() {
      const t = this.view.getUint32(this.pos);
      return ((this.pos += 4), t);
    }
    readI32() {
      const t = this.view.getInt32(this.pos);
      return ((this.pos += 4), t);
    }
    readU64() {
      const t =
        ((e = this.view),
        (n = this.pos),
        4294967296 * e.getUint32(n) + e.getUint32(n + 4));
      var e, n;
      return ((this.pos += 8), t);
    }
    readI64() {
      const t = A(this.view, this.pos);
      return ((this.pos += 8), t);
    }
    readU64AsBigInt() {
      const t = this.view.getBigUint64(this.pos);
      return ((this.pos += 8), t);
    }
    readI64AsBigInt() {
      const t = this.view.getBigInt64(this.pos);
      return ((this.pos += 8), t);
    }
    readF32() {
      const t = this.view.getFloat32(this.pos);
      return ((this.pos += 4), t);
    }
    readF64() {
      const t = this.view.getFloat64(this.pos);
      return ((this.pos += 8), t);
    }
  };
var X = Uint8Array,
  J = Uint16Array,
  Q = Int32Array,
  Z = new X([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  tt = new X([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  et = new X([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  nt = function (t, e) {
    for (var n = new J(31), i = 0; i < 31; ++i) n[i] = e += 1 << t[i - 1];
    var r = new Q(n[30]);
    for (i = 1; i < 30; ++i)
      for (var s = n[i]; s < n[i + 1]; ++s) r[s] = ((s - n[i]) << 5) | i;
    return { b: n, r: r };
  },
  it = nt(Z, 2),
  rt = it.b,
  st = it.r;
((rt[28] = 258), (st[258] = 28));
for (
  var ot = nt(tt, 0), at = ot.b, lt = ot.r, ct = new J(32768), pt = 0;
  pt < 32768;
  ++pt
) {
  var ht = ((43690 & pt) >> 1) | ((21845 & pt) << 1);
  ((ht =
    ((61680 & (ht = ((52428 & ht) >> 2) | ((13107 & ht) << 2))) >> 4) |
    ((3855 & ht) << 4)),
    (ct[pt] = (((65280 & ht) >> 8) | ((255 & ht) << 8)) >> 1));
}
var ut = function (t, e, n) {
    for (var i = t.length, r = 0, s = new J(e); r < i; ++r)
      t[r] && ++s[t[r] - 1];
    var o,
      a = new J(e);
    for (r = 1; r < e; ++r) a[r] = (a[r - 1] + s[r - 1]) << 1;
    if (n) {
      o = new J(1 << e);
      var l = 15 - e;
      for (r = 0; r < i; ++r)
        if (t[r])
          for (
            var c = (r << 4) | t[r],
              p = e - t[r],
              h = a[t[r] - 1]++ << p,
              u = h | ((1 << p) - 1);
            h <= u;
            ++h
          )
            o[ct[h] >> l] = c;
    } else
      for (o = new J(i), r = 0; r < i; ++r)
        t[r] && (o[r] = ct[a[t[r] - 1]++] >> (15 - t[r]));
    return o;
  },
  dt = new X(288);
for (pt = 0; pt < 144; ++pt) dt[pt] = 8;
for (pt = 144; pt < 256; ++pt) dt[pt] = 9;
for (pt = 256; pt < 280; ++pt) dt[pt] = 7;
for (pt = 280; pt < 288; ++pt) dt[pt] = 8;
var vt = new X(32);
for (pt = 0; pt < 32; ++pt) vt[pt] = 5;
var mt = ut(dt, 9, 0),
  ft = ut(dt, 9, 1),
  gt = ut(vt, 5, 0),
  bt = ut(vt, 5, 1),
  wt = function (t) {
    for (var e = t[0], n = 1; n < t.length; ++n) t[n] > e && (e = t[n]);
    return e;
  },
  _t = function (t, e, n) {
    var i = (e / 8) | 0;
    return ((t[i] | (t[i + 1] << 8)) >> (7 & e)) & n;
  },
  yt = function (t, e) {
    var n = (e / 8) | 0;
    return (t[n] | (t[n + 1] << 8) | (t[n + 2] << 16)) >> (7 & e);
  },
  xt = function (t) {
    return ((t + 7) / 8) | 0;
  },
  Ct = function (t, e, n) {
    return (
      (null == e || e < 0) && (e = 0),
      (null == n || n > t.length) && (n = t.length),
      new X(t.subarray(e, n))
    );
  },
  Pt = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
  ],
  Et = function (t, e, n) {
    var i = new Error(e || Pt[t]);
    if (
      ((i.code = t),
      Error.captureStackTrace && Error.captureStackTrace(i, Et),
      !n)
    )
      throw i;
    return i;
  },
  kt = function (t, e, n, i) {
    var r = t.length,
      s = i ? i.length : 0;
    if (!r || (e.f && !e.l)) return n || new X(0);
    var o = !n,
      a = o || 2 != e.i,
      l = e.i;
    o && (n = new X(3 * r));
    var c = function (t) {
        var e = n.length;
        if (t > e) {
          var i = new X(Math.max(2 * e, t));
          (i.set(n), (n = i));
        }
      },
      p = e.f || 0,
      h = e.p || 0,
      u = e.b || 0,
      d = e.l,
      v = e.d,
      m = e.m,
      f = e.n,
      g = 8 * r;
    do {
      if (!d) {
        p = _t(t, h, 1);
        var b = _t(t, h + 1, 3);
        if (((h += 3), !b)) {
          var w = t[(L = xt(h) + 4) - 4] | (t[L - 3] << 8),
            _ = L + w;
          if (_ > r) {
            l && Et(0);
            break;
          }
          (a && c(u + w),
            n.set(t.subarray(L, _), u),
            (e.b = u += w),
            (e.p = h = 8 * _),
            (e.f = p));
          continue;
        }
        if (1 == b) ((d = ft), (v = bt), (m = 9), (f = 5));
        else if (2 == b) {
          var y = _t(t, h, 31) + 257,
            x = _t(t, h + 10, 15) + 4,
            C = y + _t(t, h + 5, 31) + 1;
          h += 14;
          for (var P = new X(C), E = new X(19), k = 0; k < x; ++k)
            E[et[k]] = _t(t, h + 3 * k, 7);
          h += 3 * x;
          var S = wt(E),
            V = (1 << S) - 1,
            M = ut(E, S, 1);
          for (k = 0; k < C;) {
            var L,
              D = M[_t(t, h, V)];
            if (((h += 15 & D), (L = D >> 4) < 16)) P[k++] = L;
            else {
              var O = 0,
                T = 0;
              for (
                16 == L
                  ? ((T = 3 + _t(t, h, 3)), (h += 2), (O = P[k - 1]))
                  : 17 == L
                    ? ((T = 3 + _t(t, h, 7)), (h += 3))
                    : 18 == L && ((T = 11 + _t(t, h, 127)), (h += 7));
                T--;
              )
                P[k++] = O;
            }
          }
          var A = P.subarray(0, y),
            j = P.subarray(y);
          ((m = wt(A)), (f = wt(j)), (d = ut(A, m, 1)), (v = ut(j, f, 1)));
        } else Et(1);
        if (h > g) {
          l && Et(0);
          break;
        }
      }
      a && c(u + 131072);
      for (var I = (1 << m) - 1, z = (1 << f) - 1, B = h; ; B = h) {
        var U = (O = d[yt(t, h) & I]) >> 4;
        if ((h += 15 & O) > g) {
          l && Et(0);
          break;
        }
        if ((O || Et(2), U < 256)) n[u++] = U;
        else {
          if (256 == U) {
            ((B = h), (d = null));
            break;
          }
          var R = U - 254;
          if (U > 264) {
            var N = Z[(k = U - 257)];
            ((R = _t(t, h, (1 << N) - 1) + rt[k]), (h += N));
          }
          var F = v[yt(t, h) & z],
            K = F >> 4;
          (F || Et(3), (h += 15 & F));
          j = at[K];
          if (K > 3) {
            N = tt[K];
            ((j += yt(t, h) & ((1 << N) - 1)), (h += N));
          }
          if (h > g) {
            l && Et(0);
            break;
          }
          a && c(u + 131072);
          var $ = u + R;
          if (u < j) {
            var q = s - j,
              H = Math.min(j, $);
            for (q + u < 0 && Et(3); u < H; ++u) n[u] = i[q + u];
          }
          for (; u < $; ++u) n[u] = n[u - j];
        }
      }
      ((e.l = d),
        (e.p = B),
        (e.b = u),
        (e.f = p),
        d && ((p = 1), (e.m = m), (e.d = v), (e.n = f)));
    } while (!p);
    return u != n.length && o ? Ct(n, 0, u) : n.subarray(0, u);
  },
  St = function (t, e, n) {
    n <<= 7 & e;
    var i = (e / 8) | 0;
    ((t[i] |= n), (t[i + 1] |= n >> 8));
  },
  Vt = function (t, e, n) {
    n <<= 7 & e;
    var i = (e / 8) | 0;
    ((t[i] |= n), (t[i + 1] |= n >> 8), (t[i + 2] |= n >> 16));
  },
  Mt = function (t, e) {
    for (var n = [], i = 0; i < t.length; ++i)
      t[i] && n.push({ s: i, f: t[i] });
    var r = n.length,
      s = n.slice();
    if (!r) return { t: It, l: 0 };
    if (1 == r) {
      var o = new X(n[0].s + 1);
      return ((o[n[0].s] = 1), { t: o, l: 1 });
    }
    (n.sort(function (t, e) {
      return t.f - e.f;
    }),
      n.push({ s: -1, f: 25001 }));
    var a = n[0],
      l = n[1],
      c = 0,
      p = 1,
      h = 2;
    for (n[0] = { s: -1, f: a.f + l.f, l: a, r: l }; p != r - 1;)
      ((a = n[n[c].f < n[h].f ? c++ : h++]),
        (l = n[c != p && n[c].f < n[h].f ? c++ : h++]),
        (n[p++] = { s: -1, f: a.f + l.f, l: a, r: l }));
    var u = s[0].s;
    for (i = 1; i < r; ++i) s[i].s > u && (u = s[i].s);
    var d = new J(u + 1),
      v = Lt(n[p - 1], d, 0);
    if (v > e) {
      i = 0;
      var m = 0,
        f = v - e,
        g = 1 << f;
      for (
        s.sort(function (t, e) {
          return d[e.s] - d[t.s] || t.f - e.f;
        });
        i < r;
        ++i
      ) {
        var b = s[i].s;
        if (!(d[b] > e)) break;
        ((m += g - (1 << (v - d[b]))), (d[b] = e));
      }
      for (m >>= f; m > 0;) {
        var w = s[i].s;
        d[w] < e ? (m -= 1 << (e - d[w]++ - 1)) : ++i;
      }
      for (; i >= 0 && m; --i) {
        var _ = s[i].s;
        d[_] == e && (--d[_], ++m);
      }
      v = e;
    }
    return { t: new X(d), l: v };
  },
  Lt = function (t, e, n) {
    return -1 == t.s
      ? Math.max(Lt(t.l, e, n + 1), Lt(t.r, e, n + 1))
      : (e[t.s] = n);
  },
  Dt = function (t) {
    for (var e = t.length; e && !t[--e];);
    for (
      var n = new J(++e),
        i = 0,
        r = t[0],
        s = 1,
        o = function (t) {
          n[i++] = t;
        },
        a = 1;
      a <= e;
      ++a
    )
      if (t[a] == r && a != e) ++s;
      else {
        if (!r && s > 2) {
          for (; s > 138; s -= 138) o(32754);
          s > 2 &&
            (o(s > 10 ? ((s - 11) << 5) | 28690 : ((s - 3) << 5) | 12305),
            (s = 0));
        } else if (s > 3) {
          for (o(r), --s; s > 6; s -= 6) o(8304);
          s > 2 && (o(((s - 3) << 5) | 8208), (s = 0));
        }
        for (; s--;) o(r);
        ((s = 1), (r = t[a]));
      }
    return { c: n.subarray(0, i), n: e };
  },
  Ot = function (t, e) {
    for (var n = 0, i = 0; i < e.length; ++i) n += t[i] * e[i];
    return n;
  },
  Tt = function (t, e, n) {
    var i = n.length,
      r = xt(e + 2);
    ((t[r] = 255 & i),
      (t[r + 1] = i >> 8),
      (t[r + 2] = 255 ^ t[r]),
      (t[r + 3] = 255 ^ t[r + 1]));
    for (var s = 0; s < i; ++s) t[r + s + 4] = n[s];
    return 8 * (r + 4 + i);
  },
  At = function (t, e, n, i, r, s, o, a, l, c, p) {
    (St(e, p++, n), ++r[256]);
    for (
      var h = Mt(r, 15),
        u = h.t,
        d = h.l,
        v = Mt(s, 15),
        m = v.t,
        f = v.l,
        g = Dt(u),
        b = g.c,
        w = g.n,
        _ = Dt(m),
        y = _.c,
        x = _.n,
        C = new J(19),
        P = 0;
      P < b.length;
      ++P
    )
      ++C[31 & b[P]];
    for (P = 0; P < y.length; ++P) ++C[31 & y[P]];
    for (
      var E = Mt(C, 7), k = E.t, S = E.l, V = 19;
      V > 4 && !k[et[V - 1]];
      --V
    );
    var M,
      L,
      D,
      O,
      T = (c + 5) << 3,
      A = Ot(r, dt) + Ot(s, vt) + o,
      j =
        Ot(r, u) +
        Ot(s, m) +
        o +
        14 +
        3 * V +
        Ot(C, k) +
        2 * C[16] +
        3 * C[17] +
        7 * C[18];
    if (l >= 0 && T <= A && T <= j) return Tt(e, p, t.subarray(l, l + c));
    if ((St(e, p, 1 + (j < A)), (p += 2), j < A)) {
      ((M = ut(u, d, 0)), (L = u), (D = ut(m, f, 0)), (O = m));
      var I = ut(k, S, 0);
      (St(e, p, w - 257), St(e, p + 5, x - 1), St(e, p + 10, V - 4), (p += 14));
      for (P = 0; P < V; ++P) St(e, p + 3 * P, k[et[P]]);
      p += 3 * V;
      for (var z = [b, y], B = 0; B < 2; ++B) {
        var U = z[B];
        for (P = 0; P < U.length; ++P) {
          var R = 31 & U[P];
          (St(e, p, I[R]),
            (p += k[R]),
            R > 15 && (St(e, p, (U[P] >> 5) & 127), (p += U[P] >> 12)));
        }
      }
    } else ((M = mt), (L = dt), (D = gt), (O = vt));
    for (P = 0; P < a; ++P) {
      var N = i[P];
      if (N > 255) {
        (Vt(e, p, M[(R = (N >> 18) & 31) + 257]),
          (p += L[R + 257]),
          R > 7 && (St(e, p, (N >> 23) & 31), (p += Z[R])));
        var F = 31 & N;
        (Vt(e, p, D[F]),
          (p += O[F]),
          F > 3 && (Vt(e, p, (N >> 5) & 8191), (p += tt[F])));
      } else (Vt(e, p, M[N]), (p += L[N]));
    }
    return (Vt(e, p, M[256]), p + L[256]);
  },
  jt = new Q([
    65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632,
  ]),
  It = new X(0),
  zt = (function () {
    for (var t = new Int32Array(256), e = 0; e < 256; ++e) {
      for (var n = e, i = 9; --i;) n = (1 & n && -306674912) ^ (n >>> 1);
      t[e] = n;
    }
    return t;
  })(),
  Bt = function (t, e, n, i, r) {
    if (!r && ((r = { l: 1 }), e.dictionary)) {
      var s = e.dictionary.subarray(-32768),
        o = new X(s.length + t.length);
      (o.set(s), o.set(t, s.length), (t = o), (r.w = s.length));
    }
    return (function (t, e, n, i, r, s) {
      var o = s.z || t.length,
        a = new X(i + o + 5 * (1 + Math.ceil(o / 7e3)) + r),
        l = a.subarray(i, a.length - r),
        c = s.l,
        p = 7 & (s.r || 0);
      if (e) {
        p && (l[0] = s.r >> 3);
        for (
          var h = jt[e - 1],
            u = h >> 13,
            d = 8191 & h,
            v = (1 << n) - 1,
            m = s.p || new J(32768),
            f = s.h || new J(v + 1),
            g = Math.ceil(n / 3),
            b = 2 * g,
            w = function (e) {
              return (t[e] ^ (t[e + 1] << g) ^ (t[e + 2] << b)) & v;
            },
            _ = new Q(25e3),
            y = new J(288),
            x = new J(32),
            C = 0,
            P = 0,
            E = s.i || 0,
            k = 0,
            S = s.w || 0,
            V = 0;
          E + 2 < o;
          ++E
        ) {
          var M = w(E),
            L = 32767 & E,
            D = f[M];
          if (((m[L] = D), (f[M] = L), S <= E)) {
            var O = o - E;
            if ((C > 7e3 || k > 24576) && (O > 423 || !c)) {
              ((p = At(t, l, 0, _, y, x, P, k, V, E - V, p)),
                (k = C = P = 0),
                (V = E));
              for (var T = 0; T < 286; ++T) y[T] = 0;
              for (T = 0; T < 30; ++T) x[T] = 0;
            }
            var A = 2,
              j = 0,
              I = d,
              z = (L - D) & 32767;
            if (O > 2 && M == w(E - z))
              for (
                var B = Math.min(u, O) - 1,
                  U = Math.min(32767, E),
                  R = Math.min(258, O);
                z <= U && --I && L != D;
              ) {
                if (t[E + A] == t[E + A - z]) {
                  for (var N = 0; N < R && t[E + N] == t[E + N - z]; ++N);
                  if (N > A) {
                    if (((A = N), (j = z), N > B)) break;
                    var F = Math.min(z, N - 2),
                      K = 0;
                    for (T = 0; T < F; ++T) {
                      var $ = (E - z + T) & 32767,
                        q = ($ - m[$]) & 32767;
                      q > K && ((K = q), (D = $));
                    }
                  }
                }
                z += ((L = D) - (D = m[L])) & 32767;
              }
            if (j) {
              _[k++] = 268435456 | (st[A] << 18) | lt[j];
              var H = 31 & st[A],
                G = 31 & lt[j];
              ((P += Z[H] + tt[G]), ++y[257 + H], ++x[G], (S = E + A), ++C);
            } else ((_[k++] = t[E]), ++y[t[E]]);
          }
        }
        for (E = Math.max(E, S); E < o; ++E) ((_[k++] = t[E]), ++y[t[E]]);
        ((p = At(t, l, c, _, y, x, P, k, V, E - V, p)),
          c ||
            ((s.r = (7 & p) | (l[(p / 8) | 0] << 3)),
            (p -= 7),
            (s.h = f),
            (s.p = m),
            (s.i = E),
            (s.w = S)));
      } else {
        for (E = s.w || 0; E < o + c; E += 65535) {
          var Y = E + 65535;
          (Y >= o && ((l[(p / 8) | 0] = c), (Y = o)),
            (p = Tt(l, p + 1, t.subarray(E, Y))));
        }
        s.i = o;
      }
      return Ct(a, 0, i + xt(p) + r);
    })(
      t,
      null == e.level ? 6 : e.level,
      null == e.mem
        ? r.l
          ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(t.length))))
          : 20
        : 12 + e.mem,
      n,
      i,
      r,
    );
  },
  Ut = function (t, e, n) {
    for (; n; ++e) ((t[e] = n), (n >>>= 8));
  };
function Rt(t, e) {
  e || (e = {});
  var n = (function () {
      var t = -1;
      return {
        p: function (e) {
          for (var n = t, i = 0; i < e.length; ++i)
            n = zt[(255 & n) ^ e[i]] ^ (n >>> 8);
          t = n;
        },
        d: function () {
          return ~t;
        },
      };
    })(),
    i = t.length;
  n.p(t);
  var r,
    s = Bt(t, e, 10 + ((r = e).filename ? r.filename.length + 1 : 0), 8),
    o = s.length;
  return (
    (function (t, e) {
      var n = e.filename;
      if (
        ((t[0] = 31),
        (t[1] = 139),
        (t[2] = 8),
        (t[8] = e.level < 2 ? 4 : 9 == e.level ? 2 : 0),
        (t[9] = 3),
        0 != e.mtime &&
          Ut(t, 4, Math.floor(new Date(e.mtime || Date.now()) / 1e3)),
        n)
      ) {
        t[3] = 8;
        for (var i = 0; i <= n.length; ++i) t[i + 10] = n.charCodeAt(i);
      }
    })(s, e),
    Ut(s, o - 8, n.d()),
    Ut(s, o - 4, i),
    s
  );
}
function Nt(t, e) {
  var n,
    i,
    r = (function (t) {
      (31 == t[0] && 139 == t[1] && 8 == t[2]) || Et(6, "invalid gzip data");
      var e = t[3],
        n = 10;
      4 & e && (n += 2 + (t[10] | (t[11] << 8)));
      for (var i = ((e >> 3) & 1) + ((e >> 4) & 1); i > 0; i -= !t[n++]);
      return n + (2 & e);
    })(t);
  return (
    r + 8 > t.length && Et(6, "invalid gzip data"),
    kt(
      t.subarray(r, -8),
      { i: 2 },
      (e && e.out) ||
        new X(
          ((i = (n = t).length),
          (n[i - 4] | (n[i - 3] << 8) | (n[i - 2] << 16) | (n[i - 1] << 24)) >>>
            0),
        ),
      e && e.dictionary,
    )
  );
}
function Ft(t, e) {
  return kt(
    t.subarray(
      ((n = t),
      (i = e && e.dictionary),
      (8 != (15 & n[0]) || n[0] >> 4 > 7 || ((n[0] << 8) | n[1]) % 31) &&
        Et(6, "invalid zlib data"),
      ((n[1] >> 5) & 1) == +!i &&
        Et(
          6,
          "invalid zlib data: " +
            (32 & n[1] ? "need" : "unexpected") +
            " dictionary",
        ),
      2 + ((n[1] >> 3) & 4)),
      -4,
    ),
    { i: 2 },
    e && e.out,
    e && e.dictionary,
  );
  var n, i;
}
function Kt(t, e) {
  return 31 == t[0] && 139 == t[1] && 8 == t[2]
    ? Nt(t, e)
    : 8 != (15 & t[0]) || t[0] >> 4 > 7 || ((t[0] << 8) | t[1]) % 31
      ? (function (t, e) {
          return kt(t, { i: 2 }, e && e.out, e && e.dictionary);
        })(t, e)
      : Ft(t, e);
}
var $t = "undefined" != typeof TextDecoder && new TextDecoder();
try {
  $t.decode(It, { stream: !0 });
} catch (Cm) {}
var qt = "minhub:settings",
  Ht = `${qt}:backup`,
  Gt = class {
    static data = {};
    static systems = new Map();
    static loaded = !1;
    static initialized = !1;
    static encode(t) {
      return Rt(((e = t), new B(n).encodeSharedRef(e)));
      var e, n;
    }
    static decode(t) {
      return ((e = Kt(t)), new W(n).decode(e));
      var e, n;
    }
    static toBase64(t) {
      let e = "";
      for (const n of t) e += String.fromCharCode(n);
      return btoa(e);
    }
    static fromBase64(t) {
      const e = atob(t),
        n = new Uint8Array(e.length);
      for (let i = 0; i < e.length; i++) n[i] = e.charCodeAt(i);
      return n;
    }
    static read(t) {
      const e = localStorage.getItem(t);
      if (!e) return;
      const n = this.decode(this.fromBase64(e));
      if (!n || "object" != typeof n || Array.isArray(n))
        throw new Error("invalid settings format");
      return n;
    }
    static applySaved(t, e) {
      const n = this.data[t];
      if (n) for (const i of Object.keys(e)) i in n && (e[i] = n[i]);
      this.data[t] = { ...e };
    }
    static load() {
      E.info("Loading save manager");
      try {
        ((this.data = this.read(qt) ?? {}),
          E.info("Settings loaded", this.data));
      } catch (Et) {
        E.error("Failed loading settings, trying backup", Et);
        try {
          ((this.data = this.read(Ht) ?? {}),
            E.info("Backup loaded", this.data));
        } catch (t) {
          (E.error("Backup also failed", t), (this.data = {}));
        }
      }
      this.loaded = !0;
      for (const [e, n] of this.systems) this.applySaved(e, n);
    }
    static register(t, e) {
      (this.systems.set(t, e), this.loaded && this.applySaved(t, e));
    }
    static apply(t, e) {
      this.applySaved(t, e);
    }
    static save() {
      if (this.loaded)
        try {
          const t = { ...this.data };
          for (const [n, i] of this.systems) t[n] = { ...i };
          const e = this.toBase64(this.encode(t));
          (localStorage.setItem(qt, e),
            localStorage.setItem(Ht, e),
            (this.data = t));
        } catch (Et) {
          E.error("Failed saving settings", Et);
        }
      else E.warn("Settings not loaded, skipping save");
    }
    static init() {
      this.initialized ||
        ((this.initialized = !0),
        this.load(),
        window.addEventListener("pagehide", () => this.save()),
        window.addEventListener("beforeunload", () => this.save()),
        document.addEventListener("visibilitychange", () => {
          "hidden" === document.visibilityState && this.save();
        }));
    }
  },
  Yt = class {
    static title;
    id;
    category;
    tab;
    settings;
    constructor(t, e) {
      const n = (function (t) {
        const e = h.get(t);
        if (!e) throw new Error(`${t.name} is not registered.`);
        return e;
      })(this.constructor);
      ((this.id = n.id),
        (this.category = n.category),
        (this.tab = t),
        e &&
          ((this.settings = e),
          Gt.apply(this.id, this.settings),
          Gt.register(this.id, this.settings)));
    }
    refresh() {
      this.tab.refresh();
    }
  };
function Wt(t) {
  return {
    name: t,
    system: (e) => (
      (function (t, e) {
        const n = { id: `${t}:${e.title}`, category: t, ctor: e };
        (p.push(n), h.set(e, n));
      })(t, e),
      e
    ),
  };
}
var Xt,
  Jt = Wt("Player"),
  Qt = Wt("Visual"),
  Zt = Wt("Misc");
function te() {
  return void 0 !== Xt;
}
Object.defineProperty(window, "client", {
  configurable: !0,
  set(t) {
    ((Xt = t), delete window.client);
  },
});
var ee = 0,
  ne = new Map();
function ie(t) {
  const e = "hook_" + ++ee,
    n = {
      ...t,
      id: e,
      unhook: () => {
        (t.unhook(), ne.delete(e));
      },
    };
  return (ne.set(e, n), n);
}
function re(t, e, n) {
  const i = t[e];
  if ("function" != typeof i)
    throw new Error(`hookMethod: "${String(e)}" not a function`);
  t[e] = function (...t) {
    if (n.replace) return n.replace.apply(this, [i.bind(this), ...t]);
    let e = t;
    if (n.before) {
      const r = n.before.call(this, i.bind(this), ...t);
      r && (e = r);
    }
    let r = i.apply(this, e);
    if (n.after) {
      const t = n.after.call(this, r, i.bind(this), ...e);
      void 0 !== t && (r = t);
    }
    return r;
  };
  return ie({
    target: t,
    original: i,
    kind: "method",
    key: e,
    unhook: () => {
      t[e] = i;
    },
  });
}
function se(t, e, n) {
  const i = Object.getOwnPropertyDescriptor(t, e);
  if (!i?.get) throw new Error(`${String(e)} has no getter.`);
  return (
    Object.defineProperty(t, e, {
      ...i,
      get() {
        return n.get(() => i.get.call(this), this);
      },
    }),
    ie({
      target: t,
      kind: "getter",
      key: e,
      unhook() {
        Object.defineProperty(t, e, i);
      },
    })
  );
}
(Jt.system(
  class extends Yt {
    static title = "Movement";
    constructor(t) {
      (super(t, {
        enabled: !1,
        onlySelf: !1,
        angleStep: 30,
        interpolation: "Linear",
      }),
        t.addBinding(this.settings, "enabled", { label: "Enable" }),
        t.addBinding(this.settings, "onlySelf", { label: "Only my player" }),
        t.addBinding(this.settings, "angleStep", {
          label: "Angle speed",
          max: 540,
          min: 30,
        }),
        t.addBinding(this.settings, "interpolation", {
          label: "Interpolation",
          options: {
            Linear: "Linear",
            "Ease-in": "Ease-in",
            "Ease-out": "Ease-out",
            Instant: "Instant",
          },
        }));
    }
    calculateShortestAngle(t, e) {
      let n = e - t;
      for (; n > Math.PI;) n -= 2 * Math.PI;
      for (; n < -Math.PI;) n += 2 * Math.PI;
      return n;
    }
    start() {
      const t = this;
      re(Xt.Bt.global.animal.prototype, "update", {
        replace(e, n, i) {
          const r = this.angle,
            s = e(n, i);
          if (!t.settings.enabled) return s;
          if (t.settings.onlySelf && this.id !== Xt.Ay?.id) return s;
          const o = void 0 !== this.target?.angle ? this.target.angle : r,
            a = t.calculateShortestAngle(r, o),
            l = n / (1e3 / t.settings.angleStep);
          let c = 0;
          switch (t.settings.interpolation) {
            case "Linear":
              c = a * Math.min(0.1 * l, 1);
              break;
            case "Ease-in":
              c = a * Math.min(1, 1 - Math.pow(2, 0.1 * -l));
              break;
            case "Instant":
              c = a;
              break;
            default:
              c = a * Math.min(1, 1 - Math.pow(0.9, l));
          }
          return (
            (this.angle = r + c),
            (this.screenCos = Math.cos(this.angle)),
            (this.screenSin = Math.sin(this.angle)),
            s
          );
        },
      });
    }
  },
),
  Jt.system(
    class extends Yt {
      static title = "Colors";
      constructor(t) {
        (super(t, {
          nameColorEnabled: !1,
          nameColor: "rgb(255, 255, 255)",
          outlineColorEnabled: !1,
          outlineColor: "rgb(255, 255, 255)",
        }),
          t
            .addBinding(this.settings, "nameColorEnabled", {
              label: "Enable name color",
            })
            .on("change", () => this.updatePlayerNameColor()),
          t
            .addBinding(this.settings, "nameColor", { label: "Name color" })
            .on("change", () => this.updatePlayerNameColor()),
          t
            .addBinding(this.settings, "outlineColorEnabled", {
              label: "Enable outline color",
            })
            .on("change", () => this.updatePlayerOutlineColor()),
          t
            .addBinding(this.settings, "outlineColor", {
              label: "Outline color",
            })
            .on("change", () => this.updatePlayerOutlineColor()));
      }
      updatePlayerNameColor() {
        const t = Xt.Ay;
        if (!t) return;
        const e = this.settings.nameColorEnabled
          ? this.settings.nameColor
          : "#ffffff";
        ((t.name.tint = e), t.arenaWins && (t.arenaWins.tint = e));
      }
      updatePlayerOutlineColor() {
        if (!this.settings.outlineColorEnabled) return;
        const t = Xt.Ay;
        t && (t.outline.tint = this.settings.outlineColor);
      }
      start() {
        const t = this;
        re(Xt, "Tb", {
          async after(e, n, i) {
            (re(i, "Zi", {
              async after() {
                t.updatePlayerNameColor();
              },
            }),
              re(i, "_z", {
                replace(e, n) {
                  if (!t.settings.outlineColorEnabled) return e.call(n);
                  t.updatePlayerOutlineColor();
                },
              }));
          },
        });
      }
    },
  ));
var oe = "https://s3.mope.io/mope-prod/items",
  ae = {
    Dragon: "https://mope.io/assets/animals/land/dragon/",
    "Dragon Classic": `${oe}/dragon_classic/`,
    "Dragon Star": `${oe}/dragon_community25_stardragon/`,
    "Dragon Knight": `${oe}/dragon_knight/`,
    "Dragon Aberrant": `${oe}/dragon_aberrant/`,
    "Dragon Mythical Serpent": `${oe}/dragon_mythical_serpent/`,
    "Dragon Gold": `${oe}/dragon_gold/`,
    "Dragon Firey": `${oe}/dragon_firey/`,
    "Dragon Magma": `${oe}/dragon_magma/`,
    "Dragon Forge": `${oe}/dragon_forge/`,
    "Dragon Santa": `${oe}/dragon_santa/`,
    "Dragon Squishy": `${oe}/dragon_summer21_squishy/`,
    "Dragon Behemoth": `${oe}/dragon_behemoth_hive/`,
    "Dragon Goofy": `${oe}/dragon_goofy/`,
    "Dragon Gargolgon": `${oe}/dragon_halloween_gargolgon/`,
  },
  le = new (class {
    usedKeys = new Map();
    register(t, e) {
      if ("NONE" === t) return;
      const n = this.usedKeys.get(t);
      (n && n !== e && n.unbind(), this.usedKeys.set(t, e));
    }
    unregister(t, e) {
      this.usedKeys.get(t) === e && this.usedKeys.delete(t);
    }
  })(),
  ce = class {
    key;
    callback;
    isListening = !1;
    buttonRef = null;
    label = "Keybind";
    settings;
    property;
    constructor(t, e, n) {
      ((this.settings = t),
        (this.property = e),
        (this.callback = n),
        (this.key = t[e]),
        "NONE" !== this.key && le.register(this.key, this),
        this.initListener());
    }
    getKey() {
      return this.key;
    }
    setKey(t) {
      ("NONE" !== this.key && le.unregister(this.key, this),
        (this.key = t),
        (this.settings[this.property] = t),
        "NONE" !== t && le.register(t, this),
        this.updateButtonTitle());
    }
    unbind() {
      this.setKey("NONE");
    }
    attachToTab(t, e = "Keybind") {
      return (
        (this.label = e),
        (this.buttonRef = t.addButton({ title: `${e}: [ ${this.key} ]` })),
        this.buttonRef.on("click", () => {
          ((this.isListening = !0),
            (this.buttonRef.title = `${e}: [ Press any key or DEL... ]`));
        }),
        window.addEventListener("keydown", (t) => {
          this.isListening &&
            (t.preventDefault(),
            "Escape" === t.code || "Delete" === t.code
              ? this.unbind()
              : this.setKey(t.code),
            (this.isListening = !1));
        }),
        this
      );
    }
    updateButtonTitle() {
      this.buttonRef &&
        (this.buttonRef.title = `${this.label}: [ ${this.key} ]`);
    }
    initListener() {
      window.addEventListener("keydown", (t) => {
        const e = t.target;
        (e &&
          ("INPUT" === e.tagName ||
            "TEXTAREA" === e.tagName ||
            e.isContentEditable)) ||
          this.isListening ||
          "NONE" === this.key ||
          t.code !== this.key ||
          this.callback();
      });
    }
  },
  pe = Object.fromEntries(Object.keys(ae).map((t) => [t, t])),
  he = {
    toNumber(t) {
      if ((t = t.trim()).startsWith("#"))
        return Number.parseInt(t.slice(1), 16);
      const e = t.match(/\d+/g);
      if (e && e.length >= 3) {
        const [t, n, i] = e.map(Number);
        return (t << 16) | (n << 8) | i;
      }
      return /^[0-9a-fA-F]{6}$/.test(t) ? Number.parseInt(t, 16) : 0;
    },
    toHex: (t) => `#${t.toString(16).padStart(6, "0").toUpperCase()}`,
    toRGB: (t) => `rgb(${(t >> 16) & 255}, ${(t >> 8) & 255}, ${255 & t})`,
    channels: (t) => ({ r: (t >> 16) & 255, g: (t >> 8) & 255, b: 255 & t }),
    fromRGB: (t, e, n) => (t << 16) | (e << 8) | n,
    lighten(t, e) {
      const { r: n, g: i, b: r } = this.channels(t);
      return this.fromRGB(
        Math.min(255, n + e),
        Math.min(255, i + e),
        Math.min(255, r + e),
      );
    },
    darken(t, e) {
      const { r: n, g: i, b: r } = this.channels(t);
      return this.fromRGB(
        Math.max(0, n - e),
        Math.max(0, i - e),
        Math.max(0, r - e),
      );
    },
  };
(Qt.system(
  class extends Yt {
    static title = "Camera";
    zoomBinding;
    constructor(t) {
      super(t, { enabled: !1, zoom: 3.7, step: 0.1 });
      const e = Xt.Br;
      (t
        .addBinding(this.settings, "enabled", { label: "Enable" })
        .on("change", (t) => {
          ((e.Lr = !t.value), t.value && (e.target.zoom = this.settings.zoom));
        }),
        (this.zoomBinding = t
          .addBinding(this.settings, "zoom", {
            label: "Zoom",
            min: 0.01,
            max: 10,
            step: 0.01,
          })
          .on("change", (t) => {
            this.settings.enabled && (e.target.zoom = t.value);
          })),
        t.addBinding(this.settings, "step", {
          label: "Scroll step",
          min: 0.01,
          max: 1,
          step: 0.01,
        }));
    }
    start() {
      const t = Xt.Br;
      document.addEventListener(
        "wheel",
        (e) => {
          if (!this.settings.enabled || !t) return;
          const n = e.deltaY > 0 ? -1 : 1;
          ((this.settings.zoom += n * this.settings.step),
            (this.settings.zoom = Math.min(
              10,
              Math.max(0.1, this.settings.zoom),
            )),
            this.zoomBinding.refresh(),
            (t.Lr = !1),
            (t.target.zoom = this.settings.zoom));
        },
        { passive: !0 },
      );
    }
  },
),
  Qt.system(
    class extends Yt {
      static title = "Skin changer";
      states = new WeakMap();
      hooked = !1;
      textures = new Map();
      constructor(t) {
        super(t, {
          mySkinEnabled: !1,
          mySkinKeybind: "KeyT",
          mySkin: "Dragon Classic",
          othersSkinEnabled: !1,
          othersSkinKeybind: "KeyY",
          othersSkin: "Dragon Classic",
        });
        const e = t
          .addBinding(this.settings, "mySkinEnabled", {
            label: "My skin enabled",
          })
          .on("change", () => this.refreshTextures());
        (new ce(this.settings, "mySkinKeybind", () => {
          ((this.settings.mySkinEnabled = !this.settings.mySkinEnabled),
            e.refresh());
        }).attachToTab(t),
          t
            .addBinding(this.settings, "mySkin", {
              label: "My skin",
              options: pe,
            })
            .on("change", () => this.refreshTextures()),
          t.addBlade({ view: "separator" }));
        const n = t
          .addBinding(this.settings, "othersSkinEnabled", {
            label: "Others skin enabled",
          })
          .on("change", () => this.refreshTextures());
        (new ce(this.settings, "othersSkinKeybind", () => {
          ((this.settings.othersSkinEnabled = !this.settings.othersSkinEnabled),
            n.refresh());
        }).attachToTab(t),
          t
            .addBinding(this.settings, "othersSkin", {
              label: "Others skin",
              options: pe,
            })
            .on("change", () => this.refreshTextures()));
      }
      start() {
        const t = Xt.Bt.global.animal,
          e = this;
        (re(t.prototype, "init", {
          async after(t) {
            await t;
            const n = this.base;
            n &&
              (e.applyTexture(this),
              e.hooked ||
                ((e.hooked = !0),
                (function (t, e, n) {
                  const i = Object.prototype.hasOwnProperty.call(t, e);
                  let r = t,
                    s = Object.getOwnPropertyDescriptor(r, e);
                  for (; !s && r && ((r = Object.getPrototypeOf(r)), r);)
                    s = Object.getOwnPropertyDescriptor(r, e);
                  const o = s ?? null,
                    a = new WeakMap(),
                    l = !(!s?.get && !s?.set),
                    c = !!s && "value" in s;
                  (Object.defineProperty(t, e, {
                    configurable: s?.configurable ?? !0,
                    enumerable: s?.enumerable ?? !1,
                    get() {
                      const t = () =>
                        l
                          ? s.get.call(this)
                          : (!a.has(this) && c && a.set(this, s.value),
                            a.get(this));
                      return n.get ? n.get(t, this) : t();
                    },
                    set(t) {
                      const e = (t) => {
                        l ? s.set.call(this, t) : a.set(this, t);
                      };
                      n.set ? n.set(t, e, this) : e(t);
                    },
                  }),
                    ie({
                      target: t,
                      kind: "property",
                      key: e,
                      unhook: () => {
                        i && o ? Object.defineProperty(t, e, o) : delete t[e];
                      },
                    }));
                })(Object.getPrototypeOf(n), "texture", {
                  set: (t, n, i) => {
                    let r = e.states.get(i);
                    (r
                      ? (r.original = t)
                      : ((r = { original: t, enabled: !1 }),
                        e.states.set(i, r)),
                      n(r.enabled ? (r.override ?? t) : t));
                  },
                })));
          },
        }),
          re(t.prototype, "destroy", {
            after() {
              const t = this.base;
              t && e.states.delete(t);
            },
          }));
      }
      refreshTextures() {
        for (const t of Xt.Fs.animal.values()) this.applyTexture(t);
      }
      async applyTexture(t) {
        const e = t.base;
        if (!e) return;
        const n = this.states.get(e);
        if (!n) return;
        const i = t.id === Xt.Ay?.id,
          r = i ? this.settings.mySkinEnabled : this.settings.othersSkinEnabled;
        if (((n.enabled = r), !r)) return void (e.texture = n.original);
        const s = i ? this.settings.mySkin : this.settings.othersSkin,
          o = ae[s];
        ((n.override = await this.loadTexture(`${o}body.webp`, n.original)),
          (e.texture = n.original));
      }
      loadTexture(t, e) {
        let n = this.textures.get(t);
        return (
          n ||
          ((n = (async () => {
            const n = new Image();
            return (
              (n.crossOrigin = "anonymous"),
              (n.src = t),
              await n.decode(),
              e.constructor.from(n)
            );
          })()),
          this.textures.set(t, n),
          n)
        );
      }
    },
  ),
  Qt.system(
    class extends Yt {
      static title = "Arena";
      constructor(t) {
        (super(t, {
          arenaColorEnabled: !1,
          arenaColor: "rgb(0, 0, 0)",
          hideGrid: !1,
          hideWorld: !0,
        }),
          t
            .addBinding(this.settings, "arenaColorEnabled", {
              label: "Arena color",
            })
            .on("change", (t) => {
              ((e.hidden = !t.value), this.redraw());
            }));
        const e = t
          .addBinding(this.settings, "arenaColor", {
            label: "Color",
            view: "color",
            hidden: !this.settings.arenaColorEnabled,
          })
          .on("change", () => this.redraw());
        (t
          .addBinding(this.settings, "hideGrid", { label: "Hide grid" })
          .on("change", () => this.redraw()),
          t.addBinding(this.settings, "hideWorld", { label: "Hide world" }));
      }
      redraw() {
        Xt.gw.render();
      }
      start() {
        const t = this,
          e = Xt.Bt.global;
        for (const [i, r] of Object.entries(e))
          "animal" !== i &&
            "arena" !== i &&
            re(r.prototype, "Dl", {
              replace: (e, ...n) =>
                (!t.settings.hideWorld || !Xt.Ay?.arena) && e(...n),
            });
        let n;
        re(e.animal.prototype, "synchronize", {
          after() {
            if (this !== Xt.Ay) return;
            const e = !!this.arena;
            n !== e && ((n = e), t.redraw());
          },
        });
        (re(Xt.gw, "render", {
          replace() {
            const e = !!Xt.Ay?.arena;
            ((this.grid.visible = !e || !t.settings.hideGrid),
              this.graphics.clear());
            const n =
              t.settings.arenaColorEnabled && e
                ? he.toNumber(t.settings.arenaColor)
                : void 0;
            for (const t of Object.values(this.biomes).sort(
              (t, e) => t.z - e.z,
            )) {
              (this.graphics.beginPath(),
                this.graphics.moveTo(t.points[0].x, t.points[0].y));
              for (const n of t) this.graphics.lineTo(n.x, n.y);
              if (
                (this.graphics.closePath(),
                this.graphics.fill(n ?? t.color),
                !t.beach)
              )
                continue;
              (this.graphics.beginPath(),
                this.graphics.moveTo(t.beach.points[0].x, t.beach.points[0].y));
              for (const n of t.beach) this.graphics.lineTo(n.x, n.y);
              (this.graphics.closePath(),
                this.graphics.fill(n ?? this.colors.fill.sand));
              const e = 56,
                { min: i, max: r } = t.bounds;
              (this.graphics.rect(
                i.x + e,
                i.y + e,
                r.x - i.x - 112,
                r.y - i.y - 112,
              ),
                this.graphics.cut());
            }
          },
        }),
          this.redraw());
      }
    },
  ),
  Qt.system(
    class extends Yt {
      static title = "Hidden animals";
      constructor(t) {
        (super(t, { showHoleAnimals: !1, holeAnimalsAlpha: 0.65 }),
          t.addBinding(this.settings, "showHoleAnimals", {
            label: "Show in hole",
          }),
          t.addBinding(this.settings, "holeAnimalsAlpha", {
            label: "Hole alpha",
            max: 1,
            min: 0,
          }),
          t.addButton({ title: "lower", label: "lower" }).on("click", () => {
            Xt.Ay?.Ul("divingAnimal");
          }),
          t.addButton({ title: "upper", label: "upper" }).on("click", () => {
            Xt.Ay?.Ul("flyingAnimal");
          }));
      }
      getClosestAnimal() {
        const t = Xt.Ay;
        if (!t) return;
        let e,
          n = 1 / 0;
        for (const i of Xt.Fs.animal.values()) {
          if (!i.spawned || i === t || !i.zm(t)) continue;
          const r = t.position.distanceSquared(i.position),
            s = (t.target.size.x + i.target.size.x) / 2;
          r > s * s || (r < n && ((n = r), (e = i)));
        }
        return e;
      }
      start() {
        const t = this,
          e = Xt.Bt.global.animal;
        let n;
        (re(e.prototype, "synchronize", {
          replace(e, ...i) {
            const r = e(...i),
              s = Xt.Ay;
            if (!s || this !== s) return r;
            const o = t.getClosestAnimal();
            if (s.arena || !o) return ((n = void 0), s.Ul("defaultAnimal"), r);
            const a =
              s.target.size.x > o.target.size.x
                ? "divingAnimal"
                : "flyingAnimal";
            return (n === a || ((n = a), s.Ul(a)), r);
          },
        }),
          re(e.prototype, "Ul", {
            replace(t, e) {
              const i = Xt.Ay;
              return !i || this !== i || i.arena || void 0 === n ? t(e) : t(n);
            },
          }),
          se(e.prototype, "Tt", {
            get(e, n) {
              const i = Xt.Ay;
              return !t.settings.showHoleAnimals || i?.arena || i?.id == n.id
                ? e()
                : n.hole
                  ? t.settings.holeAnimalsAlpha
                  : e();
            },
          }));
      }
    },
  ),
  Qt.system(
    class extends Yt {
      static title = "Animals stats";
      constructor(t) {
        (super(t, { showAnimalsWins: !0 }),
          t.addBinding(this.settings, "showAnimalsWins", {
            label: "Show wins",
          }));
      }
      start() {
        const t = this;
        se(Xt.Bt.global.animal.prototype, "Db", {
          get: (e, n) =>
            !(!t.settings.showAnimalsWins || !n.name.visible) || e(),
        });
      }
    },
  ));
var ue,
  de,
  ve,
  me,
  fe,
  ge,
  be,
  we,
  _e,
  ye,
  xe,
  Ce,
  Pe,
  Ee,
  ke,
  Se,
  Ve,
  Me,
  Le,
  De,
  Oe,
  Te,
  Ae,
  je,
  Ie,
  ze,
  Be,
  Ue,
  Re,
  Ne,
  Fe,
  Ke,
  $e,
  qe,
  He,
  Ge,
  Ye,
  We,
  Xe,
  Je,
  Qe,
  Ze,
  tn,
  en,
  nn,
  rn,
  sn,
  on,
  an,
  ln,
  cn,
  pn,
  hn,
  un,
  dn,
  vn,
  mn,
  fn,
  gn,
  bn,
  wn,
  _n,
  yn,
  xn,
  Cn,
  Pn,
  En,
  kn,
  Sn,
  Vn,
  Mn,
  Ln,
  Dn,
  On,
  Tn,
  An,
  jn,
  In,
  zn,
  Bn,
  Un,
  Rn,
  Nn,
  Fn,
  Kn,
  $n,
  qn,
  Hn,
  Gn,
  Yn,
  Wn,
  Xn,
  Jn,
  Qn,
  Zn,
  ti,
  ei,
  ni,
  ii,
  ri,
  si,
  oi,
  ai,
  li,
  ci,
  pi,
  hi,
  ui,
  di,
  vi,
  mi,
  fi,
  gi,
  bi,
  wi,
  _i,
  yi,
  xi,
  Ci,
  Pi,
  Ei,
  ki,
  Si,
  Vi,
  Mi,
  Li,
  Di,
  Oi,
  Ti,
  Ai,
  ji,
  Ii,
  zi,
  Bi,
  Ui,
  Ri,
  Ni,
  Fi,
  Ki,
  $i,
  qi,
  Hi,
  Gi,
  Yi,
  Wi,
  Xi,
  Ji,
  Qi,
  Zi,
  tr,
  er,
  nr,
  ir,
  rr,
  sr,
  or,
  ar,
  lr,
  cr,
  pr,
  hr,
  ur,
  dr,
  vr,
  mr,
  fr,
  gr,
  br,
  wr,
  _r,
  yr,
  xr,
  Cr,
  Pr,
  Er,
  kr,
  Sr,
  Vr,
  Mr,
  Lr,
  Dr,
  Or,
  Tr,
  Ar,
  jr,
  Ir,
  zr,
  Br,
  Ur,
  Rr,
  Nr,
  Fr,
  Kr,
  $r = P({ defaults: { tag: "minhub" } });
function qr(t) {
  return null == t;
}
function Hr(t) {
  return null !== t && "object" == typeof t;
}
function Gr(t) {
  return null !== t && "object" == typeof t;
}
function Yr(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Wr(t, e) {
  return Array.from(new Set([...Object.keys(t), ...Object.keys(e)])).reduce(
    (n, i) => {
      const r = t[i],
        s = e[i];
      return Gr(r) && Gr(s)
        ? Object.assign(Object.assign({}, n), { [i]: Wr(r, s) })
        : Object.assign(Object.assign({}, n), { [i]: i in e ? s : r });
    },
    {},
  );
}
function Xr(t) {
  return !!Hr(t) && "target" in t;
}
function Jr(t, e) {
  const n = null == e ? void 0 : e.constraint,
    i = null == e ? void 0 : e.equals;
  return n || i ? new fe(t, e) : new ge(t);
}
function Qr(t) {
  return (e, n) => {
    for (let i = 0; i < t.length; i++) {
      const r = t[i](e, n);
      if ("" !== r) return r;
    }
    return "";
  };
}
function Zr(t, e) {
  var n;
  const i = t.substr(e).match(/^\s+/);
  return null !== (n = i && i[0]) && void 0 !== n ? n : "";
}
function ts(t, e) {
  var n;
  const i = t.substr(e).match(/^[0-9]+/);
  return null !== (n = i && i[0]) && void 0 !== n ? n : "";
}
function es(t, e) {
  const n = t.substr(e, 1);
  if (((e += 1), "e" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    const n = ts(t, e);
    if ("" !== n) return n;
    const i = t.substr(e, 1);
    if ("-" !== i && "+" !== i) return "";
    const r = ts(t, (e += 1));
    return "" === r ? "" : i + r;
  })(t, e);
  return "" === i ? "" : n + i;
}
function ns(t, e) {
  const n = t.substr(e, 1);
  if ("0" === n) return n;
  const i = (function (t, e) {
    const n = t.substr(e, 1);
    return n.match(/^[1-9]$/) ? n : "";
  })(t, e);
  return ((e += i.length), "" === i ? "" : i + ts(t, e));
}
function is(t, e) {
  const n = ns(t, e);
  if (((e += n.length), "" === n)) return "";
  const i = t.substr(e, 1);
  if (((e += i.length), "." !== i)) return "";
  const r = ts(t, e);
  return n + i + r + es(t, (e += r.length));
}
function rs(t, e) {
  const n = t.substr(e, 1);
  if (((e += n.length), "." !== n)) return "";
  const i = ts(t, e);
  return ((e += i.length), "" === i ? "" : n + i + es(t, e));
}
function ss(t, e) {
  const n = ns(t, e);
  return ((e += n.length), "" === n ? "" : n + es(t, e));
}
function os(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0b" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[01]+/);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function as(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0o" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[0-7]+/);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function ls(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0x" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[0-9a-f]+/i);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function cs(t, e) {
  var n;
  return null !==
    (n = (function (t, e) {
      const n = Me(t, e);
      return (
        (e += n.length),
        "" === n ? null : { evaluable: new Ce(n), cursor: e }
      );
    })(t, e)) && void 0 !== n
    ? n
    : (function (t, e) {
        const n = t.substr(e, 1);
        if (((e += n.length), "(" !== n)) return null;
        const i = us(t, e);
        if (!i) return null;
        ((e = i.cursor), (e += Zr(t, e).length));
        const r = t.substr(e, 1);
        return (
          (e += r.length),
          ")" !== r ? null : { evaluable: i.evaluable, cursor: e }
        );
      })(t, e);
}
function ps(t, e) {
  const n = cs(t, e);
  if (n) return n;
  const i = t.substr(e, 1);
  if (((e += i.length), "+" !== i && "-" !== i && "~" !== i)) return null;
  const r = ps(t, e);
  return r
    ? { cursor: (e = r.cursor), evaluable: new Se(i, r.evaluable) }
    : null;
}
function hs(t, e, n) {
  n += Zr(e, n).length;
  const i = t.filter((t) => e.startsWith(t, n))[0];
  return i
    ? ((n += i.length), { cursor: (n += Zr(e, n).length), operator: i })
    : null;
}
function us(t, e) {
  return ((e += Zr(t, e).length), Le(t, e));
}
function ds(t) {
  var e;
  const n = (function (t) {
    const e = us(t, 0);
    return e
      ? e.cursor + Zr(t, e.cursor).length !== t.length
        ? null
        : e.evaluable
      : null;
  })(t);
  return null !== (e = null == n ? void 0 : n.evaluate()) && void 0 !== e
    ? e
    : null;
}
function vs(t) {
  if ("number" == typeof t) return t;
  if ("string" == typeof t) {
    const e = ds(t);
    if (!qr(e)) return e;
  }
  return 0;
}
function ms(t) {
  return String(t);
}
function fs(t) {
  return (e) => e.toFixed(Math.max(Math.min(t, 20), 0));
}
function gs(t, e, n, i, r) {
  return i + ((t - e) / (n - e)) * (r - i);
}
function bs(t) {
  return String(t.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
}
function ws(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function _s(t, e) {
  return ((t % e) + e) % e;
}
function ys(t, e) {
  return qr(t.step) ? Math.max(bs(e), 2) : bs(t.step);
}
function xs(t) {
  var e;
  return null !== (e = t.step) && void 0 !== e ? e : 1;
}
function Cs(t, e) {
  var n;
  const i = Math.abs(null !== (n = t.step) && void 0 !== n ? n : e);
  return 0 === i ? 0.1 : Math.pow(10, Math.floor(Math.log10(i)) - 1);
}
function Ps(t, e) {
  return qr(t.step) ? null : new xe(t.step, e);
}
function Es(t) {
  return qr(t.max) || qr(t.min)
    ? qr(t.max) && qr(t.min)
      ? null
      : new ye({ max: t.max, min: t.min })
    : new _e({ max: t.max, min: t.min });
}
function ks(t, e) {
  var n, i, r;
  return {
    formatter: null !== (n = t.format) && void 0 !== n ? n : fs(ys(t, e)),
    keyScale: null !== (i = t.keyScale) && void 0 !== i ? i : xs(t),
    pointerScale: null !== (r = t.pointerScale) && void 0 !== r ? r : Cs(t, e),
  };
}
function Ss(t) {
  return {
    format: t.optional.function,
    keyScale: t.optional.number,
    max: t.optional.number,
    min: t.optional.number,
    pointerScale: t.optional.number,
    step: t.optional.number,
  };
}
function Vs(t) {
  return {
    constraint: t.constraint,
    textProps: we.fromObject(ks(t.params, t.initialValue)),
  };
}
function Ms(t) {
  return (e) => (n) => {
    if (!e && void 0 === n) return { succeeded: !1, value: void 0 };
    if (e && void 0 === n) return { succeeded: !0, value: void 0 };
    const i = t(n);
    return void 0 !== i
      ? { succeeded: !0, value: i }
      : { succeeded: !1, value: void 0 };
  };
}
function Ls(t) {
  return {
    custom: (e) => Ms(e)(t),
    boolean: Ms((t) => ("boolean" == typeof t ? t : void 0))(t),
    number: Ms((t) => ("number" == typeof t ? t : void 0))(t),
    string: Ms((t) => ("string" == typeof t ? t : void 0))(t),
    function: Ms((t) => ("function" == typeof t ? t : void 0))(t),
    constant: (e) => Ms((t) => (t === e ? e : void 0))(t),
    raw: Ms((t) => t)(t),
    object: (e) =>
      Ms((t) => {
        var n;
        if (null !== (n = t) && "object" == typeof n)
          return (function (t, e) {
            return Object.keys(e).reduce((n, i) => {
              if (void 0 === n) return;
              const r = (0, e[i])(t[i]);
              return r.succeeded
                ? Object.assign(Object.assign({}, n), { [i]: r.value })
                : void 0;
            }, {});
          })(t, e);
      })(t),
    array: (e) =>
      Ms((t) => {
        var n;
        if (Array.isArray(t))
          return (
            (n = e),
            t.reduce((t, e) => {
              if (void 0 === t) return;
              const i = n(e);
              return i.succeeded && void 0 !== i.value
                ? [...t, i.value]
                : void 0;
            }, [])
          );
      })(t),
  };
}
function Ds(t, e) {
  const n = e(Ue),
    i = Ue.required.object(n)(t);
  return i.succeeded ? i.value : void 0;
}
function Os(t, e, n, i) {
  if (e && !e(t)) return !1;
  const r = Ds(t, n);
  return !!r && i(r);
}
function Ts(t, e) {
  var n;
  return Wr(
    null !== (n = null == t ? void 0 : t()) && void 0 !== n ? n : {},
    e,
  );
}
function As(t) {
  return "value" in t;
}
function js(t) {
  if (!Hr(t) || !("binding" in t)) return !1;
  return Xr(t.binding);
}
function Is(t) {
  t.offsetHeight;
}
function zs(t) {
  return void 0 !== t.ontouchstart;
}
function Bs() {
  return globalThis.document;
}
function Us(t, e) {
  const n = t.createElementNS(Re, "svg");
  return ((n.innerHTML = Ne[e]), n);
}
function Rs(t, e, n) {
  t.insertBefore(e, t.children[n]);
}
function Ns(t) {
  t.parentElement && t.parentElement.removeChild(t);
}
function Fs(t) {
  for (; t.children.length > 0;) t.removeChild(t.children[0]);
}
function Ks(t) {
  return t.relatedTarget
    ? t.relatedTarget
    : "explicitOriginalTarget" in t
      ? t.explicitOriginalTarget
      : null;
}
function $s(t, e) {
  (t.emitter.on("change", (t) => {
    e(t.rawValue);
  }),
    e(t.rawValue));
}
function qs(t, e, n) {
  $s(t.value(e), n);
}
function Hs(t) {
  return (e, n) =>
    [Fe, "-", t, "v", e ? `_${e}` : "", n ? `-${n}` : ""].join("");
}
function Gs(t) {
  const e = Object.assign({}, t);
  return (delete e.value, e);
}
function Ys(t) {
  return (
    As(t) &&
    (function (t) {
      if (!("binding" in t)) return !1;
      const e = t.binding;
      return Xr(e) && "read" in e && "write" in e;
    })(t.value)
  );
}
function Ws(t, e) {
  for (; t.length < e;) t.push(void 0);
}
function Xs(t) {
  const e = t.indexOf(void 0);
  return e < 0 ? t : t.slice(0, e);
}
function Js(t) {
  return (
    As(t) &&
    (function (t) {
      if (!("binding" in t)) return !1;
      const e = t.binding;
      return Xr(e) && "read" in e && !("write" in e);
    })(t.value)
  );
}
function Qs(t, e) {
  return (n) => {
    !(function (t, e, n) {
      n ? t.classList.add(e) : t.classList.remove(e);
    })(t, e, n);
  };
}
function Zs(t, e) {
  $s(t, (t) => {
    e.textContent = null != t ? t : "";
  });
}
function to(t) {
  return Object.assign({ core: an }, t);
}
function eo(t) {
  return "rackController" in t;
}
function no(t) {
  return eo(t) ? t.rackController.rack.bcSet_ : null;
}
function io() {
  return new we({ positions: Jr([], { equals: Yr }) });
}
function ro(t, e) {
  e.style.height = t.styleHeight;
}
function so(t, e) {
  (t.value("expanded").emitter.on("beforechange", () => {
    if ((t.set("completed", !1), qr(t.get("expandedHeight")))) {
      const n = (function (t, e) {
        let n = 0;
        return (
          (function (t, e) {
            const n = t.style.transition;
            ((t.style.transition = "none"), e(), (t.style.transition = n));
          })(e, () => {
            (t.set("expandedHeight", null),
              t.set("temporaryExpanded", !0),
              Is(e),
              (n = e.clientHeight),
              t.set("temporaryExpanded", null),
              Is(e));
          }),
          n
        );
      })(t, e);
      n > 0 && t.set("expandedHeight", n);
    }
    (t.set("shouldFixHeight", !0), Is(e));
  }),
    t.emitter.on("change", () => {
      ro(t, e);
    }),
    ro(t, e),
    e.addEventListener("transitionend", (e) => {
      "height" === e.propertyName && t.cleanUpTransition();
    }));
}
function oo(t, e) {
  return Qs(t, yn(void 0, e));
}
function ao(t, e) {
  if (t instanceof e) return t;
  if (t instanceof Un) {
    const n = t.constraints.reduce(
      (t, n) => t || (n instanceof e ? n : null),
      null,
    );
    if (n) return n;
  }
  return null;
}
function lo(t) {
  var e;
  const n = Ue;
  return Array.isArray(t)
    ? null ===
        (e = Ds({ items: t }, (t) => ({
          items: t.required.array(
            t.required.object({
              text: t.required.string,
              value: t.required.raw,
            }),
          ),
        }))) || void 0 === e
      ? void 0
      : e.items
    : "object" == typeof t
      ? n.required.raw(t).value
      : void 0;
}
function co(t) {
  if (Array.isArray(t)) return t;
  const e = [];
  return (
    Object.keys(t).forEach((n) => {
      e.push({ text: n, value: t[n] });
    }),
    e
  );
}
function po(t) {
  return qr(t) ? null : new Rn(co(t));
}
function ho(t) {
  return "false" !== t && !!t;
}
function uo(t) {
  return (function (t) {
    return String(t);
  })(t);
}
function vo(t) {
  return Xn(t) + "%";
}
function mo(t) {
  return String(t);
}
function fo(t) {
  return t;
}
function go({ primary: t, secondary: e, forward: n, backward: i }) {
  let r = !1;
  function s(t) {
    r || ((r = !0), t(), (r = !1));
  }
  (t.emitter.on("change", (i) => {
    s(() => {
      e.setRawValue(n(t.rawValue, e.rawValue), i.options);
    });
  }),
    e.emitter.on("change", (r) => {
      (s(() => {
        t.setRawValue(i(t.rawValue, e.rawValue), r.options);
      }),
        s(() => {
          e.setRawValue(n(t.rawValue, e.rawValue), r.options);
        }));
    }),
    s(() => {
      e.setRawValue(n(t.rawValue, e.rawValue), { forceEmit: !1, last: !0 });
    }));
}
function bo(t, e) {
  const n = t * (e.altKey ? 0.1 : 1) * (e.shiftKey ? 10 : 1);
  return e.upKey ? +n : e.downKey ? -n : 0;
}
function wo(t) {
  return {
    altKey: t.altKey,
    downKey: "ArrowDown" === t.key,
    shiftKey: t.shiftKey,
    upKey: "ArrowUp" === t.key,
  };
}
function _o(t) {
  return {
    altKey: t.altKey,
    downKey: "ArrowLeft" === t.key,
    shiftKey: t.shiftKey,
    upKey: "ArrowRight" === t.key,
  };
}
function yo(t) {
  return (
    (function (t) {
      return "ArrowUp" === t || "ArrowDown" === t;
    })(t) ||
    "ArrowLeft" === t ||
    "ArrowRight" === t
  );
}
function xo(t, e) {
  var n, i;
  const r = e.ownerDocument.defaultView,
    s = e.getBoundingClientRect();
  return {
    x:
      t.pageX -
      ((null !== (n = r && r.scrollX) && void 0 !== n ? n : 0) + s.left),
    y:
      t.pageY -
      ((null !== (i = r && r.scrollY) && void 0 !== i ? i : 0) + s.top),
  };
}
function Co(t) {
  return {
    sliderProps: new we({ keyScale: t.keyScale, max: t.max, min: t.min }),
    textProps: new we({
      formatter: Jr(t.formatter),
      keyScale: t.keyScale,
      pointerScale: Jr(t.pointerScale),
    }),
  };
}
function Po(t) {
  return `--${ai[t]}`;
}
function Eo(t) {
  return Ss(t);
}
function ko(t) {
  if (Gr(t)) return Ds(t, Eo);
}
function So(t, e) {
  if (!t) return;
  const n = [],
    i = Ps(t, e);
  i && n.push(i);
  const r = Es(t);
  return (r && n.push(r), new Un(n));
}
function Vo(t) {
  if ("inline" === t || "popup" === t) return t;
}
function Mo(t, e) {
  t.write(e);
}
function Lo(t, e, n) {
  const i = ws(t / 255, 0, 1),
    r = ws(e / 255, 0, 1),
    s = ws(n / 255, 0, 1),
    o = Math.max(i, r, s),
    a = Math.min(i, r, s),
    l = o - a;
  let c = 0,
    p = 0;
  const h = (a + o) / 2;
  return (
    0 !== l &&
      ((p = l / (1 - Math.abs(o + a - 1))),
      (c = i === o ? (r - s) / l : r === o ? 2 + (s - i) / l : 4 + (i - r) / l),
      (c = c / 6 + (c < 0 ? 1 : 0))),
    [360 * c, 100 * p, 100 * h]
  );
}
function Do(t, e, n) {
  const i = ((t % 360) + 360) % 360,
    r = ws(e / 100, 0, 1),
    s = ws(n / 100, 0, 1),
    o = (1 - Math.abs(2 * s - 1)) * r,
    a = o * (1 - Math.abs(((i / 60) % 2) - 1)),
    l = s - o / 2;
  let c, p, h;
  return (
    ([c, p, h] =
      i >= 0 && i < 60
        ? [o, a, 0]
        : i >= 60 && i < 120
          ? [a, o, 0]
          : i >= 120 && i < 180
            ? [0, o, a]
            : i >= 180 && i < 240
              ? [0, a, o]
              : i >= 240 && i < 300
                ? [a, 0, o]
                : [o, 0, a]),
    [255 * (c + l), 255 * (p + l), 255 * (h + l)]
  );
}
function Oo(t, e, n) {
  const i = ws(t / 255, 0, 1),
    r = ws(e / 255, 0, 1),
    s = ws(n / 255, 0, 1),
    o = Math.max(i, r, s),
    a = o - Math.min(i, r, s);
  let l;
  l =
    0 === a
      ? 0
      : o === i
        ? (((((r - s) / a) % 6) + 6) % 6) * 60
        : o === r
          ? 60 * ((s - i) / a + 2)
          : 60 * ((i - r) / a + 4);
  return [l, 100 * (0 === o ? 0 : a / o), 100 * o];
}
function To(t, e, n) {
  const i = _s(t, 360),
    r = ws(e / 100, 0, 1),
    s = ws(n / 100, 0, 1),
    o = s * r,
    a = o * (1 - Math.abs(((i / 60) % 2) - 1)),
    l = s - o;
  let c, p, h;
  return (
    ([c, p, h] =
      i >= 0 && i < 60
        ? [o, a, 0]
        : i >= 60 && i < 120
          ? [a, o, 0]
          : i >= 120 && i < 180
            ? [0, o, a]
            : i >= 180 && i < 240
              ? [0, a, o]
              : i >= 240 && i < 300
                ? [a, 0, o]
                : [o, 0, a]),
    [255 * (c + l), 255 * (p + l), 255 * (h + l)]
  );
}
function Ao(t, e, n) {
  const i = n + (e * (100 - Math.abs(2 * n - 100))) / 200;
  return [
    t,
    0 !== i ? (e * (100 - Math.abs(2 * n - 100))) / i : 0,
    n + (e * (100 - Math.abs(2 * n - 100))) / 200,
  ];
}
function jo(t, e, n) {
  const i = 100 - Math.abs((n * (200 - e)) / 100 - 100);
  return [t, 0 !== i ? (e * n) / i : 0, (n * (200 - e)) / 200];
}
function Io(t) {
  return [t[0], t[1], t[2]];
}
function zo(t, e) {
  return [t[0], t[1], t[2], e];
}
function Bo(t, e) {
  return [
    "float" === e ? 1 : "rgb" === t ? 255 : 360,
    "float" === e ? 1 : "rgb" === t ? 255 : 100,
    "float" === e ? 1 : "rgb" === t ? 255 : 100,
  ];
}
function Uo(t, e) {
  return t === e ? e : _s(t, e);
}
function Ro(t, e, n) {
  var i;
  const r = Bo(e, n);
  return [
    "rgb" === e ? ws(t[0], 0, r[0]) : Uo(t[0], r[0]),
    ws(t[1], 0, r[1]),
    ws(t[2], 0, r[2]),
    ws(null !== (i = t[3]) && void 0 !== i ? i : 1, 0, 1),
  ];
}
function No(t, e, n, i) {
  const r = Bo(e, n),
    s = Bo(e, i);
  return t.map((t, e) => (t / r[e]) * s[e]);
}
function Fo(t, e, n) {
  const i = No(t, e.mode, e.type, "int");
  return No(vi[e.mode][n.mode](...i), n.mode, "int", n.type);
}
function Ko(t) {
  return "int" === t ? "int" : "float" === t ? "float" : void 0;
}
function $o(t) {
  return Ds(t, (t) => ({
    color: t.optional.object({
      alpha: t.optional.boolean,
      type: t.optional.custom(Ko),
    }),
    expanded: t.optional.boolean,
    picker: t.optional.custom(Vo),
    readonly: t.optional.constant(!1),
  }));
}
function qo(t) {
  return t ? 0.1 : 1;
}
function Ho(t) {
  var e;
  return null === (e = t.color) || void 0 === e ? void 0 : e.type;
}
function Go(t, e, n) {
  return wi[n](t, e);
}
function Yo(t, e) {
  if (t.type === e) return t;
  if (
    (function (t) {
      return "int" === t.type;
    })(t) &&
    "float" === e
  )
    return (function (t) {
      const e = t.getComponents(),
        n = Bo(t.mode, "int");
      return new bi(
        [
          gs(e[0], 0, n[0], 0, 1),
          gs(e[1], 0, n[1], 0, 1),
          gs(e[2], 0, n[2], 0, 1),
          e[3],
        ],
        t.mode,
      );
    })(t);
  if (
    (function (t) {
      return "float" === t.type;
    })(t) &&
    "int" === e
  )
    return (function (t) {
      const e = t.getComponents(),
        n = Bo(t.mode, "int");
      return new mi(
        [
          Math.round(gs(e[0], 0, 1, 0, n[0])),
          Math.round(gs(e[1], 0, 1, 0, n[1])),
          Math.round(gs(e[2], 0, 1, 0, n[2])),
          e[3],
        ],
        t.mode,
      );
    })(t);
  throw de.shouldNeverHappen();
}
function Wo(t, e) {
  const n = t.match(/^(.+)%$/);
  return n
    ? Math.min(0.01 * parseFloat(n[1]) * e, e)
    : Math.min(parseFloat(t), e);
}
function Xo(t) {
  const e = t.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
  if (!e) return parseFloat(t);
  const n = parseFloat(e[1]),
    i = e[2];
  return _i[i](n);
}
function Jo(t) {
  const e = t.match(
    /^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Wo(e[1], 255), Wo(e[2], 255), Wo(e[3], 255)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function Qo(t) {
  const e = Jo(t);
  return e ? new mi(e, "rgb") : null;
}
function Zo(t) {
  const e = t.match(
    /^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Wo(e[1], 255), Wo(e[2], 255), Wo(e[3], 255), Wo(e[4], 1)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function ta(t) {
  const e = Zo(t);
  return e ? new mi(e, "rgb") : null;
}
function ea(t) {
  const e = t.match(
    /^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Xo(e[1]), Wo(e[2], 100), Wo(e[3], 100)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function na(t) {
  const e = ea(t);
  return e ? new mi(e, "hsl") : null;
}
function ia(t) {
  const e = t.match(
    /^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Xo(e[1]), Wo(e[2], 100), Wo(e[3], 100), Wo(e[4], 1)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function ra(t) {
  const e = ia(t);
  return e ? new mi(e, "hsl") : null;
}
function sa(t) {
  const e = t.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (e)
    return [
      parseInt(e[1] + e[1], 16),
      parseInt(e[2] + e[2], 16),
      parseInt(e[3] + e[3], 16),
    ];
  const n = t.match(
    /^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  return n
    ? [parseInt(n[1], 16), parseInt(n[2], 16), parseInt(n[3], 16)]
    : null;
}
function oa(t) {
  const e = sa(t);
  return e ? new mi(e, "rgb") : null;
}
function aa(t) {
  const e = t.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (e)
    return [
      parseInt(e[1] + e[1], 16),
      parseInt(e[2] + e[2], 16),
      parseInt(e[3] + e[3], 16),
      gs(parseInt(e[4] + e[4], 16), 0, 255, 0, 1),
    ];
  const n = t.match(
    /^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  return n
    ? [
        parseInt(n[1], 16),
        parseInt(n[2], 16),
        parseInt(n[3], 16),
        gs(parseInt(n[4], 16), 0, 255, 0, 1),
      ]
    : null;
}
function la(t) {
  const e = aa(t);
  return e ? new mi(e, "rgb") : null;
}
function ca(t) {
  const e = t.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!e) return null;
  const n = [parseFloat(e[1]), parseFloat(e[2]), parseFloat(e[3])];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function pa(t) {
  return (e) => {
    const n = ca(e);
    return n ? Go(n, "rgb", t) : null;
  };
}
function ha(t) {
  const e = t.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!e) return null;
  const n = [
    parseFloat(e[1]),
    parseFloat(e[2]),
    parseFloat(e[3]),
    parseFloat(e[4]),
  ];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function ua(t) {
  return (e) => {
    const n = ha(e);
    return n ? Go(n, "rgb", t) : null;
  };
}
function da(t, e = "int") {
  const n = (function (t) {
    return yi.reduce(
      (e, { parser: n, result: i }) => e || (n(t) ? i : null),
      null,
    );
  })(t);
  return n
    ? "hex" === n.notation && "float" !== e
      ? Object.assign(Object.assign({}, n), { type: "int" })
      : "func" === n.notation
        ? Object.assign(Object.assign({}, n), { type: e })
        : null
    : null;
}
function va(t) {
  const e = [oa, la, Qo, ta, na, ra];
  ("int" === t && e.push(pa("int"), ua("int")),
    "float" === t && e.push(pa("float"), ua("float")));
  const n = (function (t) {
    return (e) => t.reduce((t, n) => (null !== t ? t : n(e)), null);
  })(e);
  return (e) => {
    const i = n(e);
    return i ? Yo(i, t) : null;
  };
}
function ma(t) {
  const e = va("int");
  if ("string" != typeof t) return mi.black();
  const n = e(t);
  return null != n ? n : mi.black();
}
function fa(t) {
  const e = ws(Math.floor(t), 0, 255).toString(16);
  return 1 === e.length ? `0${e}` : e;
}
function ga(t, e = "#") {
  return `${e}${Io(t.getComponents("rgb")).map(fa).join("")}`;
}
function ba(t, e = "#") {
  const n = t.getComponents("rgb");
  return `${e}${[n[0], n[1], n[2], 255 * n[3]].map(fa).join("")}`;
}
function wa(t) {
  const e = fs(0);
  return `rgb(${Io(Yo(t, "int").getComponents("rgb"))
    .map((t) => e(t))
    .join(", ")})`;
}
function _a(t) {
  const e = fs(2),
    n = fs(0);
  return `rgba(${Yo(t, "int")
    .getComponents("rgb")
    .map((t, i) => (3 === i ? e : n)(t))
    .join(", ")})`;
}
function ya(t) {
  const e = [fs(0), vo, vo];
  return `hsl(${Io(Yo(t, "int").getComponents("hsl"))
    .map((t, n) => e[n](t))
    .join(", ")})`;
}
function xa(t) {
  const e = [fs(0), vo, vo, fs(2)];
  return `hsla(${Yo(t, "int")
    .getComponents("hsl")
    .map((t, n) => e[n](t))
    .join(", ")})`;
}
function Ca(t, e) {
  const n = fs("float" === e ? 2 : 0),
    i = ["r", "g", "b"];
  return `{${Io(Yo(t, e).getComponents("rgb"))
    .map((t, e) => `${i[e]}: ${n(t)}`)
    .join(", ")}}`;
}
function Pa(t) {
  return (e) => Ca(e, t);
}
function Ea(t, e) {
  const n = fs(2),
    i = fs("float" === e ? 2 : 0),
    r = ["r", "g", "b", "a"];
  return `{${Yo(t, e)
    .getComponents("rgb")
    .map((t, e) => `${r[e]}: ${(3 === e ? n : i)(t)}`)
    .join(", ")}}`;
}
function ka(t) {
  return (e) => Ea(e, t);
}
function Sa(t) {
  return xi.reduce((e, n) => {
    return (
      e ||
      ((i = n.format),
      (r = t),
      i.alpha === r.alpha &&
      i.mode === r.mode &&
      i.notation === r.notation &&
      i.type === r.type
        ? n.stringifier
        : null)
    );
    var i, r;
  }, null);
}
function Va(t, e, n) {
  const i = Bo(t, e)[n];
  return new _e({ min: 0, max: i });
}
function Ma(t, e) {
  const n = {
    colorMode: e.colorMode,
    colorType: e.colorType,
    parser: ds,
    viewProps: e.viewProps,
  };
  return [0, 1, 2].map((i) => {
    const r = (function (t, e, n) {
      return new ti(t, {
        arrayPosition: 0 === n ? "fst" : 2 === n ? "lst" : "mid",
        parser: e.parser,
        props: we.fromObject({
          formatter: ((i = e.colorType), fs("float" === i ? 2 : 0)),
          keyScale: qo(!1),
          pointerScale: "float" === e.colorType ? 0.01 : 1,
        }),
        value: Jr(0, { constraint: Va(e.colorMode, e.colorType, n) }),
        viewProps: e.viewProps,
      });
      var i;
    })(t, n, i);
    return (
      go({
        primary: e.value,
        secondary: r.value,
        forward: (t) => Yo(t, e.colorType).getComponents(e.colorMode)[i],
        backward(t, n) {
          const r = e.colorMode,
            s = Yo(t, e.colorType).getComponents(r);
          return ((s[i] = n), Yo(Go(zo(Io(s), s[3]), r, e.colorType), "int"));
        },
      }),
      r
    );
  });
}
function La(t) {
  return Io(t.getComponents("rgb")).reduce(
    (t, e) => (t << 8) | (255 & Math.floor(e)),
    0,
  );
}
function Da(t) {
  return (
    t
      .getComponents("rgb")
      .reduce(
        (t, e, n) => (t << 8) | (255 & Math.floor(3 === n ? 255 * e : e)),
        0,
      ) >>> 0
  );
}
function Oa(t) {
  return "number" != typeof t
    ? mi.black()
    : new mi([((e = t) >> 16) & 255, (e >> 8) & 255, 255 & e], "rgb");
  var e;
}
function Ta(t) {
  return "number" != typeof t
    ? mi.black()
    : new mi(
        [
          ((e = t) >> 24) & 255,
          (e >> 16) & 255,
          (e >> 8) & 255,
          gs(255 & e, 0, 255, 0, 1),
        ],
        "rgb",
      );
  var e;
}
function Aa(t, e) {
  return "object" == typeof t && !qr(t) && e in t && "number" == typeof t[e];
}
function ja(t) {
  return Aa(t, "r") && Aa(t, "g") && Aa(t, "b");
}
function Ia(t) {
  return ja(t) && Aa(t, "a");
}
function za(t) {
  return ja(t);
}
function Ba(t, e) {
  if (t.mode !== e.mode) return !1;
  if (t.type !== e.type) return !1;
  const n = t.getComponents(),
    i = e.getComponents();
  for (let r = 0; r < n.length; r++) if (n[r] !== i[r]) return !1;
  return !0;
}
function Ua(t) {
  return "a" in t ? [t.r, t.g, t.b, t.a] : [t.r, t.g, t.b];
}
function Ra(t, e) {
  return (n, i) => {
    t
      ? (function (t, e, n) {
          const i = Yo(e, n).toRgbaObject();
          (t.writeProperty("r", i.r),
            t.writeProperty("g", i.g),
            t.writeProperty("b", i.b),
            t.writeProperty("a", i.a));
        })(n, i, e)
      : (function (t, e, n) {
          const i = Yo(e, n).toRgbaObject();
          (t.writeProperty("r", i.r),
            t.writeProperty("g", i.g),
            t.writeProperty("b", i.b));
        })(n, i, e);
  };
}
function Na(t) {
  var e;
  return !!(null === (e = null == t ? void 0 : t.color) || void 0 === e
    ? void 0
    : e.alpha);
}
function Fa(t) {
  return (e) =>
    Yo(
      (function (t, e) {
        if (!za(t)) return Yo(mi.black(), e);
        if ("int" === e) {
          const e = Ua(t);
          return new mi(e, "rgb");
        }
        if ("float" === e) {
          const e = Ua(t);
          return new bi(e, "rgb");
        }
        return Yo(mi.black(), "int");
      })(e, t),
      "int",
    );
}
function Ka(t, e) {
  return (n) => (t ? Ea(n, e) : Ca(n, e));
}
function $a(t, e, n) {
  return [bo(e[0], _o(t)), bo(e[1], wo(t)) * (n ? 1 : -1)];
}
function qa(t) {
  return Wi.isObject(t) ? new Wi(t.x, t.y) : new Wi();
}
function Ha(t, e) {
  (t.writeProperty("x", e.x), t.writeProperty("y", e.y));
}
function Ga(t, e) {
  var n, i;
  if (!qr(t.min) || !qr(t.max))
    return Math.max(
      Math.abs(null !== (n = t.min) && void 0 !== n ? n : 0),
      Math.abs(null !== (i = t.max) && void 0 !== i ? i : 0),
    );
  const r = xs(t);
  return Math.max(10 * Math.abs(r), 10 * Math.abs(e));
}
function Ya(t, e) {
  var n, i;
  const r = Ga(Wr(t, null !== (n = t.x) && void 0 !== n ? n : {}), e.x),
    s = Ga(Wr(t, null !== (i = t.y) && void 0 !== i ? i : {}), e.y);
  return Math.max(r, s);
}
function Wa(t) {
  if (!("y" in t)) return !1;
  const e = t.y;
  return !!e && "inverted" in e && !!e.inverted;
}
function Xa(t) {
  return rr.isObject(t) ? new rr(t.x, t.y, t.z) : new rr();
}
function Ja(t, e) {
  (t.writeProperty("x", e.x),
    t.writeProperty("y", e.y),
    t.writeProperty("z", e.z));
}
function Qa(t) {
  return ar.isObject(t) ? new ar(t.x, t.y, t.z, t.w) : new ar();
}
function Za(t, e) {
  (t.writeProperty("x", e.x),
    t.writeProperty("y", e.y),
    t.writeProperty("z", e.z),
    t.writeProperty("w", e.w));
}
function tl(t) {
  return qr(t.format) ? fs(2) : t.format;
}
function el(t) {
  return "graph" === t.view;
}
function nl(t, e) {
  return 0 === e
    ? new zn()
    : new Bn(t, null != e ? e : hr.monitor.defaultInterval);
}
var il,
  rl,
  sl,
  ol,
  al,
  ll,
  cl,
  pl,
  hl,
  ul,
  dl,
  vl,
  ml,
  fl,
  gl,
  bl,
  wl,
  _l,
  yl,
  xl,
  Cl,
  Pl,
  El,
  kl,
  Sl,
  Vl,
  Ml,
  Ll,
  Dl,
  Ol,
  Tl,
  Al,
  jl,
  Il,
  zl,
  Bl,
  Ul,
  Rl,
  Nl,
  Fl,
  Kl,
  $l,
  ql,
  Hl,
  Gl,
  Yl,
  Wl,
  Xl,
  Jl,
  Ql,
  Zl,
  tc,
  ec,
  nc,
  ic,
  rc,
  sc,
  oc,
  ac,
  lc,
  cc,
  pc,
  hc,
  uc,
  dc,
  vc,
  mc,
  fc,
  gc,
  bc,
  wc,
  _c,
  yc,
  xc,
  Cc,
  Pc,
  Ec,
  kc,
  Sc,
  Vc,
  Mc,
  Lc,
  Dc,
  Oc,
  Tc,
  Ac,
  jc,
  Ic,
  zc,
  Bc,
  Uc,
  Rc,
  Nc,
  Fc,
  Kc,
  $c,
  qc,
  Hc,
  Gc,
  Yc,
  Wc,
  Xc,
  Jc,
  Qc,
  Zc,
  tp,
  ep,
  np,
  ip,
  rp,
  sp,
  op,
  ap,
  lp,
  cp,
  pp,
  hp,
  up,
  dp,
  vp,
  mp,
  fp,
  gp,
  bp,
  wp,
  _p,
  yp,
  xp,
  Cp,
  Pp,
  Ep,
  kp,
  Sp,
  Vp,
  Mp,
  Lp,
  Dp,
  Op,
  Tp,
  Ap,
  jp,
  Ip,
  zp,
  Bp,
  Up,
  Rp,
  Np,
  Fp,
  Kp,
  $p,
  qp,
  Hp,
  Gp,
  Yp,
  Wp,
  Xp,
  Jp,
  Qp,
  Zp,
  th,
  eh,
  nh,
  ih,
  rh,
  sh,
  oh,
  ah,
  lh,
  ch,
  ph,
  hh,
  uh,
  dh,
  vh,
  mh,
  fh,
  gh,
  bh,
  wh,
  _h,
  yh,
  xh,
  Ch,
  Ph,
  Eh,
  kh,
  Sh,
  Vh,
  Mh,
  Lh,
  Dh,
  Oh,
  Th,
  Ah,
  jh,
  Ih,
  zh,
  Bh,
  Uh,
  Rh,
  Nh,
  Fh,
  Kh,
  $h,
  qh,
  Hh,
  Gh,
  Yh,
  Wh = o(() => {
    ((ue = {
      alreadydisposed: () => "View has been already disposed",
      invalidparams: (t) => `Invalid parameters for '${t.name}'`,
      nomatchingcontroller: (t) => `No matching controller for '${t.key}'`,
      nomatchingview: (t) =>
        `No matching view for '${JSON.stringify(t.params)}'`,
      notbindable: () => "Value is not bindable",
      notcompatible: (t) => `Not compatible with  plugin '${t.id}'`,
      propertynotfound: (t) => `Property '${t.name}' not found`,
      shouldneverhappen: () => "This error should never happen",
    }),
      (de = class t {
        static alreadyDisposed() {
          return new t({ type: "alreadydisposed" });
        }
        static notBindable() {
          return new t({ type: "notbindable" });
        }
        static notCompatible(e, n) {
          return new t({ type: "notcompatible", context: { id: `${e}.${n}` } });
        }
        static propertyNotFound(e) {
          return new t({ type: "propertynotfound", context: { name: e } });
        }
        static shouldNeverHappen() {
          return new t({ type: "shouldneverhappen" });
        }
        constructor(t) {
          var e;
          ((this.message =
            null !== (e = ue[t.type](t.context)) && void 0 !== e
              ? e
              : "Unexpected error"),
            (this.name = this.constructor.name),
            (this.stack = new Error(this.message).stack),
            (this.type = t.type));
        }
        toString() {
          return this.message;
        }
      }),
      (ve = class t {
        constructor(t, e) {
          ((this.obj_ = t), (this.key = e));
        }
        static isBindable(t) {
          return null !== t && ("object" == typeof t || "function" == typeof t);
        }
        read() {
          return this.obj_[this.key];
        }
        write(t) {
          this.obj_[this.key] = t;
        }
        writeProperty(e, n) {
          const i = this.read();
          if (!t.isBindable(i)) throw de.notBindable();
          if (!(e in i)) throw de.propertyNotFound(e);
          i[e] = n;
        }
      }),
      (me = class {
        constructor() {
          this.observers_ = {};
        }
        on(t, e, n) {
          var i;
          let r = this.observers_[t];
          return (
            r || (r = this.observers_[t] = []),
            r.push({
              handler: e,
              key:
                null !== (i = null == n ? void 0 : n.key) && void 0 !== i
                  ? i
                  : e,
            }),
            this
          );
        }
        off(t, e) {
          const n = this.observers_[t];
          return (
            n && (this.observers_[t] = n.filter((t) => t.key !== e)),
            this
          );
        }
        emit(t, e) {
          const n = this.observers_[t];
          n &&
            n.forEach((t) => {
              t.handler(e);
            });
        }
      }),
      (fe = class {
        constructor(t, e) {
          var n;
          ((this.constraint_ = null == e ? void 0 : e.constraint),
            (this.equals_ =
              null !== (n = null == e ? void 0 : e.equals) && void 0 !== n
                ? n
                : (t, e) => t === e),
            (this.emitter = new me()),
            (this.rawValue_ = t));
        }
        get constraint() {
          return this.constraint_;
        }
        get rawValue() {
          return this.rawValue_;
        }
        set rawValue(t) {
          this.setRawValue(t, { forceEmit: !1, last: !0 });
        }
        setRawValue(t, e) {
          const n = null != e ? e : { forceEmit: !1, last: !0 },
            i = this.constraint_ ? this.constraint_.constrain(t) : t,
            r = this.rawValue_;
          (this.equals_(r, i) && !n.forceEmit) ||
            (this.emitter.emit("beforechange", { sender: this }),
            (this.rawValue_ = i),
            this.emitter.emit("change", {
              options: n,
              previousRawValue: r,
              rawValue: i,
              sender: this,
            }));
        }
      }),
      (ge = class {
        constructor(t) {
          ((this.emitter = new me()), (this.value_ = t));
        }
        get rawValue() {
          return this.value_;
        }
        set rawValue(t) {
          this.setRawValue(t, { forceEmit: !1, last: !0 });
        }
        setRawValue(t, e) {
          const n = null != e ? e : { forceEmit: !1, last: !0 },
            i = this.value_;
          (i !== t || n.forceEmit) &&
            (this.emitter.emit("beforechange", { sender: this }),
            (this.value_ = t),
            this.emitter.emit("change", {
              options: n,
              previousRawValue: i,
              rawValue: this.value_,
              sender: this,
            }));
        }
      }),
      (be = class {
        constructor(t) {
          ((this.emitter = new me()),
            (this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value_ = t),
            this.value_.emitter.on("beforechange", this.onValueBeforeChange_),
            this.value_.emitter.on("change", this.onValueChange_));
        }
        get rawValue() {
          return this.value_.rawValue;
        }
        onValueBeforeChange_(t) {
          this.emitter.emit(
            "beforechange",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
        onValueChange_(t) {
          this.emitter.emit(
            "change",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
      }),
      (we = class t {
        constructor(t) {
          ((this.emitter = new me()), (this.valMap_ = t));
          for (const e in this.valMap_)
            this.valMap_[e].emitter.on("change", () => {
              this.emitter.emit("change", { key: e, sender: this });
            });
        }
        static createCore(t) {
          return Object.keys(t).reduce(
            (e, n) => Object.assign(e, { [n]: Jr(t[n]) }),
            {},
          );
        }
        static fromObject(e) {
          const n = this.createCore(e);
          return new t(n);
        }
        get(t) {
          return this.valMap_[t].rawValue;
        }
        set(t, e) {
          this.valMap_[t].rawValue = e;
        }
        value(t) {
          return this.valMap_[t];
        }
      }),
      (_e = class {
        constructor(t) {
          this.values = we.fromObject({ max: t.max, min: t.min });
        }
        constrain(t) {
          const e = this.values.get("max"),
            n = this.values.get("min");
          return Math.min(Math.max(t, n), e);
        }
      }),
      (ye = class {
        constructor(t) {
          this.values = we.fromObject({ max: t.max, min: t.min });
        }
        constrain(t) {
          const e = this.values.get("max"),
            n = this.values.get("min");
          let i = t;
          return (
            qr(n) || (i = Math.max(i, n)),
            qr(e) || (i = Math.min(i, e)),
            i
          );
        }
      }),
      (xe = class {
        constructor(t, e = 0) {
          ((this.step = t), (this.origin = e));
        }
        constrain(t) {
          const e = this.origin % this.step;
          return e + Math.round((t - e) / this.step) * this.step;
        }
      }),
      (Ce = class {
        constructor(t) {
          this.text = t;
        }
        evaluate() {
          return Number(this.text);
        }
        toString() {
          return this.text;
        }
      }),
      (Pe = {
        "**": (t, e) => Math.pow(t, e),
        "*": (t, e) => t * e,
        "/": (t, e) => t / e,
        "%": (t, e) => t % e,
        "+": (t, e) => t + e,
        "-": (t, e) => t - e,
        "<<": (t, e) => t << e,
        ">>": (t, e) => t >> e,
        ">>>": (t, e) => t >>> e,
        "&": (t, e) => t & e,
        "^": (t, e) => t ^ e,
        "|": (t, e) => t | e,
      }),
      (Ee = class {
        constructor(t, e, n) {
          ((this.left = e), (this.operator = t), (this.right = n));
        }
        evaluate() {
          const t = Pe[this.operator];
          if (!t)
            throw new Error(`unexpected binary operator: '${this.operator}`);
          return t(this.left.evaluate(), this.right.evaluate());
        }
        toString() {
          return [
            "b(",
            this.left.toString(),
            this.operator,
            this.right.toString(),
            ")",
          ].join(" ");
        }
      }),
      (ke = { "+": (t) => t, "-": (t) => -t, "~": (t) => ~t }),
      (Se = class {
        constructor(t, e) {
          ((this.operator = t), (this.expression = e));
        }
        evaluate() {
          const t = ke[this.operator];
          if (!t)
            throw new Error(`unexpected unary operator: '${this.operator}`);
          return t(this.expression.evaluate());
        }
        toString() {
          return ["u(", this.operator, this.expression.toString(), ")"].join(
            " ",
          );
        }
      }),
      (Ve = Qr([is, rs, ss])),
      (Me = Qr([Qr([os, as, ls]), Ve])),
      (Le = [
        ["**"],
        ["*", "/", "%"],
        ["+", "-"],
        ["<<", ">>>", ">>"],
        ["&"],
        ["^"],
        ["|"],
      ].reduce(
        (t, e) =>
          (function (t, e) {
            return (n, i) => {
              const r = t(n, i);
              if (!r) return null;
              i = r.cursor;
              let s = r.evaluable;
              for (;;) {
                const r = hs(e, n, i);
                if (!r) break;
                i = r.cursor;
                const o = t(n, i);
                if (!o) return null;
                ((i = o.cursor), (s = new Ee(r.operator, s, o.evaluable)));
              }
              return s ? { cursor: i, evaluable: s } : null;
            };
          })(t, e),
        ps,
      )),
      (De = class {
        constructor(t) {
          this.controller = t;
        }
        get element() {
          return this.controller.view.element;
        }
        get disabled() {
          return this.controller.viewProps.get("disabled");
        }
        set disabled(t) {
          this.controller.viewProps.set("disabled", t);
        }
        get hidden() {
          return this.controller.viewProps.get("hidden");
        }
        set hidden(t) {
          this.controller.viewProps.set("hidden", t);
        }
        dispose() {
          this.controller.viewProps.set("disposed", !0);
        }
        importState(t) {
          return this.controller.importState(t);
        }
        exportState() {
          return this.controller.exportState();
        }
      }),
      (Oe = class {
        constructor(t) {
          this.target = t;
        }
      }),
      (Te = class extends Oe {
        constructor(t, e, n) {
          (super(t), (this.value = e), (this.last = null == n || n));
        }
      }),
      (Ae = class extends Oe {
        constructor(t, e) {
          (super(t), (this.expanded = e));
        }
      }),
      (je = class extends Oe {
        constructor(t, e) {
          (super(t), (this.index = e));
        }
      }),
      (Ie = class extends Oe {
        constructor(t, e) {
          (super(t), (this.native = e));
        }
      }),
      (ze = class extends De {
        constructor(t) {
          (super(t),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.emitter_ = new me()),
            this.controller.value.emitter.on("change", this.onValueChange_));
        }
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get key() {
          return this.controller.value.binding.target.key;
        }
        get tag() {
          return this.controller.tag;
        }
        set tag(t) {
          this.controller.tag = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
        refresh() {
          this.controller.value.fetch();
        }
        onValueChange_(t) {
          const e = this.controller.value;
          this.emitter_.emit(
            "change",
            new Te(this, e.binding.target.read(), t.options.last),
          );
        }
      }),
      (Be = class {
        constructor(t, e) {
          ((this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.binding = e),
            (this.value_ = t),
            this.value_.emitter.on("beforechange", this.onValueBeforeChange_),
            this.value_.emitter.on("change", this.onValueChange_),
            (this.emitter = new me()));
        }
        get rawValue() {
          return this.value_.rawValue;
        }
        set rawValue(t) {
          this.value_.rawValue = t;
        }
        setRawValue(t, e) {
          this.value_.setRawValue(t, e);
        }
        fetch() {
          this.value_.rawValue = this.binding.read();
        }
        push() {
          this.binding.write(this.value_.rawValue);
        }
        onValueBeforeChange_(t) {
          this.emitter.emit(
            "beforechange",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
        onValueChange_(t) {
          (this.push(),
            this.emitter.emit(
              "change",
              Object.assign(Object.assign({}, t), { sender: this }),
            ));
        }
      }),
      (Ue = { optional: Ls(!0), required: Ls(!1) }),
      (Re = "http://www.w3.org/2000/svg"),
      (Ne = {
        check: '<path d="M2 8l4 4l8 -8"/>',
        dropdown: '<path d="M5 7h6l-3 3 z"/>',
        p2dpad:
          '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>',
      }),
      (Fe = "tp"),
      (Ke = Hs("lbl")),
      ($e = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Ke()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Ke("l")),
            qs(e.props, "label", (e) => {
              qr(e)
                ? this.element.classList.add(Ke(void 0, "nol"))
                : (this.element.classList.remove(Ke(void 0, "nol")),
                  (function (t) {
                    for (; t.childNodes.length > 0;)
                      t.removeChild(t.childNodes[0]);
                  })(n),
                  n.appendChild(
                    (function (t, e) {
                      const n = t.createDocumentFragment();
                      return (
                        e
                          .split("\n")
                          .map((e) => t.createTextNode(e))
                          .forEach((e, i) => {
                            (i > 0 && n.appendChild(t.createElement("br")),
                              n.appendChild(e));
                          }),
                        n
                      );
                    })(t, e),
                  ));
            }),
            this.element.appendChild(n),
            (this.labelElement = n));
          const i = t.createElement("div");
          (i.classList.add(Ke("v")),
            this.element.appendChild(i),
            (this.valueElement = i));
        }
      }),
      (qe = class {
        constructor(t, e) {
          ((this.props = e.props),
            (this.valueController = e.valueController),
            (this.viewProps = e.valueController.viewProps),
            (this.view = new $e(t, {
              props: e.props,
              viewProps: this.viewProps,
            })),
            this.view.valueElement.appendChild(
              this.valueController.view.element,
            ));
        }
        importProps(t) {
          return Os(
            t,
            null,
            (t) => ({ label: t.optional.string }),
            (t) => (this.props.set("label", t.label), !0),
          );
        }
        exportProps() {
          return Ts(null, { label: this.props.get("label") });
        }
      }),
      (He = Hs("")),
      (Ge = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" }),
      (Ye = class {
        constructor(t) {
          ((this.parent_ = null),
            (this.blade = t.blade),
            (this.view = t.view),
            (this.viewProps = t.viewProps));
          const e = this.view.element;
          (this.blade.value("positions").emitter.on("change", () => {
            (["veryfirst", "first", "last", "verylast"].forEach((t) => {
              e.classList.remove(He(void 0, Ge[t]));
            }),
              this.blade.get("positions").forEach((t) => {
                e.classList.add(He(void 0, Ge[t]));
              }));
          }),
            this.viewProps.handleDispose(() => {
              Ns(e);
            }));
        }
        get parent() {
          return this.parent_;
        }
        set parent(t) {
          ((this.parent_ = t),
            this.viewProps.set(
              "parent",
              this.parent_ ? this.parent_.viewProps : null,
            ));
        }
        importState(t) {
          return Os(
            t,
            null,
            (t) => ({
              disabled: t.required.boolean,
              hidden: t.required.boolean,
            }),
            (t) => (this.viewProps.importState(t), !0),
          );
        }
        exportState() {
          return Ts(null, Object.assign({}, this.viewProps.exportState()));
        }
      }),
      (We = class extends Ye {
        constructor(t, e) {
          if (e.value !== e.valueController.value) throw de.shouldNeverHappen();
          const n = e.valueController.viewProps,
            i = new qe(t, {
              blade: e.blade,
              props: e.props,
              valueController: e.valueController,
            });
          (super(
            Object.assign(Object.assign({}, e), {
              view: new $e(t, { props: e.props, viewProps: n }),
              viewProps: n,
            }),
          ),
            (this.labelController = i),
            (this.value = e.value),
            (this.valueController = e.valueController),
            this.view.valueElement.appendChild(
              this.valueController.view.element,
            ));
        }
        importState(t) {
          return Os(
            t,
            (e) => {
              var n, i, r;
              return (
                super.importState(e) &&
                this.labelController.importProps(e) &&
                (null ===
                  (r =
                    null === (i = (n = this.valueController).importProps) ||
                    void 0 === i
                      ? void 0
                      : i.call(n, t)) ||
                  void 0 === r ||
                  r)
              );
            },
            (t) => ({ value: t.optional.raw }),
            (t) => (t.value && (this.value.rawValue = t.value), !0),
          );
        }
        exportState() {
          var t, e, n;
          return Ts(
            () => super.exportState(),
            Object.assign(
              Object.assign(
                { value: this.value.rawValue },
                this.labelController.exportProps(),
              ),
              null !==
                (n =
                  null === (e = (t = this.valueController).exportProps) ||
                  void 0 === e
                    ? void 0
                    : e.call(t)) && void 0 !== n
                ? n
                : {},
            ),
          );
        }
      }),
      (Xe = class extends We {
        constructor(t, e) {
          (super(t, e), (this.tag = e.tag));
        }
        importState(t) {
          return Os(
            t,
            (e) => super.importState(Gs(t)),
            (t) => ({ tag: t.optional.string }),
            (t) => ((this.tag = t.tag), !0),
          );
        }
        exportState() {
          return Ts(() => Gs(super.exportState()), {
            binding: {
              key: this.value.binding.target.key,
              value: this.value.binding.target.read(),
            },
            tag: this.tag,
          });
        }
      }),
      (Je = class extends Xe {
        importState(t) {
          return Os(
            t,
            (t) => super.importState(t),
            (t) => ({ binding: t.required.object({ value: t.required.raw }) }),
            (t) => (
              this.value.binding.inject(t.binding.value),
              this.value.fetch(),
              !0
            ),
          );
        }
      }),
      (Qe = class {
        constructor(t) {
          ((this.emitter = new me()),
            (this.onTick_ = this.onTick_.bind(this)),
            (this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.binding = t.binding),
            (this.value_ = Jr(
              (function (t) {
                const e = [];
                return (Ws(e, t), e);
              })(t.bufferSize),
            )),
            this.value_.emitter.on("beforechange", this.onValueBeforeChange_),
            this.value_.emitter.on("change", this.onValueChange_),
            (this.ticker = t.ticker),
            this.ticker.emitter.on("tick", this.onTick_),
            this.fetch());
        }
        get rawValue() {
          return this.value_.rawValue;
        }
        set rawValue(t) {
          this.value_.rawValue = t;
        }
        setRawValue(t, e) {
          this.value_.setRawValue(t, e);
        }
        fetch() {
          this.value_.rawValue = (function (t, e) {
            const n = [...Xs(t), e];
            return (
              n.length > t.length
                ? n.splice(0, n.length - t.length)
                : Ws(n, t.length),
              n
            );
          })(this.value_.rawValue, this.binding.read());
        }
        onTick_() {
          this.fetch();
        }
        onValueBeforeChange_(t) {
          this.emitter.emit(
            "beforechange",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
        onValueChange_(t) {
          this.emitter.emit(
            "change",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
      }),
      (Ze = class extends Xe {
        exportState() {
          return Ts(() => super.exportState(), { binding: { readonly: !0 } });
        }
      }),
      (tn = class extends De {
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get title() {
          var t;
          return null !==
            (t = this.controller.buttonController.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller.buttonController.props.set("title", t);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.controller.buttonController.emitter.on(t, (t) => {
              n(new Ie(this, t.nativeEvent));
            }),
            this
          );
        }
        off(t, e) {
          return (this.controller.buttonController.emitter.off(t, e), this);
        }
      }),
      (en = Hs("btn")),
      (nn = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(en()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("button");
          (n.classList.add(en("b")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.buttonElement = n));
          const i = t.createElement("div");
          (i.classList.add(en("t")),
            Zs(e.props.value("title"), i),
            this.buttonElement.appendChild(i));
        }
      }),
      (rn = class {
        constructor(t, e) {
          ((this.emitter = new me()),
            (this.onClick_ = this.onClick_.bind(this)),
            (this.props = e.props),
            (this.viewProps = e.viewProps),
            (this.view = new nn(t, {
              props: this.props,
              viewProps: this.viewProps,
            })),
            this.view.buttonElement.addEventListener("click", this.onClick_));
        }
        importProps(t) {
          return Os(
            t,
            null,
            (t) => ({ title: t.optional.string }),
            (t) => (this.props.set("title", t.title), !0),
          );
        }
        exportProps() {
          return Ts(null, { title: this.props.get("title") });
        }
        onClick_(t) {
          this.emitter.emit("click", { nativeEvent: t, sender: this });
        }
      }),
      (sn = class extends Ye {
        constructor(t, e) {
          const n = new rn(t, { props: e.buttonProps, viewProps: e.viewProps }),
            i = new qe(t, {
              blade: e.blade,
              props: e.labelProps,
              valueController: n,
            });
          (super({ blade: e.blade, view: i.view, viewProps: e.viewProps }),
            (this.buttonController = n),
            (this.labelController = i));
        }
        importState(t) {
          return Os(
            t,
            (t) =>
              super.importState(t) &&
              this.buttonController.importProps(t) &&
              this.labelController.importProps(t),
            () => ({}),
            () => !0,
          );
        }
        exportState() {
          return Ts(
            () => super.exportState(),
            Object.assign(
              Object.assign({}, this.buttonController.exportProps()),
              this.labelController.exportProps(),
            ),
          );
        }
      }),
      (an = new (on = class {
        constructor(t) {
          const [e, n] = t.split("-"),
            i = e.split(".");
          ((this.major = parseInt(i[0], 10)),
            (this.minor = parseInt(i[1], 10)),
            (this.patch = parseInt(i[2], 10)),
            (this.prerelease = null != n ? n : null));
        }
        toString() {
          const t = [this.major, this.minor, this.patch].join(".");
          return null !== this.prerelease ? [t, this.prerelease].join("-") : t;
        }
      })("2.0.5")),
      (ln = to({
        id: "button",
        type: "blade",
        accept(t) {
          const e = Ds(t, (t) => ({
            title: t.required.string,
            view: t.required.constant("button"),
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new sn(t.document, {
            blade: t.blade,
            buttonProps: we.fromObject({ title: t.params.title }),
            labelProps: we.fromObject({ label: t.params.label }),
            viewProps: t.viewProps,
          }),
        api: (t) => (t.controller instanceof sn ? new tn(t.controller) : null),
      })),
      (cn = class {
        constructor(t, e) {
          ((this.onRackValueChange_ = this.onRackValueChange_.bind(this)),
            (this.controller_ = t),
            (this.emitter_ = new me()),
            (this.pool_ = e),
            this.controller_.rack.emitter.on(
              "valuechange",
              this.onRackValueChange_,
            ));
        }
        get children() {
          return this.controller_.rack.children.map((t) =>
            this.pool_.createApi(t),
          );
        }
        addBinding(t, e, n) {
          const i = null != n ? n : {},
            r = this.controller_.element.ownerDocument,
            s = this.pool_.createBinding(
              r,
              (function (t, e) {
                if (!ve.isBindable(t)) throw de.notBindable();
                return new ve(t, e);
              })(t, e),
              i,
            ),
            o = this.pool_.createBindingApi(s);
          return this.add(o, i.index);
        }
        addFolder(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "folder" }),
            );
          })(this, t);
        }
        addButton(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "button" }),
            );
          })(this, t);
        }
        addTab(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "tab" }),
            );
          })(this, t);
        }
        add(t, e) {
          const n = t.controller;
          return (this.controller_.rack.add(n, e), t);
        }
        remove(t) {
          this.controller_.rack.remove(t.controller);
        }
        addBlade(t) {
          const e = this.controller_.element.ownerDocument,
            n = this.pool_.createBlade(e, t),
            i = this.pool_.createApi(n);
          return this.add(i, t.index);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
        refresh() {
          this.children.forEach((t) => {
            var e;
            Hr((e = t)) &&
              "refresh" in e &&
              "function" == typeof e.refresh &&
              t.refresh();
          });
        }
        onRackValueChange_(t) {
          const e = t.bladeController,
            n = this.pool_.createApi(e),
            i = js(e.value) ? e.value.binding : null;
          this.emitter_.emit(
            "change",
            new Te(n, i ? i.target.read() : e.value.rawValue, t.options.last),
          );
        }
      }),
      (pn = class extends De {
        constructor(t, e) {
          (super(t), (this.rackApi_ = new cn(t.rackController, e)));
        }
        refresh() {
          this.rackApi_.refresh();
        }
      }),
      (hn = class extends Ye {
        constructor(t) {
          (super({
            blade: t.blade,
            view: t.view,
            viewProps: t.rackController.viewProps,
          }),
            (this.rackController = t.rackController));
        }
        importState(t) {
          return Os(
            t,
            (t) => super.importState(t),
            (t) => ({ children: t.required.array(t.required.raw) }),
            (t) =>
              this.rackController.rack.children.every((e, n) =>
                e.importState(t.children[n]),
              ),
          );
        }
        exportState() {
          return Ts(() => super.exportState(), {
            children: this.rackController.rack.children.map((t) =>
              t.exportState(),
            ),
          });
        }
      }),
      (un = class {
        constructor(t) {
          ((this.emitter = new me()),
            (this.items_ = []),
            (this.cache_ = new Set()),
            (this.onSubListAdd_ = this.onSubListAdd_.bind(this)),
            (this.onSubListRemove_ = this.onSubListRemove_.bind(this)),
            (this.extract_ = t));
        }
        get items() {
          return this.items_;
        }
        allItems() {
          return Array.from(this.cache_);
        }
        find(t) {
          for (const e of this.allItems()) if (t(e)) return e;
          return null;
        }
        includes(t) {
          return this.cache_.has(t);
        }
        add(t, e) {
          if (this.includes(t)) throw de.shouldNeverHappen();
          const n = void 0 !== e ? e : this.items_.length;
          (this.items_.splice(n, 0, t), this.cache_.add(t));
          const i = this.extract_(t);
          (i &&
            (i.emitter.on("add", this.onSubListAdd_),
            i.emitter.on("remove", this.onSubListRemove_),
            i.allItems().forEach((t) => {
              this.cache_.add(t);
            })),
            this.emitter.emit("add", {
              index: n,
              item: t,
              root: this,
              target: this,
            }));
        }
        remove(t) {
          const e = this.items_.indexOf(t);
          if (e < 0) return;
          (this.items_.splice(e, 1), this.cache_.delete(t));
          const n = this.extract_(t);
          (n &&
            (n.allItems().forEach((t) => {
              this.cache_.delete(t);
            }),
            n.emitter.off("add", this.onSubListAdd_),
            n.emitter.off("remove", this.onSubListRemove_)),
            this.emitter.emit("remove", {
              index: e,
              item: t,
              root: this,
              target: this,
            }));
        }
        onSubListAdd_(t) {
          (this.cache_.add(t.item),
            this.emitter.emit("add", {
              index: t.index,
              item: t.item,
              root: this,
              target: t.target,
            }));
        }
        onSubListRemove_(t) {
          (this.cache_.delete(t.item),
            this.emitter.emit("remove", {
              index: t.index,
              item: t.item,
              root: this,
              target: t.target,
            }));
        }
      }),
      (dn = class {
        constructor(t) {
          var e, n;
          ((this.emitter = new me()),
            (this.onBladePositionsChange_ =
              this.onBladePositionsChange_.bind(this)),
            (this.onSetAdd_ = this.onSetAdd_.bind(this)),
            (this.onSetRemove_ = this.onSetRemove_.bind(this)),
            (this.onChildDispose_ = this.onChildDispose_.bind(this)),
            (this.onChildPositionsChange_ =
              this.onChildPositionsChange_.bind(this)),
            (this.onChildValueChange_ = this.onChildValueChange_.bind(this)),
            (this.onChildViewPropsChange_ =
              this.onChildViewPropsChange_.bind(this)),
            (this.onRackLayout_ = this.onRackLayout_.bind(this)),
            (this.onRackValueChange_ = this.onRackValueChange_.bind(this)),
            (this.blade_ = null !== (e = t.blade) && void 0 !== e ? e : null),
            null === (n = this.blade_) ||
              void 0 === n ||
              n
                .value("positions")
                .emitter.on("change", this.onBladePositionsChange_),
            (this.viewProps = t.viewProps),
            (this.bcSet_ = new un(no)),
            this.bcSet_.emitter.on("add", this.onSetAdd_),
            this.bcSet_.emitter.on("remove", this.onSetRemove_));
        }
        get children() {
          return this.bcSet_.items;
        }
        add(t, e) {
          var n;
          (null === (n = t.parent) || void 0 === n || n.remove(t),
            (t.parent = this),
            this.bcSet_.add(t, e));
        }
        remove(t) {
          ((t.parent = null), this.bcSet_.remove(t));
        }
        find(t) {
          return this.bcSet_.allItems().filter(t);
        }
        onSetAdd_(t) {
          this.updatePositions_();
          const e = t.target === t.root;
          if (
            (this.emitter.emit("add", {
              bladeController: t.item,
              index: t.index,
              root: e,
              sender: this,
            }),
            !e)
          )
            return;
          const n = t.item;
          if (
            (n.viewProps.emitter.on("change", this.onChildViewPropsChange_),
            n.blade
              .value("positions")
              .emitter.on("change", this.onChildPositionsChange_),
            n.viewProps.handleDispose(this.onChildDispose_),
            As(n))
          )
            n.value.emitter.on("change", this.onChildValueChange_);
          else if (eo(n)) {
            const t = n.rackController.rack;
            if (t) {
              const e = t.emitter;
              (e.on("layout", this.onRackLayout_),
                e.on("valuechange", this.onRackValueChange_));
            }
          }
        }
        onSetRemove_(t) {
          this.updatePositions_();
          const e = t.target === t.root;
          if (
            (this.emitter.emit("remove", {
              bladeController: t.item,
              root: e,
              sender: this,
            }),
            !e)
          )
            return;
          const n = t.item;
          if (As(n)) n.value.emitter.off("change", this.onChildValueChange_);
          else if (eo(n)) {
            const t = n.rackController.rack;
            if (t) {
              const e = t.emitter;
              (e.off("layout", this.onRackLayout_),
                e.off("valuechange", this.onRackValueChange_));
            }
          }
        }
        updatePositions_() {
          const t = this.bcSet_.items.filter((t) => !t.viewProps.get("hidden")),
            e = t[0],
            n = t[t.length - 1];
          this.bcSet_.items.forEach((t) => {
            const i = [];
            (t === e &&
              (i.push("first"),
              (this.blade_ &&
                !this.blade_.get("positions").includes("veryfirst")) ||
                i.push("veryfirst")),
              t === n &&
                (i.push("last"),
                (this.blade_ &&
                  !this.blade_.get("positions").includes("verylast")) ||
                  i.push("verylast")),
              t.blade.set("positions", i));
          });
        }
        onChildPositionsChange_() {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onChildViewPropsChange_(t) {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onChildDispose_() {
          this.bcSet_.items
            .filter((t) => t.viewProps.get("disposed"))
            .forEach((t) => {
              this.bcSet_.remove(t);
            });
        }
        onChildValueChange_(t) {
          const e = (function (t, e) {
            for (let n = 0; n < t.length; n++) {
              const i = t[n];
              if (As(i) && i.value === e) return i;
            }
            return null;
          })(this.find(As), t.sender);
          if (!e) throw de.alreadyDisposed();
          this.emitter.emit("valuechange", {
            bladeController: e,
            options: t.options,
            sender: this,
          });
        }
        onRackLayout_(t) {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onRackValueChange_(t) {
          this.emitter.emit("valuechange", {
            bladeController: t.bladeController,
            options: t.options,
            sender: this,
          });
        }
        onBladePositionsChange_() {
          this.updatePositions_();
        }
      }),
      (vn = class {
        constructor(t) {
          ((this.onRackAdd_ = this.onRackAdd_.bind(this)),
            (this.onRackRemove_ = this.onRackRemove_.bind(this)),
            (this.element = t.element),
            (this.viewProps = t.viewProps));
          const e = new dn({
            blade: t.root ? void 0 : t.blade,
            viewProps: t.viewProps,
          });
          (e.emitter.on("add", this.onRackAdd_),
            e.emitter.on("remove", this.onRackRemove_),
            (this.rack = e),
            this.viewProps.handleDispose(() => {
              for (let t = this.rack.children.length - 1; t >= 0; t--)
                this.rack.children[t].viewProps.set("disposed", !0);
            }));
        }
        onRackAdd_(t) {
          t.root && Rs(this.element, t.bladeController.view.element, t.index);
        }
        onRackRemove_(t) {
          t.root && Ns(t.bladeController.view.element);
        }
      }),
      (mn = class t extends we {
        constructor(t) {
          super(t);
        }
        static create(e) {
          const n = {
              completed: !0,
              expanded: e,
              expandedHeight: null,
              shouldFixHeight: !1,
              temporaryExpanded: null,
            },
            i = we.createCore(n);
          return new t(i);
        }
        get styleExpanded() {
          var t;
          return null !== (t = this.get("temporaryExpanded")) && void 0 !== t
            ? t
            : this.get("expanded");
        }
        get styleHeight() {
          if (!this.styleExpanded) return "0";
          const t = this.get("expandedHeight");
          return this.get("shouldFixHeight") && !qr(t) ? `${t}px` : "auto";
        }
        bindExpandedClass(t, e) {
          const n = () => {
            this.styleExpanded ? t.classList.add(e) : t.classList.remove(e);
          };
          (qs(this, "expanded", n), qs(this, "temporaryExpanded", n));
        }
        cleanUpTransition() {
          (this.set("shouldFixHeight", !1),
            this.set("expandedHeight", null),
            this.set("completed", !0));
        }
      }),
      (fn = class extends pn {
        constructor(t, e) {
          (super(t, e),
            (this.emitter_ = new me()),
            this.controller.foldable
              .value("expanded")
              .emitter.on("change", (t) => {
                this.emitter_.emit("fold", new Ae(this, t.sender.rawValue));
              }),
            this.rackApi_.on("change", (t) => {
              this.emitter_.emit("change", t);
            }));
        }
        get expanded() {
          return this.controller.foldable.get("expanded");
        }
        set expanded(t) {
          this.controller.foldable.set("expanded", t);
        }
        get title() {
          return this.controller.props.get("title");
        }
        set title(t) {
          this.controller.props.set("title", t);
        }
        get children() {
          return this.rackApi_.children;
        }
        addBinding(t, e, n) {
          return this.rackApi_.addBinding(t, e, n);
        }
        addFolder(t) {
          return this.rackApi_.addFolder(t);
        }
        addButton(t) {
          return this.rackApi_.addButton(t);
        }
        addTab(t) {
          return this.rackApi_.addTab(t);
        }
        add(t, e) {
          return this.rackApi_.add(t, e);
        }
        remove(t) {
          this.rackApi_.remove(t);
        }
        addBlade(t) {
          return this.rackApi_.addBlade(t);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
      }),
      (gn = Hs("cnt")),
      (bn = class {
        constructor(t, e) {
          var n;
          ((this.className_ = Hs(
            null !== (n = e.viewName) && void 0 !== n ? n : "fld",
          )),
            (this.element = t.createElement("div")),
            this.element.classList.add(this.className_(), gn()),
            e.viewProps.bindClassModifiers(this.element),
            (this.foldable_ = e.foldable),
            this.foldable_.bindExpandedClass(
              this.element,
              this.className_(void 0, "expanded"),
            ),
            qs(
              this.foldable_,
              "completed",
              Qs(this.element, this.className_(void 0, "cpl")),
            ));
          const i = t.createElement("button");
          (i.classList.add(this.className_("b")),
            qs(e.props, "title", (t) => {
              qr(t)
                ? this.element.classList.add(this.className_(void 0, "not"))
                : this.element.classList.remove(this.className_(void 0, "not"));
            }),
            e.viewProps.bindDisabled(i),
            this.element.appendChild(i),
            (this.buttonElement = i));
          const r = t.createElement("div");
          (r.classList.add(this.className_("i")), this.element.appendChild(r));
          const s = t.createElement("div");
          (s.classList.add(this.className_("t")),
            Zs(e.props.value("title"), s),
            this.buttonElement.appendChild(s),
            (this.titleElement = s));
          const o = t.createElement("div");
          (o.classList.add(this.className_("m")),
            this.buttonElement.appendChild(o));
          const a = t.createElement("div");
          (a.classList.add(this.className_("c")),
            this.element.appendChild(a),
            (this.containerElement = a));
        }
      }),
      (wn = class extends hn {
        constructor(t, e) {
          var n;
          const i = mn.create(null === (n = e.expanded) || void 0 === n || n),
            r = new bn(t, {
              foldable: i,
              props: e.props,
              viewName: e.root ? "rot" : void 0,
              viewProps: e.viewProps,
            });
          (super(
            Object.assign(Object.assign({}, e), {
              rackController: new vn({
                blade: e.blade,
                element: r.containerElement,
                root: e.root,
                viewProps: e.viewProps,
              }),
              view: r,
            }),
          ),
            (this.onTitleClick_ = this.onTitleClick_.bind(this)),
            (this.props = e.props),
            (this.foldable = i),
            so(this.foldable, this.view.containerElement),
            this.rackController.rack.emitter.on("add", () => {
              this.foldable.cleanUpTransition();
            }),
            this.rackController.rack.emitter.on("remove", () => {
              this.foldable.cleanUpTransition();
            }),
            this.view.buttonElement.addEventListener(
              "click",
              this.onTitleClick_,
            ));
        }
        get document() {
          return this.view.element.ownerDocument;
        }
        importState(t) {
          return Os(
            t,
            (t) => super.importState(t),
            (t) => ({ expanded: t.required.boolean, title: t.optional.string }),
            (t) => (
              this.foldable.set("expanded", t.expanded),
              this.props.set("title", t.title),
              !0
            ),
          );
        }
        exportState() {
          return Ts(() => super.exportState(), {
            expanded: this.foldable.get("expanded"),
            title: this.props.get("title"),
          });
        }
        onTitleClick_() {
          this.foldable.set("expanded", !this.foldable.get("expanded"));
        }
      }),
      (_n = to({
        id: "folder",
        type: "blade",
        accept(t) {
          const e = Ds(t, (t) => ({
            title: t.required.string,
            view: t.required.constant("folder"),
            expanded: t.optional.boolean,
          }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new wn(t.document, {
            blade: t.blade,
            expanded: t.params.expanded,
            props: we.fromObject({ title: t.params.title }),
            viewProps: t.viewProps,
          }),
        api: (t) =>
          t.controller instanceof wn ? new fn(t.controller, t.pool) : null,
      })),
      (yn = Hs("")),
      (xn = class t extends we {
        constructor(t) {
          var e, n;
          (super(t),
            (this.onDisabledChange_ = this.onDisabledChange_.bind(this)),
            (this.onParentChange_ = this.onParentChange_.bind(this)),
            (this.onParentGlobalDisabledChange_ =
              this.onParentGlobalDisabledChange_.bind(this)),
            ([this.globalDisabled_, this.setGlobalDisabled_] =
              ((n = Jr(this.getGlobalDisabled_())),
              [
                new be(n),
                (t, e) => {
                  n.setRawValue(t, e);
                },
              ])),
            this.value("disabled").emitter.on("change", this.onDisabledChange_),
            this.value("parent").emitter.on("change", this.onParentChange_),
            null === (e = this.get("parent")) ||
              void 0 === e ||
              e.globalDisabled.emitter.on(
                "change",
                this.onParentGlobalDisabledChange_,
              ));
        }
        static create(e) {
          var n, i, r;
          const s = null != e ? e : {};
          return new t(
            we.createCore({
              disabled: null !== (n = s.disabled) && void 0 !== n && n,
              disposed: !1,
              hidden: null !== (i = s.hidden) && void 0 !== i && i,
              parent: null !== (r = s.parent) && void 0 !== r ? r : null,
            }),
          );
        }
        get globalDisabled() {
          return this.globalDisabled_;
        }
        bindClassModifiers(t) {
          ($s(this.globalDisabled_, oo(t, "disabled")),
            qs(this, "hidden", oo(t, "hidden")));
        }
        bindDisabled(t) {
          $s(this.globalDisabled_, (e) => {
            t.disabled = e;
          });
        }
        bindTabIndex(t) {
          $s(this.globalDisabled_, (e) => {
            t.tabIndex = e ? -1 : 0;
          });
        }
        handleDispose(t) {
          this.value("disposed").emitter.on("change", (e) => {
            e && t();
          });
        }
        importState(t) {
          (this.set("disabled", t.disabled), this.set("hidden", t.hidden));
        }
        exportState() {
          return { disabled: this.get("disabled"), hidden: this.get("hidden") };
        }
        getGlobalDisabled_() {
          const t = this.get("parent");
          return (!!t && t.globalDisabled.rawValue) || this.get("disabled");
        }
        updateGlobalDisabled_() {
          this.setGlobalDisabled_(this.getGlobalDisabled_());
        }
        onDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentGlobalDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentChange_(t) {
          var e;
          const n = t.previousRawValue;
          (null == n ||
            n.globalDisabled.emitter.off(
              "change",
              this.onParentGlobalDisabledChange_,
            ),
            null === (e = this.get("parent")) ||
              void 0 === e ||
              e.globalDisabled.emitter.on(
                "change",
                this.onParentGlobalDisabledChange_,
              ),
            this.updateGlobalDisabled_());
        }
      }),
      (Cn = Hs("tbp")),
      (Pn = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Cn()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Cn("c")),
            this.element.appendChild(n),
            (this.containerElement = n));
        }
      }),
      (En = Hs("tbi")),
      (kn = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(En()),
            e.viewProps.bindClassModifiers(this.element),
            qs(e.props, "selected", (t) => {
              t
                ? this.element.classList.add(En(void 0, "sel"))
                : this.element.classList.remove(En(void 0, "sel"));
            }));
          const n = t.createElement("button");
          (n.classList.add(En("b")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.buttonElement = n));
          const i = t.createElement("div");
          (i.classList.add(En("t")),
            Zs(e.props.value("title"), i),
            this.buttonElement.appendChild(i),
            (this.titleElement = i));
        }
      }),
      (Sn = class {
        constructor(t, e) {
          ((this.emitter = new me()),
            (this.onClick_ = this.onClick_.bind(this)),
            (this.props = e.props),
            (this.viewProps = e.viewProps),
            (this.view = new kn(t, { props: e.props, viewProps: e.viewProps })),
            this.view.buttonElement.addEventListener("click", this.onClick_));
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }),
      (Vn = class extends hn {
        constructor(t, e) {
          const n = new Pn(t, { viewProps: e.viewProps });
          (super(
            Object.assign(Object.assign({}, e), {
              rackController: new vn({
                blade: e.blade,
                element: n.containerElement,
                viewProps: e.viewProps,
              }),
              view: n,
            }),
          ),
            (this.onItemClick_ = this.onItemClick_.bind(this)),
            (this.ic_ = new Sn(t, {
              props: e.itemProps,
              viewProps: xn.create(),
            })),
            this.ic_.emitter.on("click", this.onItemClick_),
            (this.props = e.props),
            qs(this.props, "selected", (t) => {
              (this.itemController.props.set("selected", t),
                this.viewProps.set("hidden", !t));
            }));
        }
        get itemController() {
          return this.ic_;
        }
        importState(t) {
          return Os(
            t,
            (t) => super.importState(t),
            (t) => ({ selected: t.required.boolean, title: t.required.string }),
            (t) => (
              this.ic_.props.set("selected", t.selected),
              this.ic_.props.set("title", t.title),
              !0
            ),
          );
        }
        exportState() {
          return Ts(() => super.exportState(), {
            selected: this.ic_.props.get("selected"),
            title: this.ic_.props.get("title"),
          });
        }
        onItemClick_() {
          this.props.set("selected", !0);
        }
      }),
      (Mn = class extends pn {
        constructor(t, e) {
          (super(t, e),
            (this.emitter_ = new me()),
            (this.onSelect_ = this.onSelect_.bind(this)),
            (this.pool_ = e),
            this.rackApi_.on("change", (t) => {
              this.emitter_.emit("change", t);
            }),
            this.controller.tab.selectedIndex.emitter.on(
              "change",
              this.onSelect_,
            ));
        }
        get pages() {
          return this.rackApi_.children;
        }
        addPage(t) {
          const e = this.controller.view.element.ownerDocument,
            n = new Vn(e, {
              blade: io(),
              itemProps: we.fromObject({ selected: !1, title: t.title }),
              props: we.fromObject({ selected: !1 }),
              viewProps: xn.create(),
            }),
            i = this.pool_.createApi(n);
          return this.rackApi_.add(i, t.index);
        }
        removePage(t) {
          this.rackApi_.remove(this.rackApi_.children[t]);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
        onSelect_(t) {
          this.emitter_.emit("select", new je(this, t.rawValue));
        }
      }),
      (Ln = class extends pn {
        get title() {
          var t;
          return null !==
            (t = this.controller.itemController.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller.itemController.props.set("title", t);
        }
        get selected() {
          return this.controller.props.get("selected");
        }
        set selected(t) {
          this.controller.props.set("selected", t);
        }
        get children() {
          return this.rackApi_.children;
        }
        addButton(t) {
          return this.rackApi_.addButton(t);
        }
        addFolder(t) {
          return this.rackApi_.addFolder(t);
        }
        addTab(t) {
          return this.rackApi_.addTab(t);
        }
        add(t, e) {
          this.rackApi_.add(t, e);
        }
        remove(t) {
          this.rackApi_.remove(t);
        }
        addBinding(t, e, n) {
          return this.rackApi_.addBinding(t, e, n);
        }
        addBlade(t) {
          return this.rackApi_.addBlade(t);
        }
      }),
      (Dn = class {
        constructor() {
          ((this.onItemSelectedChange_ = this.onItemSelectedChange_.bind(this)),
            (this.empty = Jr(!0)),
            (this.selectedIndex = Jr(-1)),
            (this.items_ = []));
        }
        add(t, e) {
          const n = null != e ? e : this.items_.length;
          (this.items_.splice(n, 0, t),
            t.emitter.on("change", this.onItemSelectedChange_),
            this.keepSelection_());
        }
        remove(t) {
          const e = this.items_.indexOf(t);
          e < 0 ||
            (this.items_.splice(e, 1),
            t.emitter.off("change", this.onItemSelectedChange_),
            this.keepSelection_());
        }
        keepSelection_() {
          if (0 === this.items_.length)
            return (
              (this.selectedIndex.rawValue = -1),
              void (this.empty.rawValue = !0)
            );
          const t = this.items_.findIndex((t) => t.rawValue);
          (t < 0
            ? (this.items_.forEach((t, e) => {
                t.rawValue = 0 === e;
              }),
              (this.selectedIndex.rawValue = 0))
            : (this.items_.forEach((e, n) => {
                e.rawValue = n === t;
              }),
              (this.selectedIndex.rawValue = t)),
            (this.empty.rawValue = !1));
        }
        onItemSelectedChange_(t) {
          if (t.rawValue) {
            const e = this.items_.findIndex((e) => e === t.sender);
            (this.items_.forEach((t, n) => {
              t.rawValue = n === e;
            }),
              (this.selectedIndex.rawValue = e));
          } else this.keepSelection_();
        }
      }),
      (On = Hs("tab")),
      (Tn = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(On(), gn()),
            e.viewProps.bindClassModifiers(this.element),
            $s(e.empty, Qs(this.element, On(void 0, "nop"))));
          const n = t.createElement("div");
          (n.classList.add(On("t")),
            this.element.appendChild(n),
            (this.itemsElement = n));
          const i = t.createElement("div");
          (i.classList.add(On("i")), this.element.appendChild(i));
          const r = t.createElement("div");
          (r.classList.add(On("c")),
            this.element.appendChild(r),
            (this.contentsElement = r));
        }
      }),
      (An = class extends hn {
        constructor(t, e) {
          const n = new Dn(),
            i = new Tn(t, { empty: n.empty, viewProps: e.viewProps });
          (super({
            blade: e.blade,
            rackController: new vn({
              blade: e.blade,
              element: i.contentsElement,
              viewProps: e.viewProps,
            }),
            view: i,
          }),
            (this.onRackAdd_ = this.onRackAdd_.bind(this)),
            (this.onRackRemove_ = this.onRackRemove_.bind(this)));
          const r = this.rackController.rack;
          (r.emitter.on("add", this.onRackAdd_),
            r.emitter.on("remove", this.onRackRemove_),
            (this.tab = n));
        }
        add(t, e) {
          this.rackController.rack.add(t, e);
        }
        remove(t) {
          this.rackController.rack.remove(this.rackController.rack.children[t]);
        }
        onRackAdd_(t) {
          if (!t.root) return;
          const e = t.bladeController;
          (Rs(this.view.itemsElement, e.itemController.view.element, t.index),
            e.itemController.viewProps.set("parent", this.viewProps),
            this.tab.add(e.props.value("selected")));
        }
        onRackRemove_(t) {
          if (!t.root) return;
          const e = t.bladeController;
          (Ns(e.itemController.view.element),
            e.itemController.viewProps.set("parent", null),
            this.tab.remove(e.props.value("selected")));
        }
      }),
      (jn = to({
        id: "tab",
        type: "blade",
        accept(t) {
          const e = Ds(t, (t) => ({
            pages: t.required.array(
              t.required.object({ title: t.required.string }),
            ),
            view: t.required.constant("tab"),
          }));
          return e && 0 !== e.pages.length ? { params: e } : null;
        },
        controller(t) {
          const e = new An(t.document, {
            blade: t.blade,
            viewProps: t.viewProps,
          });
          return (
            t.params.pages.forEach((n) => {
              const i = new Vn(t.document, {
                blade: io(),
                itemProps: we.fromObject({ selected: !1, title: n.title }),
                props: we.fromObject({ selected: !1 }),
                viewProps: xn.create(),
              });
              e.add(i);
            }),
            e
          );
        },
        api: (t) =>
          t.controller instanceof An
            ? new Mn(t.controller, t.pool)
            : t.controller instanceof Vn
              ? new Ln(t.controller, t.pool)
              : null,
      })),
      (In = class extends ze {
        get options() {
          return this.controller.valueController.props.get("options");
        }
        set options(t) {
          this.controller.valueController.props.set("options", t);
        }
      }),
      (zn = class {
        constructor() {
          ((this.disabled = !1), (this.emitter = new me()));
        }
        dispose() {}
        tick() {
          this.disabled || this.emitter.emit("tick", { sender: this });
        }
      }),
      (Bn = class {
        constructor(t, e) {
          ((this.disabled_ = !1),
            (this.timerId_ = null),
            (this.onTick_ = this.onTick_.bind(this)),
            (this.doc_ = t),
            (this.emitter = new me()),
            (this.interval_ = e),
            this.setTimer_());
        }
        get disabled() {
          return this.disabled_;
        }
        set disabled(t) {
          ((this.disabled_ = t),
            this.disabled_ ? this.clearTimer_() : this.setTimer_());
        }
        dispose() {
          this.clearTimer_();
        }
        clearTimer_() {
          if (null === this.timerId_) return;
          const t = this.doc_.defaultView;
          (t && t.clearInterval(this.timerId_), (this.timerId_ = null));
        }
        setTimer_() {
          if ((this.clearTimer_(), this.interval_ <= 0)) return;
          const t = this.doc_.defaultView;
          t && (this.timerId_ = t.setInterval(this.onTick_, this.interval_));
        }
        onTick_() {
          this.disabled_ || this.emitter.emit("tick", { sender: this });
        }
      }),
      (Un = class {
        constructor(t) {
          this.constraints = t;
        }
        constrain(t) {
          return this.constraints.reduce((t, e) => e.constrain(t), t);
        }
      }),
      (Rn = class {
        constructor(t) {
          this.values = we.fromObject({ options: t });
        }
        constrain(t) {
          const e = this.values.get("options");
          return 0 === e.length || e.filter((e) => e.value === t).length > 0
            ? t
            : e[0].value;
        }
      }),
      (Nn = Hs("lst")),
      (Fn = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.props_ = e.props),
            (this.element = t.createElement("div")),
            this.element.classList.add(Nn()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("select");
          (n.classList.add(Nn("s")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.selectElement = n));
          const i = t.createElement("div");
          (i.classList.add(Nn("m")),
            i.appendChild(Us(t, "dropdown")),
            this.element.appendChild(i),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value_ = e.value),
            qs(this.props_, "options", (e) => {
              (Fs(this.selectElement),
                e.forEach((e) => {
                  const n = t.createElement("option");
                  ((n.textContent = e.text), this.selectElement.appendChild(n));
                }),
                this.update_());
            }));
        }
        update_() {
          const t = this.props_.get("options").map((t) => t.value);
          this.selectElement.selectedIndex = t.indexOf(this.value_.rawValue);
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Kn = class {
        constructor(t, e) {
          ((this.onSelectChange_ = this.onSelectChange_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Fn(t, {
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.selectElement.addEventListener(
              "change",
              this.onSelectChange_,
            ));
        }
        onSelectChange_(t) {
          const e = t.currentTarget;
          this.value.rawValue =
            this.props.get("options")[e.selectedIndex].value;
        }
        importProps(t) {
          return Os(
            t,
            null,
            (t) => ({ options: t.required.custom(lo) }),
            (t) => (this.props.set("options", co(t.options)), !0),
          );
        }
        exportProps() {
          return Ts(null, { options: this.props.get("options") });
        }
      }),
      ($n = Hs("pop")),
      (qn = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add($n()),
            e.viewProps.bindClassModifiers(this.element),
            $s(e.shows, Qs(this.element, $n(void 0, "v"))));
        }
      }),
      (Hn = class {
        constructor(t, e) {
          ((this.shows = Jr(!1)),
            (this.viewProps = e.viewProps),
            (this.view = new qn(t, {
              shows: this.shows,
              viewProps: this.viewProps,
            })));
        }
      }),
      (Gn = Hs("txt")),
      (Yn = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(Gn()),
            e.viewProps.bindClassModifiers(this.element),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_));
          const n = t.createElement("input");
          (n.classList.add(Gn("i")),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            e.value.emitter.on("change", this.onChange_),
            (this.value_ = e.value),
            this.refresh());
        }
        refresh() {
          const t = this.props_.get("formatter");
          this.inputElement.value = t(this.value_.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }),
      (Wn = class {
        constructor(t, e) {
          ((this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.parser_ = e.parser),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Yn(t, {
              props: e.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ));
        }
        onInputChange_(t) {
          const e = t.currentTarget.value,
            n = this.parser_(e);
          (qr(n) || (this.value.rawValue = n), this.view.refresh());
        }
      }),
      (Xn = fs(0)),
      (Jn = class {
        constructor(t) {
          ((this.lastTouch_ = null),
            (this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this)),
            (this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this)),
            (this.onMouseDown_ = this.onMouseDown_.bind(this)),
            (this.onTouchEnd_ = this.onTouchEnd_.bind(this)),
            (this.onTouchMove_ = this.onTouchMove_.bind(this)),
            (this.onTouchStart_ = this.onTouchStart_.bind(this)),
            (this.elem_ = t),
            (this.emitter = new me()),
            t.addEventListener("touchstart", this.onTouchStart_, {
              passive: !1,
            }),
            t.addEventListener("touchmove", this.onTouchMove_, { passive: !0 }),
            t.addEventListener("touchend", this.onTouchEnd_),
            t.addEventListener("mousedown", this.onMouseDown_));
        }
        computePosition_(t) {
          const e = this.elem_.getBoundingClientRect();
          return {
            bounds: { width: e.width, height: e.height },
            point: t ? { x: t.x, y: t.y } : null,
          };
        }
        onMouseDown_(t) {
          var e;
          (t.preventDefault(),
            null === (e = t.currentTarget) || void 0 === e || e.focus());
          const n = this.elem_.ownerDocument;
          (n.addEventListener("mousemove", this.onDocumentMouseMove_),
            n.addEventListener("mouseup", this.onDocumentMouseUp_),
            this.emitter.emit("down", {
              altKey: t.altKey,
              data: this.computePosition_(xo(t, this.elem_)),
              sender: this,
              shiftKey: t.shiftKey,
            }));
        }
        onDocumentMouseMove_(t) {
          this.emitter.emit("move", {
            altKey: t.altKey,
            data: this.computePosition_(xo(t, this.elem_)),
            sender: this,
            shiftKey: t.shiftKey,
          });
        }
        onDocumentMouseUp_(t) {
          const e = this.elem_.ownerDocument;
          (e.removeEventListener("mousemove", this.onDocumentMouseMove_),
            e.removeEventListener("mouseup", this.onDocumentMouseUp_),
            this.emitter.emit("up", {
              altKey: t.altKey,
              data: this.computePosition_(xo(t, this.elem_)),
              sender: this,
              shiftKey: t.shiftKey,
            }));
        }
        onTouchStart_(t) {
          t.preventDefault();
          const e = t.targetTouches.item(0),
            n = this.elem_.getBoundingClientRect();
          (this.emitter.emit("down", {
            altKey: t.altKey,
            data: this.computePosition_(
              e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          }),
            (this.lastTouch_ = e));
        }
        onTouchMove_(t) {
          const e = t.targetTouches.item(0),
            n = this.elem_.getBoundingClientRect();
          (this.emitter.emit("move", {
            altKey: t.altKey,
            data: this.computePosition_(
              e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          }),
            (this.lastTouch_ = e));
        }
        onTouchEnd_(t) {
          var e;
          const n =
              null !== (e = t.targetTouches.item(0)) && void 0 !== e
                ? e
                : this.lastTouch_,
            i = this.elem_.getBoundingClientRect();
          this.emitter.emit("up", {
            altKey: t.altKey,
            data: this.computePosition_(
              n ? { x: n.clientX - i.left, y: n.clientY - i.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          });
        }
      }),
      (Qn = Hs("txt")),
      (Zn = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Qn(), Qn(void 0, "num")),
            e.arrayPosition &&
              this.element.classList.add(Qn(void 0, e.arrayPosition)),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("input");
          (n.classList.add(Qn("i")),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            (this.onDraggingChange_ = this.onDraggingChange_.bind(this)),
            (this.dragging_ = e.dragging),
            this.dragging_.emitter.on("change", this.onDraggingChange_),
            this.element.classList.add(Qn()),
            this.inputElement.classList.add(Qn("i")));
          const i = t.createElement("div");
          (i.classList.add(Qn("k")),
            this.element.appendChild(i),
            (this.knobElement = i));
          const r = t.createElementNS(Re, "svg");
          (r.classList.add(Qn("g")), this.knobElement.appendChild(r));
          const s = t.createElementNS(Re, "path");
          (s.classList.add(Qn("gb")),
            r.appendChild(s),
            (this.guideBodyElem_ = s));
          const o = t.createElementNS(Re, "path");
          (o.classList.add(Qn("gh")),
            r.appendChild(o),
            (this.guideHeadElem_ = o));
          const a = t.createElement("div");
          (a.classList.add(Hs("tt")()),
            this.knobElement.appendChild(a),
            (this.tooltipElem_ = a),
            e.value.emitter.on("change", this.onChange_),
            (this.value = e.value),
            this.refresh());
        }
        onDraggingChange_(t) {
          if (null === t.rawValue)
            return void this.element.classList.remove(Qn(void 0, "drg"));
          this.element.classList.add(Qn(void 0, "drg"));
          const e = t.rawValue / this.props_.get("pointerScale"),
            n = e + (e > 0 ? -1 : e < 0 ? 1 : 0),
            i = ws(-n, -4, 4);
          (this.guideHeadElem_.setAttributeNS(
            null,
            "d",
            [`M ${n + i},0 L${n},4 L${n + i},8`, `M ${e},-1 L${e},9`].join(" "),
          ),
            this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e},4`));
          const r = this.props_.get("formatter");
          ((this.tooltipElem_.textContent = r(this.value.rawValue)),
            (this.tooltipElem_.style.left = `${e}px`));
        }
        refresh() {
          const t = this.props_.get("formatter");
          this.inputElement.value = t(this.value.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }),
      (ti = class {
        constructor(t, e) {
          var n;
          ((this.originRawValue_ = 0),
            (this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.onInputKeyDown_ = this.onInputKeyDown_.bind(this)),
            (this.onInputKeyUp_ = this.onInputKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.parser_ = e.parser),
            (this.props = e.props),
            (this.sliderProps_ =
              null !== (n = e.sliderProps) && void 0 !== n ? n : null),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.dragging_ = Jr(null)),
            (this.view = new Zn(t, {
              arrayPosition: e.arrayPosition,
              dragging: this.dragging_,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ),
            this.view.inputElement.addEventListener(
              "keydown",
              this.onInputKeyDown_,
            ),
            this.view.inputElement.addEventListener(
              "keyup",
              this.onInputKeyUp_,
            ));
          const i = new Jn(this.view.knobElement);
          (i.emitter.on("down", this.onPointerDown_),
            i.emitter.on("move", this.onPointerMove_),
            i.emitter.on("up", this.onPointerUp_));
        }
        constrainValue_(t) {
          var e, n;
          const i =
              null === (e = this.sliderProps_) || void 0 === e
                ? void 0
                : e.get("min"),
            r =
              null === (n = this.sliderProps_) || void 0 === n
                ? void 0
                : n.get("max");
          let s = t;
          return (
            void 0 !== i && (s = Math.max(s, i)),
            void 0 !== r && (s = Math.min(s, r)),
            s
          );
        }
        onInputChange_(t) {
          const e = t.currentTarget.value,
            n = this.parser_(e);
          (qr(n) || (this.value.rawValue = this.constrainValue_(n)),
            this.view.refresh());
        }
        onInputKeyDown_(t) {
          const e = bo(this.props.get("keyScale"), wo(t));
          0 !== e &&
            this.value.setRawValue(
              this.constrainValue_(this.value.rawValue + e),
              { forceEmit: !1, last: !1 },
            );
        }
        onInputKeyUp_(t) {
          0 !== bo(this.props.get("keyScale"), wo(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
        onPointerDown_() {
          ((this.originRawValue_ = this.value.rawValue),
            (this.dragging_.rawValue = 0));
        }
        computeDraggingValue_(t) {
          if (!t.point) return null;
          const e = t.point.x - t.bounds.width / 2;
          return this.constrainValue_(
            this.originRawValue_ + e * this.props.get("pointerScale"),
          );
        }
        onPointerMove_(t) {
          const e = this.computeDraggingValue_(t.data);
          null !== e &&
            (this.value.setRawValue(e, { forceEmit: !1, last: !1 }),
            (this.dragging_.rawValue =
              this.value.rawValue - this.originRawValue_));
        }
        onPointerUp_(t) {
          const e = this.computeDraggingValue_(t.data);
          null !== e &&
            (this.value.setRawValue(e, { forceEmit: !0, last: !0 }),
            (this.dragging_.rawValue = null));
        }
      }),
      (ei = Hs("sld")),
      (ni = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(ei()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(ei("t")),
            e.viewProps.bindTabIndex(n),
            this.element.appendChild(n),
            (this.trackElement = n));
          const i = t.createElement("div");
          (i.classList.add(ei("k")),
            this.trackElement.appendChild(i),
            (this.knobElement = i),
            e.value.emitter.on("change", this.onChange_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = ws(
            gs(
              this.value.rawValue,
              this.props_.get("min"),
              this.props_.get("max"),
              0,
              100,
            ),
            0,
            100,
          );
          this.knobElement.style.width = `${t}%`;
        }
        onChange_() {
          this.update_();
        }
      }),
      (ii = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.props = e.props),
            (this.view = new ni(t, {
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Jn(this.view.trackElement)),
            this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_),
            this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.trackElement.addEventListener("keydown", this.onKeyDown_),
            this.view.trackElement.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          t.point &&
            this.value.setRawValue(
              gs(
                ws(t.point.x, 0, t.bounds.width),
                0,
                t.bounds.width,
                this.props.get("min"),
                this.props.get("max"),
              ),
              e,
            );
        }
        onPointerDownOrMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bo(this.props.get("keyScale"), _o(t));
          0 !== e &&
            this.value.setRawValue(this.value.rawValue + e, {
              forceEmit: !1,
              last: !1,
            });
        }
        onKeyUp_(t) {
          0 !== bo(this.props.get("keyScale"), _o(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (ri = Hs("sldtxt")),
      (si = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(ri()));
          const n = t.createElement("div");
          (n.classList.add(ri("s")),
            (this.sliderView_ = e.sliderView),
            n.appendChild(this.sliderView_.element),
            this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(ri("t")),
            (this.textView_ = e.textView),
            i.appendChild(this.textView_.element),
            this.element.appendChild(i));
        }
      }),
      (oi = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.sliderC_ = new ii(t, {
              props: e.sliderProps,
              value: e.value,
              viewProps: this.viewProps,
            })),
            (this.textC_ = new ti(t, {
              parser: e.parser,
              props: e.textProps,
              sliderProps: e.sliderProps,
              value: e.value,
              viewProps: e.viewProps,
            })),
            (this.view = new si(t, {
              sliderView: this.sliderC_.view,
              textView: this.textC_.view,
            })));
        }
        get sliderController() {
          return this.sliderC_;
        }
        get textController() {
          return this.textC_;
        }
        importProps(t) {
          return Os(
            t,
            null,
            (t) => ({ max: t.required.number, min: t.required.number }),
            (t) => {
              const e = this.sliderC_.props;
              return (e.set("max", t.max), e.set("min", t.min), !0);
            },
          );
        }
        exportProps() {
          const t = this.sliderC_.props;
          return Ts(null, { max: t.get("max"), min: t.get("min") });
        }
      }),
      (ai = { containerUnitSize: "cnt-usz" }),
      (li = Hs("ckb")),
      (ci = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(li()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("label");
          (n.classList.add(li("l")),
            this.element.appendChild(n),
            (this.labelElement = n));
          const i = t.createElement("input");
          (i.classList.add(li("i")),
            (i.type = "checkbox"),
            this.labelElement.appendChild(i),
            (this.inputElement = i),
            e.viewProps.bindDisabled(this.inputElement));
          const r = t.createElement("div");
          (r.classList.add(li("w")), this.labelElement.appendChild(r));
          const s = Us(t, "check");
          (r.appendChild(s),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          this.inputElement.checked = this.value.rawValue;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (pi = class {
        constructor(t, e) {
          ((this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.onLabelMouseDown_ = this.onLabelMouseDown_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new ci(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ),
            this.view.labelElement.addEventListener(
              "mousedown",
              this.onLabelMouseDown_,
            ));
        }
        onInputChange_(t) {
          const e = t.currentTarget;
          ((this.value.rawValue = e.checked),
            t.preventDefault(),
            t.stopPropagation());
        }
        onLabelMouseDown_(t) {
          t.preventDefault();
        }
      }),
      (hi = to({
        id: "input-bool",
        type: "input",
        accept: (t, e) => {
          if ("boolean" != typeof t) return null;
          const n = Ds(e, (t) => ({
            options: t.optional.custom(lo),
            readonly: t.optional.constant(!1),
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => ho,
          constraint: (t) =>
            (function (t) {
              const e = [],
                n = po(t.options);
              return (n && e.push(n), new Un(e));
            })(t.params),
          writer: (t) => Mo,
        },
        controller: (t) => {
          const e = t.document,
            n = t.value,
            i = t.constraint,
            r = i && ao(i, Rn);
          return r
            ? new Kn(e, {
                props: new we({ options: r.values.value("options") }),
                value: n,
                viewProps: t.viewProps,
              })
            : new pi(e, { value: n, viewProps: t.viewProps });
        },
        api: (t) =>
          "boolean" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof Kn
              ? new In(t.controller)
              : null,
      })),
      (ui = Hs("col")),
      (di = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(ui()),
            e.foldable.bindExpandedClass(this.element, ui(void 0, "expanded")),
            qs(e.foldable, "completed", Qs(this.element, ui(void 0, "cpl"))));
          const n = t.createElement("div");
          (n.classList.add(ui("h")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(ui("s")),
            n.appendChild(i),
            (this.swatchElement = i));
          const r = t.createElement("div");
          if (
            (r.classList.add(ui("t")),
            n.appendChild(r),
            (this.textElement = r),
            "inline" === e.pickerLayout)
          ) {
            const e = t.createElement("div");
            (e.classList.add(ui("p")),
              this.element.appendChild(e),
              (this.pickerElement = e));
          } else this.pickerElement = null;
        }
      }),
      (vi = {
        hsl: { hsl: (t, e, n) => [t, e, n], hsv: Ao, rgb: Do },
        hsv: { hsl: jo, hsv: (t, e, n) => [t, e, n], rgb: To },
        rgb: { hsl: Lo, hsv: Oo, rgb: (t, e, n) => [t, e, n] },
      }),
      (mi = class t {
        static black() {
          return new t([0, 0, 0], "rgb");
        }
        constructor(t, e) {
          ((this.type = "int"),
            (this.mode = e),
            (this.comps_ = Ro(t, e, this.type)));
        }
        getComponents(t) {
          return zo(
            Fo(
              Io(this.comps_),
              { mode: this.mode, type: this.type },
              { mode: null != t ? t : this.mode, type: this.type },
            ),
            this.comps_[3],
          );
        }
        toRgbaObject() {
          const t = this.getComponents("rgb");
          return { r: t[0], g: t[1], b: t[2], a: t[3] };
        }
      }),
      (fi = Hs("colp")),
      (gi = class {
        constructor(t, e) {
          ((this.alphaViews_ = null),
            (this.element = t.createElement("div")),
            this.element.classList.add(fi()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          n.classList.add(fi("hsv"));
          const i = t.createElement("div");
          (i.classList.add(fi("sv")),
            (this.svPaletteView_ = e.svPaletteView),
            i.appendChild(this.svPaletteView_.element),
            n.appendChild(i));
          const r = t.createElement("div");
          (r.classList.add(fi("h")),
            (this.hPaletteView_ = e.hPaletteView),
            r.appendChild(this.hPaletteView_.element),
            n.appendChild(r),
            this.element.appendChild(n));
          const s = t.createElement("div");
          if (
            (s.classList.add(fi("rgb")),
            (this.textsView_ = e.textsView),
            s.appendChild(this.textsView_.element),
            this.element.appendChild(s),
            e.alphaViews)
          ) {
            this.alphaViews_ = {
              palette: e.alphaViews.palette,
              text: e.alphaViews.text,
            };
            const n = t.createElement("div");
            n.classList.add(fi("a"));
            const i = t.createElement("div");
            (i.classList.add(fi("ap")),
              i.appendChild(this.alphaViews_.palette.element),
              n.appendChild(i));
            const r = t.createElement("div");
            (r.classList.add(fi("at")),
              r.appendChild(this.alphaViews_.text.element),
              n.appendChild(r),
              this.element.appendChild(n));
          }
        }
        get allFocusableElements() {
          const t = [
            this.svPaletteView_.element,
            this.hPaletteView_.element,
            this.textsView_.modeSelectElement,
            ...this.textsView_.inputViews.map((t) => t.inputElement),
          ];
          return (
            this.alphaViews_ &&
              t.push(
                this.alphaViews_.palette.element,
                this.alphaViews_.text.inputElement,
              ),
            t
          );
        }
      }),
      (bi = class {
        constructor(t, e) {
          ((this.type = "float"),
            (this.mode = e),
            (this.comps_ = Ro(t, e, this.type)));
        }
        getComponents(t) {
          return zo(
            Fo(
              Io(this.comps_),
              { mode: this.mode, type: this.type },
              { mode: null != t ? t : this.mode, type: this.type },
            ),
            this.comps_[3],
          );
        }
        toRgbaObject() {
          const t = this.getComponents("rgb");
          return { r: t[0], g: t[1], b: t[2], a: t[3] };
        }
      }),
      (wi = { int: (t, e) => new mi(t, e), float: (t, e) => new bi(t, e) }),
      (_i = {
        deg: (t) => t,
        grad: (t) => (360 * t) / 400,
        rad: (t) => (360 * t) / (2 * Math.PI),
        turn: (t) => 360 * t,
      }),
      (yi = [
        { parser: sa, result: { alpha: !1, mode: "rgb", notation: "hex" } },
        { parser: aa, result: { alpha: !0, mode: "rgb", notation: "hex" } },
        { parser: Jo, result: { alpha: !1, mode: "rgb", notation: "func" } },
        { parser: Zo, result: { alpha: !0, mode: "rgb", notation: "func" } },
        { parser: ea, result: { alpha: !1, mode: "hsl", notation: "func" } },
        { parser: ia, result: { alpha: !0, mode: "hsl", notation: "func" } },
        { parser: ca, result: { alpha: !1, mode: "rgb", notation: "object" } },
        { parser: ha, result: { alpha: !0, mode: "rgb", notation: "object" } },
      ]),
      (xi = [
        {
          format: { alpha: !1, mode: "rgb", notation: "hex", type: "int" },
          stringifier: ga,
        },
        {
          format: { alpha: !0, mode: "rgb", notation: "hex", type: "int" },
          stringifier: ba,
        },
        {
          format: { alpha: !1, mode: "rgb", notation: "func", type: "int" },
          stringifier: wa,
        },
        {
          format: { alpha: !0, mode: "rgb", notation: "func", type: "int" },
          stringifier: _a,
        },
        {
          format: { alpha: !1, mode: "hsl", notation: "func", type: "int" },
          stringifier: ya,
        },
        {
          format: { alpha: !0, mode: "hsl", notation: "func", type: "int" },
          stringifier: xa,
        },
        ...["int", "float"].reduce(
          (t, e) => [
            ...t,
            {
              format: { alpha: !1, mode: "rgb", notation: "object", type: e },
              stringifier: Pa(e),
            },
            {
              format: { alpha: !0, mode: "rgb", notation: "object", type: e },
              stringifier: ka(e),
            },
          ],
          [],
        ),
      ]),
      (Ci = Hs("apl")),
      (Pi = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Ci()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("div");
          (n.classList.add(Ci("b")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(Ci("c")), n.appendChild(i), (this.colorElem_ = i));
          const r = t.createElement("div");
          (r.classList.add(Ci("m")),
            this.element.appendChild(r),
            (this.markerElem_ = r));
          const s = t.createElement("div");
          (s.classList.add(Ci("p")),
            this.markerElem_.appendChild(s),
            (this.previewElem_ = s),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue,
            e = t.getComponents("rgb"),
            n = new mi([e[0], e[1], e[2], 0], "rgb"),
            i = new mi([e[0], e[1], e[2], 255], "rgb"),
            r = ["to right", _a(n), _a(i)];
          ((this.colorElem_.style.background = `linear-gradient(${r.join(",")})`),
            (this.previewElem_.style.backgroundColor = _a(t)));
          const s = gs(e[3], 0, 1, 0, 100);
          this.markerElem_.style.left = `${s}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Ei = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Pi(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Jn(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = t.point.x / t.bounds.width,
            [i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new mi([i, r, s, n], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bo(qo(!0), _o(t));
          if (0 === e) return;
          const [n, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new mi([n, i, r, s + e], "hsv"), {
            forceEmit: !1,
            last: !1,
          });
        }
        onKeyUp_(t) {
          0 !== bo(qo(!0), _o(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (ki = Hs("coltxt")),
      (Si = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(ki()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(ki("m")),
            (this.modeElem_ = (function (t) {
              const e = t.createElement("select");
              return (
                e.appendChild(
                  [
                    { text: "RGB", value: "rgb" },
                    { text: "HSL", value: "hsl" },
                    { text: "HSV", value: "hsv" },
                    { text: "HEX", value: "hex" },
                  ].reduce((e, n) => {
                    const i = t.createElement("option");
                    return (
                      (i.textContent = n.text),
                      (i.value = n.value),
                      e.appendChild(i),
                      e
                    );
                  }, t.createDocumentFragment()),
                ),
                e
              );
            })(t)),
            this.modeElem_.classList.add(ki("ms")),
            n.appendChild(this.modeSelectElement),
            e.viewProps.bindDisabled(this.modeElem_));
          const i = t.createElement("div");
          (i.classList.add(ki("mm")),
            i.appendChild(Us(t, "dropdown")),
            n.appendChild(i),
            this.element.appendChild(n));
          const r = t.createElement("div");
          (r.classList.add(ki("w")),
            this.element.appendChild(r),
            (this.inputsElem_ = r),
            (this.inputViews_ = e.inputViews),
            this.applyInputViews_(),
            $s(e.mode, (t) => {
              this.modeElem_.value = t;
            }));
        }
        get modeSelectElement() {
          return this.modeElem_;
        }
        get inputViews() {
          return this.inputViews_;
        }
        set inputViews(t) {
          ((this.inputViews_ = t), this.applyInputViews_());
        }
        applyInputViews_() {
          Fs(this.inputsElem_);
          const t = this.element.ownerDocument;
          this.inputViews_.forEach((e) => {
            const n = t.createElement("div");
            (n.classList.add(ki("c")),
              n.appendChild(e.element),
              this.inputsElem_.appendChild(n));
          });
        }
      }),
      (Vi = class {
        constructor(t, e) {
          ((this.onModeSelectChange_ = this.onModeSelectChange_.bind(this)),
            (this.colorType_ = e.colorType),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.colorMode = Jr(this.value.rawValue.mode)),
            (this.ccs_ = this.createComponentControllers_(t)),
            (this.view = new Si(t, {
              mode: this.colorMode,
              inputViews: [
                this.ccs_[0].view,
                this.ccs_[1].view,
                this.ccs_[2].view,
              ],
              viewProps: this.viewProps,
            })),
            this.view.modeSelectElement.addEventListener(
              "change",
              this.onModeSelectChange_,
            ));
        }
        createComponentControllers_(t) {
          const e = this.colorMode.rawValue;
          return (function (t) {
            return "hex" !== t;
          })(e)
            ? Ma(t, {
                colorMode: e,
                colorType: this.colorType_,
                value: this.value,
                viewProps: this.viewProps,
              })
            : (function (t, e) {
                const n = new Wn(t, {
                  parser: va("int"),
                  props: we.fromObject({ formatter: ga }),
                  value: Jr(mi.black()),
                  viewProps: e.viewProps,
                });
                return (
                  go({
                    primary: e.value,
                    secondary: n.value,
                    forward: (t) => new mi(Io(t.getComponents()), t.mode),
                    backward: (t, e) =>
                      new mi(
                        zo(Io(e.getComponents(t.mode)), t.getComponents()[3]),
                        t.mode,
                      ),
                  }),
                  [n]
                );
              })(t, { value: this.value, viewProps: this.viewProps });
        }
        onModeSelectChange_(t) {
          const e = t.currentTarget;
          ((this.colorMode.rawValue = e.value),
            (this.ccs_ = this.createComponentControllers_(
              this.view.element.ownerDocument,
            )),
            (this.view.inputViews = this.ccs_.map((t) => t.view)));
        }
      }),
      (Mi = Hs("hpl")),
      (Li = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Mi()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("div");
          (n.classList.add(Mi("c")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(Mi("m")),
            this.element.appendChild(i),
            (this.markerElem_ = i),
            this.update_());
        }
        update_() {
          const [t] = this.value.rawValue.getComponents("hsv");
          this.markerElem_.style.backgroundColor = wa(
            new mi([t, 100, 100], "hsv"),
          );
          const e = gs(t, 0, 360, 0, 100);
          this.markerElem_.style.left = `${e}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Di = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Li(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Jn(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = gs(
              ws(t.point.x, 0, t.bounds.width),
              0,
              t.bounds.width,
              0,
              360,
            ),
            [, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new mi([n, i, r, s], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bo(qo(!1), _o(t));
          if (0 === e) return;
          const [n, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new mi([n + e, i, r, s], "hsv"), {
            forceEmit: !1,
            last: !1,
          });
        }
        onKeyUp_(t) {
          0 !== bo(qo(!1), _o(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (Oi = Hs("svp")),
      (Ti = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Oi()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("canvas");
          ((n.height = 64),
            (n.width = 64),
            n.classList.add(Oi("c")),
            this.element.appendChild(n),
            (this.canvasElement = n));
          const i = t.createElement("div");
          (i.classList.add(Oi("m")),
            this.element.appendChild(i),
            (this.markerElem_ = i),
            this.update_());
        }
        update_() {
          const t = (function (t) {
            const e = t.ownerDocument.defaultView;
            return e && "document" in e
              ? t.getContext("2d", { willReadFrequently: !0 })
              : null;
          })(this.canvasElement);
          if (!t) return;
          const e = this.value.rawValue.getComponents("hsv"),
            n = this.canvasElement.width,
            i = this.canvasElement.height,
            r = t.getImageData(0, 0, n, i),
            s = r.data;
          for (let l = 0; l < i; l++)
            for (let t = 0; t < n; t++) {
              const r = gs(t, 0, n, 0, 100),
                o = gs(l, 0, i, 100, 0),
                a = To(e[0], r, o),
                c = 4 * (l * n + t);
              ((s[c] = a[0]),
                (s[c + 1] = a[1]),
                (s[c + 2] = a[2]),
                (s[c + 3] = 255));
            }
          t.putImageData(r, 0, 0);
          const o = gs(e[1], 0, 100, 0, 100);
          this.markerElem_.style.left = `${o}%`;
          const a = gs(e[2], 0, 100, 100, 0);
          this.markerElem_.style.top = `${a}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Ai = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Ti(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Jn(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = gs(t.point.x, 0, t.bounds.width, 0, 100),
            i = gs(t.point.y, 0, t.bounds.height, 100, 0),
            [r, , , s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new mi([r, n, i, s], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          yo(t.key) && t.preventDefault();
          const [e, n, i, r] = this.value.rawValue.getComponents("hsv"),
            s = qo(!1),
            o = bo(s, _o(t)),
            a = bo(s, wo(t));
          (0 === o && 0 === a) ||
            this.value.setRawValue(new mi([e, n + o, i + a, r], "hsv"), {
              forceEmit: !1,
              last: !1,
            });
        }
        onKeyUp_(t) {
          const e = qo(!1),
            n = bo(e, _o(t)),
            i = bo(e, wo(t));
          (0 === n && 0 === i) ||
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (ji = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.hPaletteC_ = new Di(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.svPaletteC_ = new Ai(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.alphaIcs_ = e.supportsAlpha
              ? {
                  palette: new Ei(t, {
                    value: this.value,
                    viewProps: this.viewProps,
                  }),
                  text: new ti(t, {
                    parser: ds,
                    props: we.fromObject({
                      pointerScale: 0.01,
                      keyScale: 0.1,
                      formatter: fs(2),
                    }),
                    value: Jr(0, { constraint: new _e({ min: 0, max: 1 }) }),
                    viewProps: this.viewProps,
                  }),
                }
              : null),
            this.alphaIcs_ &&
              go({
                primary: this.value,
                secondary: this.alphaIcs_.text.value,
                forward: (t) => t.getComponents()[3],
                backward: (t, e) => {
                  const n = t.getComponents();
                  return ((n[3] = e), new mi(n, t.mode));
                },
              }),
            (this.textsC_ = new Vi(t, {
              colorType: e.colorType,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new gi(t, {
              alphaViews: this.alphaIcs_
                ? {
                    palette: this.alphaIcs_.palette.view,
                    text: this.alphaIcs_.text.view,
                  }
                : null,
              hPaletteView: this.hPaletteC_.view,
              supportsAlpha: e.supportsAlpha,
              svPaletteView: this.svPaletteC_.view,
              textsView: this.textsC_.view,
              viewProps: this.viewProps,
            })));
        }
        get textsController() {
          return this.textsC_;
        }
      }),
      (Ii = Hs("colsw")),
      (zi = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            (this.element = t.createElement("div")),
            this.element.classList.add(Ii()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Ii("sw")),
            this.element.appendChild(n),
            (this.swatchElem_ = n));
          const i = t.createElement("button");
          (i.classList.add(Ii("b")),
            e.viewProps.bindDisabled(i),
            this.element.appendChild(i),
            (this.buttonElement = i),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue;
          this.swatchElem_.style.backgroundColor = ba(t);
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Bi = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new zi(t, {
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      (Ui = class {
        constructor(t, e) {
          ((this.onButtonBlur_ = this.onButtonBlur_.bind(this)),
            (this.onButtonClick_ = this.onButtonClick_.bind(this)),
            (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
            (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.foldable_ = mn.create(e.expanded)),
            (this.swatchC_ = new Bi(t, {
              value: this.value,
              viewProps: this.viewProps,
            })));
          const n = this.swatchC_.view.buttonElement;
          (n.addEventListener("blur", this.onButtonBlur_),
            n.addEventListener("click", this.onButtonClick_),
            (this.textC_ = new Wn(t, {
              parser: e.parser,
              props: we.fromObject({ formatter: e.formatter }),
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new di(t, {
              foldable: this.foldable_,
              pickerLayout: e.pickerLayout,
            })),
            this.view.swatchElement.appendChild(this.swatchC_.view.element),
            this.view.textElement.appendChild(this.textC_.view.element),
            (this.popC_ =
              "popup" === e.pickerLayout
                ? new Hn(t, { viewProps: this.viewProps })
                : null));
          const i = new ji(t, {
            colorType: e.colorType,
            supportsAlpha: e.supportsAlpha,
            value: this.value,
            viewProps: this.viewProps,
          });
          (i.view.allFocusableElements.forEach((t) => {
            (t.addEventListener("blur", this.onPopupChildBlur_),
              t.addEventListener("keydown", this.onPopupChildKeydown_));
          }),
            (this.pickerC_ = i),
            this.popC_
              ? (this.view.element.appendChild(this.popC_.view.element),
                this.popC_.view.element.appendChild(i.view.element),
                go({
                  primary: this.foldable_.value("expanded"),
                  secondary: this.popC_.shows,
                  forward: (t) => t,
                  backward: (t, e) => e,
                }))
              : this.view.pickerElement &&
                (this.view.pickerElement.appendChild(
                  this.pickerC_.view.element,
                ),
                so(this.foldable_, this.view.pickerElement)));
        }
        get textController() {
          return this.textC_;
        }
        onButtonBlur_(t) {
          if (!this.popC_) return;
          const e = this.view.element,
            n = t.relatedTarget;
          (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
        }
        onButtonClick_() {
          (this.foldable_.set("expanded", !this.foldable_.get("expanded")),
            this.foldable_.get("expanded") &&
              this.pickerC_.view.allFocusableElements[0].focus());
        }
        onPopupChildBlur_(t) {
          if (!this.popC_) return;
          const e = this.popC_.view.element,
            n = Ks(t);
          (n && e.contains(n)) ||
            (n &&
              n === this.swatchC_.view.buttonElement &&
              !zs(e.ownerDocument)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onPopupChildKeydown_(t) {
          this.popC_
            ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
            : this.view.pickerElement &&
              "Escape" === t.key &&
              this.swatchC_.view.buttonElement.focus();
        }
      }),
      (Ri = to({
        id: "input-color-number",
        type: "input",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          if (
            !(function (t) {
              return "color" in t || "color" === t.view;
            })(e)
          )
            return null;
          const n = $o(e);
          return n
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, n), {
                  supportsAlpha: Na(e),
                }),
              }
            : null;
        },
        binding: {
          reader: (t) => (t.params.supportsAlpha ? Ta : Oa),
          equals: Ba,
          writer: (t) =>
            (function (t) {
              const e = t ? Da : La;
              return (t, n) => {
                Mo(t, e(n));
              };
            })(t.params.supportsAlpha),
        },
        controller: (t) => {
          var e, n, i;
          return new Ui(t.document, {
            colorType: "int",
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter:
              ((i = t.params.supportsAlpha),
              i ? (t) => ba(t, "0x") : (t) => ga(t, "0x")),
            parser: va("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: t.params.supportsAlpha,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      })),
      (Ni = to({
        id: "input-color-object",
        type: "input",
        accept: (t, e) => {
          var n;
          if (!za(t)) return null;
          const i = $o(e);
          return i
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, i), {
                  colorType: null !== (n = Ho(e)) && void 0 !== n ? n : "int",
                }),
              }
            : null;
        },
        binding: {
          reader: (t) => Fa(t.params.colorType),
          equals: Ba,
          writer: (t) => Ra(Ia(t.initialValue), t.params.colorType),
        },
        controller: (t) => {
          var e, n;
          const i = Ia(t.initialValue);
          return new Ui(t.document, {
            colorType: t.params.colorType,
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter: Ka(i, t.params.colorType),
            parser: va("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: i,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      })),
      (Fi = to({
        id: "input-color-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          if ("text" === e.view) return null;
          const n = da(t, Ho(e));
          if (!n) return null;
          const i = Sa(n);
          if (!i) return null;
          const r = $o(e);
          return r
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, r), {
                  format: n,
                  stringifier: i,
                }),
              }
            : null;
        },
        binding: {
          reader: () => ma,
          equals: Ba,
          writer: (t) => {
            const e = (function (t) {
              const e = Sa(t);
              return e
                ? (t, n) => {
                    Mo(t, e(n));
                  }
                : null;
            })(t.params.format);
            if (!e) throw de.notBindable();
            return e;
          },
        },
        controller: (t) => {
          var e, n;
          return new Ui(t.document, {
            colorType: t.params.format.type,
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter: t.params.stringifier,
            parser: va("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: t.params.format.alpha,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      })),
      (Ki = class {
        constructor(t) {
          ((this.components = t.components), (this.asm_ = t.assembly));
        }
        constrain(t) {
          const e = this.asm_.toComponents(t).map((t, e) => {
            var n, i;
            return null !==
              (i =
                null === (n = this.components[e]) || void 0 === n
                  ? void 0
                  : n.constrain(t)) && void 0 !== i
              ? i
              : t;
          });
          return this.asm_.fromComponents(e);
        }
      }),
      ($i = Hs("pndtxt")),
      (qi = class {
        constructor(t, e) {
          ((this.textViews = e.textViews),
            (this.element = t.createElement("div")),
            this.element.classList.add($i()),
            this.textViews.forEach((e) => {
              const n = t.createElement("div");
              (n.classList.add($i("a")),
                n.appendChild(e.element),
                this.element.appendChild(n));
            }));
        }
      }),
      (Hi = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.acs_ = e.axes.map((n, i) =>
              (function (t, e, n) {
                return new ti(t, {
                  arrayPosition:
                    0 === n ? "fst" : n === e.axes.length - 1 ? "lst" : "mid",
                  parser: e.parser,
                  props: e.axes[n].textProps,
                  value: Jr(0, { constraint: e.axes[n].constraint }),
                  viewProps: e.viewProps,
                });
              })(t, e, i),
            )),
            this.acs_.forEach((t, n) => {
              go({
                primary: this.value,
                secondary: t.value,
                forward: (t) => e.assembly.toComponents(t)[n],
                backward: (t, i) => {
                  const r = e.assembly.toComponents(t);
                  return ((r[n] = i), e.assembly.fromComponents(r));
                },
              });
            }),
            (this.view = new qi(t, {
              textViews: this.acs_.map((t) => t.view),
            })));
        }
        get textControllers() {
          return this.acs_;
        }
      }),
      (Gi = class extends ze {
        get max() {
          return this.controller.valueController.sliderController.props.get(
            "max",
          );
        }
        set max(t) {
          this.controller.valueController.sliderController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.sliderController.props.get(
            "min",
          );
        }
        set min(t) {
          this.controller.valueController.sliderController.props.set("min", t);
        }
      }),
      (Yi = to({
        id: "input-number",
        type: "input",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          const n = Ds(e, (t) =>
            Object.assign(Object.assign({}, Ss(t)), {
              options: t.optional.custom(lo),
              readonly: t.optional.constant(!1),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => vs,
          constraint: (t) =>
            (function (t, e) {
              const n = [],
                i = Ps(t, e);
              i && n.push(i);
              const r = Es(t);
              r && n.push(r);
              const s = po(t.options);
              return (s && n.push(s), new Un(n));
            })(t.params, t.initialValue),
          writer: (t) => Mo,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = n && ao(n, Rn);
          if (i)
            return new Kn(t.document, {
              props: new we({ options: i.values.value("options") }),
              value: e,
              viewProps: t.viewProps,
            });
          const r = ks(t.params, e.rawValue),
            s = n && ao(n, _e);
          return s
            ? new oi(
                t.document,
                Object.assign(
                  Object.assign(
                    {},
                    Co(
                      Object.assign(Object.assign({}, r), {
                        keyScale: Jr(r.keyScale),
                        max: s.values.value("max"),
                        min: s.values.value("min"),
                      }),
                    ),
                  ),
                  { parser: ds, value: e, viewProps: t.viewProps },
                ),
              )
            : new ti(t.document, {
                parser: ds,
                props: we.fromObject(r),
                value: e,
                viewProps: t.viewProps,
              });
        },
        api: (t) =>
          "number" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof oi
              ? new Gi(t.controller)
              : t.controller.valueController instanceof Kn
                ? new In(t.controller)
                : null,
      })),
      (Wi = class {
        constructor(t = 0, e = 0) {
          ((this.x = t), (this.y = e));
        }
        getComponents() {
          return [this.x, this.y];
        }
        static isObject(t) {
          if (qr(t)) return !1;
          const e = t.x,
            n = t.y;
          return "number" == typeof e && "number" == typeof n;
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y;
        }
        toObject() {
          return { x: this.x, y: this.y };
        }
      }),
      (Xi = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new Wi(...t),
      }),
      (Ji = Hs("p2d")),
      (Qi = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Ji()),
            e.viewProps.bindClassModifiers(this.element),
            $s(e.expanded, Qs(this.element, Ji(void 0, "expanded"))));
          const n = t.createElement("div");
          (n.classList.add(Ji("h")), this.element.appendChild(n));
          const i = t.createElement("button");
          (i.classList.add(Ji("b")),
            i.appendChild(Us(t, "p2dpad")),
            e.viewProps.bindDisabled(i),
            n.appendChild(i),
            (this.buttonElement = i));
          const r = t.createElement("div");
          if (
            (r.classList.add(Ji("t")),
            n.appendChild(r),
            (this.textElement = r),
            "inline" === e.pickerLayout)
          ) {
            const e = t.createElement("div");
            (e.classList.add(Ji("p")),
              this.element.appendChild(e),
              (this.pickerElement = e));
          } else this.pickerElement = null;
        }
      }),
      (Zi = Hs("p2dp")),
      (tr = class {
        constructor(t, e) {
          ((this.onFoldableChange_ = this.onFoldableChange_.bind(this)),
            (this.onPropsChange_ = this.onPropsChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onPropsChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Zi()),
            "popup" === e.layout && this.element.classList.add(Zi(void 0, "p")),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Zi("p")),
            e.viewProps.bindTabIndex(n),
            this.element.appendChild(n),
            (this.padElement = n));
          const i = t.createElementNS(Re, "svg");
          (i.classList.add(Zi("g")),
            this.padElement.appendChild(i),
            (this.svgElem_ = i));
          const r = t.createElementNS(Re, "line");
          (r.classList.add(Zi("ax")),
            r.setAttributeNS(null, "x1", "0"),
            r.setAttributeNS(null, "y1", "50%"),
            r.setAttributeNS(null, "x2", "100%"),
            r.setAttributeNS(null, "y2", "50%"),
            this.svgElem_.appendChild(r));
          const s = t.createElementNS(Re, "line");
          (s.classList.add(Zi("ax")),
            s.setAttributeNS(null, "x1", "50%"),
            s.setAttributeNS(null, "y1", "0"),
            s.setAttributeNS(null, "x2", "50%"),
            s.setAttributeNS(null, "y2", "100%"),
            this.svgElem_.appendChild(s));
          const o = t.createElementNS(Re, "line");
          (o.classList.add(Zi("l")),
            o.setAttributeNS(null, "x1", "50%"),
            o.setAttributeNS(null, "y1", "50%"),
            this.svgElem_.appendChild(o),
            (this.lineElem_ = o));
          const a = t.createElement("div");
          (a.classList.add(Zi("m")),
            this.padElement.appendChild(a),
            (this.markerElem_ = a),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            this.update_());
        }
        get allFocusableElements() {
          return [this.padElement];
        }
        update_() {
          const [t, e] = this.value.rawValue.getComponents(),
            n = this.props_.get("max"),
            i = gs(t, -n, +n, 0, 100),
            r = gs(e, -n, +n, 0, 100),
            s = this.props_.get("invertsY") ? 100 - r : r;
          (this.lineElem_.setAttributeNS(null, "x2", `${i}%`),
            this.lineElem_.setAttributeNS(null, "y2", `${s}%`),
            (this.markerElem_.style.left = `${i}%`),
            (this.markerElem_.style.top = `${s}%`));
        }
        onValueChange_() {
          this.update_();
        }
        onPropsChange_() {
          this.update_();
        }
        onFoldableChange_() {
          this.update_();
        }
      }),
      (er = class {
        constructor(t, e) {
          ((this.onPadKeyDown_ = this.onPadKeyDown_.bind(this)),
            (this.onPadKeyUp_ = this.onPadKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new tr(t, {
              layout: e.layout,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Jn(this.view.padElement)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.padElement.addEventListener(
              "keydown",
              this.onPadKeyDown_,
            ),
            this.view.padElement.addEventListener("keyup", this.onPadKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = this.props.get("max"),
            i = gs(t.point.x, 0, t.bounds.width, -n, +n),
            r = gs(
              this.props.get("invertsY")
                ? t.bounds.height - t.point.y
                : t.point.y,
              0,
              t.bounds.height,
              -n,
              +n,
            );
          this.value.setRawValue(new Wi(i, r), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onPadKeyDown_(t) {
          yo(t.key) && t.preventDefault();
          const [e, n] = $a(
            t,
            [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
            this.props.get("invertsY"),
          );
          (0 === e && 0 === n) ||
            this.value.setRawValue(
              new Wi(this.value.rawValue.x + e, this.value.rawValue.y + n),
              { forceEmit: !1, last: !1 },
            );
        }
        onPadKeyUp_(t) {
          const [e, n] = $a(
            t,
            [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
            this.props.get("invertsY"),
          );
          (0 === e && 0 === n) ||
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (nr = class {
        constructor(t, e) {
          var n, i;
          ((this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
            (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
            (this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this)),
            (this.onPadButtonClick_ = this.onPadButtonClick_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.foldable_ = mn.create(e.expanded)),
            (this.popC_ =
              "popup" === e.pickerLayout
                ? new Hn(t, { viewProps: this.viewProps })
                : null));
          const r = new er(t, {
            layout: e.pickerLayout,
            props: new we({
              invertsY: Jr(e.invertsY),
              max: Jr(e.max),
              xKeyScale: e.axes[0].textProps.value("keyScale"),
              yKeyScale: e.axes[1].textProps.value("keyScale"),
            }),
            value: this.value,
            viewProps: this.viewProps,
          });
          (r.view.allFocusableElements.forEach((t) => {
            (t.addEventListener("blur", this.onPopupChildBlur_),
              t.addEventListener("keydown", this.onPopupChildKeydown_));
          }),
            (this.pickerC_ = r),
            (this.textC_ = new Hi(t, {
              assembly: Xi,
              axes: e.axes,
              parser: e.parser,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new Qi(t, {
              expanded: this.foldable_.value("expanded"),
              pickerLayout: e.pickerLayout,
              viewProps: this.viewProps,
            })),
            this.view.textElement.appendChild(this.textC_.view.element),
            null === (n = this.view.buttonElement) ||
              void 0 === n ||
              n.addEventListener("blur", this.onPadButtonBlur_),
            null === (i = this.view.buttonElement) ||
              void 0 === i ||
              i.addEventListener("click", this.onPadButtonClick_),
            this.popC_
              ? (this.view.element.appendChild(this.popC_.view.element),
                this.popC_.view.element.appendChild(this.pickerC_.view.element),
                go({
                  primary: this.foldable_.value("expanded"),
                  secondary: this.popC_.shows,
                  forward: (t) => t,
                  backward: (t, e) => e,
                }))
              : this.view.pickerElement &&
                (this.view.pickerElement.appendChild(
                  this.pickerC_.view.element,
                ),
                so(this.foldable_, this.view.pickerElement)));
        }
        get textController() {
          return this.textC_;
        }
        onPadButtonBlur_(t) {
          if (!this.popC_) return;
          const e = this.view.element,
            n = t.relatedTarget;
          (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
        }
        onPadButtonClick_() {
          (this.foldable_.set("expanded", !this.foldable_.get("expanded")),
            this.foldable_.get("expanded") &&
              this.pickerC_.view.allFocusableElements[0].focus());
        }
        onPopupChildBlur_(t) {
          if (!this.popC_) return;
          const e = this.popC_.view.element,
            n = Ks(t);
          (n && e.contains(n)) ||
            (n && n === this.view.buttonElement && !zs(e.ownerDocument)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onPopupChildKeydown_(t) {
          this.popC_
            ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
            : this.view.pickerElement &&
              "Escape" === t.key &&
              this.view.buttonElement.focus();
        }
      }),
      (ir = to({
        id: "input-point2d",
        type: "input",
        accept: (t, e) => {
          if (!Wi.isObject(t)) return null;
          const n = Ds(e, (t) =>
            Object.assign(Object.assign({}, Eo(t)), {
              expanded: t.optional.boolean,
              picker: t.optional.custom(Vo),
              readonly: t.optional.constant(!1),
              x: t.optional.custom(ko),
              y: t.optional.object(
                Object.assign(Object.assign({}, Eo(t)), {
                  inverted: t.optional.boolean,
                }),
              ),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: () => qa,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new Ki({
                assembly: Xi,
                components: [
                  So(Object.assign(Object.assign({}, e), e.x), n.x),
                  So(Object.assign(Object.assign({}, e), e.y), n.y),
                ],
              })
            );
            var e, n;
          },
          equals: Wi.equals,
          writer: () => Ha,
        },
        controller: (t) => {
          var e, n;
          const i = t.document,
            r = t.value,
            s = t.constraint,
            o = [t.params.x, t.params.y];
          return new nr(i, {
            axes: r.rawValue.getComponents().map((e, n) => {
              var i;
              return Vs({
                constraint: s.components[n],
                initialValue: e,
                params: Wr(
                  t.params,
                  null !== (i = o[n]) && void 0 !== i ? i : {},
                ),
              });
            }),
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            invertsY: Wa(t.params),
            max: Ya(t.params, r.rawValue),
            parser: ds,
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            value: r,
            viewProps: t.viewProps,
          });
        },
      })),
      (rr = class {
        constructor(t = 0, e = 0, n = 0) {
          ((this.x = t), (this.y = e), (this.z = n));
        }
        getComponents() {
          return [this.x, this.y, this.z];
        }
        static isObject(t) {
          if (qr(t)) return !1;
          const e = t.x,
            n = t.y,
            i = t.z;
          return (
            "number" == typeof e && "number" == typeof n && "number" == typeof i
          );
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y && t.z === e.z;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z };
        }
      }),
      (sr = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new rr(...t),
      }),
      (or = to({
        id: "input-point3d",
        type: "input",
        accept: (t, e) => {
          if (!rr.isObject(t)) return null;
          const n = Ds(e, (t) =>
            Object.assign(Object.assign({}, Eo(t)), {
              readonly: t.optional.constant(!1),
              x: t.optional.custom(ko),
              y: t.optional.custom(ko),
              z: t.optional.custom(ko),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => Xa,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new Ki({
                assembly: sr,
                components: [
                  So(Object.assign(Object.assign({}, e), e.x), n.x),
                  So(Object.assign(Object.assign({}, e), e.y), n.y),
                  So(Object.assign(Object.assign({}, e), e.z), n.z),
                ],
              })
            );
            var e, n;
          },
          equals: rr.equals,
          writer: (t) => Ja,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = [t.params.x, t.params.y, t.params.z];
          return new Hi(t.document, {
            assembly: sr,
            axes: e.rawValue.getComponents().map((e, r) => {
              var s;
              return Vs({
                constraint: n.components[r],
                initialValue: e,
                params: Wr(
                  t.params,
                  null !== (s = i[r]) && void 0 !== s ? s : {},
                ),
              });
            }),
            parser: ds,
            value: e,
            viewProps: t.viewProps,
          });
        },
      })),
      (ar = class {
        constructor(t = 0, e = 0, n = 0, i = 0) {
          ((this.x = t), (this.y = e), (this.z = n), (this.w = i));
        }
        getComponents() {
          return [this.x, this.y, this.z, this.w];
        }
        static isObject(t) {
          if (qr(t)) return !1;
          const e = t.x,
            n = t.y,
            i = t.z,
            r = t.w;
          return (
            "number" == typeof e &&
            "number" == typeof n &&
            "number" == typeof i &&
            "number" == typeof r
          );
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y && t.z === e.z && t.w === e.w;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z, w: this.w };
        }
      }),
      (lr = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new ar(...t),
      }),
      (cr = to({
        id: "input-point4d",
        type: "input",
        accept: (t, e) => {
          if (!ar.isObject(t)) return null;
          const n = Ds(e, (t) =>
            Object.assign(Object.assign({}, Eo(t)), {
              readonly: t.optional.constant(!1),
              w: t.optional.custom(ko),
              x: t.optional.custom(ko),
              y: t.optional.custom(ko),
              z: t.optional.custom(ko),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => Qa,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new Ki({
                assembly: lr,
                components: [
                  So(Object.assign(Object.assign({}, e), e.x), n.x),
                  So(Object.assign(Object.assign({}, e), e.y), n.y),
                  So(Object.assign(Object.assign({}, e), e.z), n.z),
                  So(Object.assign(Object.assign({}, e), e.w), n.w),
                ],
              })
            );
            var e, n;
          },
          equals: ar.equals,
          writer: (t) => Za,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = [t.params.x, t.params.y, t.params.z, t.params.w];
          return new Hi(t.document, {
            assembly: lr,
            axes: e.rawValue.getComponents().map((e, r) => {
              var s;
              return Vs({
                constraint: n.components[r],
                initialValue: e,
                params: Wr(
                  t.params,
                  null !== (s = i[r]) && void 0 !== s ? s : {},
                ),
              });
            }),
            parser: ds,
            value: e,
            viewProps: t.viewProps,
          });
        },
      })),
      (pr = to({
        id: "input-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = Ds(e, (t) => ({
            readonly: t.optional.constant(!1),
            options: t.optional.custom(lo),
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => mo,
          constraint: (t) =>
            (function (t) {
              const e = [],
                n = po(t.options);
              return (n && e.push(n), new Un(e));
            })(t.params),
          writer: (t) => Mo,
        },
        controller: (t) => {
          const e = t.document,
            n = t.value,
            i = t.constraint,
            r = i && ao(i, Rn);
          return r
            ? new Kn(e, {
                props: new we({ options: r.values.value("options") }),
                value: n,
                viewProps: t.viewProps,
              })
            : new Wn(e, {
                parser: (t) => t,
                props: we.fromObject({ formatter: fo }),
                value: n,
                viewProps: t.viewProps,
              });
        },
        api: (t) =>
          "string" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof Kn
              ? new In(t.controller)
              : null,
      })),
      (hr = { monitor: { defaultInterval: 200, defaultRows: 3 } }),
      (ur = Hs("mll")),
      (dr = class {
        constructor(t, e) {
          ((this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.formatter_ = e.formatter),
            (this.element = t.createElement("div")),
            this.element.classList.add(ur()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("textarea");
          (n.classList.add(ur("i")),
            (n.style.height = `calc(var(${Po("containerUnitSize")}) * ${e.rows})`),
            (n.readOnly = !0),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.textareaElem_ = n),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = this.textareaElem_,
            e = t.scrollTop === t.scrollHeight - t.clientHeight,
            n = [];
          (this.value.rawValue.forEach((t) => {
            void 0 !== t && n.push(this.formatter_(t));
          }),
            (t.textContent = n.join("\n")),
            e && (t.scrollTop = t.scrollHeight));
        }
        onValueUpdate_() {
          this.update_();
        }
      }),
      (vr = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new dr(t, {
              formatter: e.formatter,
              rows: e.rows,
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      (mr = Hs("sgl")),
      (fr = class {
        constructor(t, e) {
          ((this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.formatter_ = e.formatter),
            (this.element = t.createElement("div")),
            this.element.classList.add(mr()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("input");
          (n.classList.add(mr("i")),
            (n.readOnly = !0),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue,
            e = t[t.length - 1];
          this.inputElement.value = void 0 !== e ? this.formatter_(e) : "";
        }
        onValueUpdate_() {
          this.update_();
        }
      }),
      (gr = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new fr(t, {
              formatter: e.formatter,
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      (br = to({
        id: "monitor-bool",
        type: "monitor",
        accept: (t, e) => {
          if ("boolean" != typeof t) return null;
          const n = Ds(e, (t) => ({
            readonly: t.required.constant(!0),
            rows: t.optional.number,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => ho },
        controller: (t) => {
          var e;
          return 1 === t.value.rawValue.length
            ? new gr(t.document, {
                formatter: uo,
                value: t.value,
                viewProps: t.viewProps,
              })
            : new vr(t.document, {
                formatter: uo,
                rows:
                  null !== (e = t.params.rows) && void 0 !== e
                    ? e
                    : hr.monitor.defaultRows,
                value: t.value,
                viewProps: t.viewProps,
              });
        },
      })),
      (wr = class extends ze {
        get max() {
          return this.controller.valueController.props.get("max");
        }
        set max(t) {
          this.controller.valueController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.props.get("min");
        }
        set min(t) {
          this.controller.valueController.props.set("min", t);
        }
      }),
      (_r = Hs("grl")),
      (yr = class {
        constructor(t, e) {
          ((this.onCursorChange_ = this.onCursorChange_.bind(this)),
            (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(_r()),
            e.viewProps.bindClassModifiers(this.element),
            (this.formatter_ = e.formatter),
            (this.props_ = e.props),
            (this.cursor_ = e.cursor),
            this.cursor_.emitter.on("change", this.onCursorChange_));
          const n = t.createElementNS(Re, "svg");
          (n.classList.add(_r("g")),
            (n.style.height = `calc(var(${Po("containerUnitSize")}) * ${e.rows})`),
            this.element.appendChild(n),
            (this.svgElem_ = n));
          const i = t.createElementNS(Re, "polyline");
          (this.svgElem_.appendChild(i), (this.lineElem_ = i));
          const r = t.createElement("div");
          (r.classList.add(_r("t"), Hs("tt")()),
            this.element.appendChild(r),
            (this.tooltipElem_ = r),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        get graphElement() {
          return this.svgElem_;
        }
        update_() {
          const { clientWidth: t, clientHeight: e } = this.element,
            n = this.value.rawValue.length - 1,
            i = this.props_.get("min"),
            r = this.props_.get("max"),
            s = [];
          (this.value.rawValue.forEach((o, a) => {
            if (void 0 === o) return;
            const l = gs(a, 0, n, 0, t),
              c = gs(o, i, r, e, 0);
            s.push([l, c].join(","));
          }),
            this.lineElem_.setAttributeNS(null, "points", s.join(" ")));
          const o = this.tooltipElem_,
            a = this.value.rawValue[this.cursor_.rawValue];
          if (void 0 === a) return void o.classList.remove(_r("t", "a"));
          const l = gs(this.cursor_.rawValue, 0, n, 0, t),
            c = gs(a, i, r, e, 0);
          ((o.style.left = `${l}px`),
            (o.style.top = `${c}px`),
            (o.textContent = `${this.formatter_(a)}`),
            o.classList.contains(_r("t", "a")) ||
              (o.classList.add(_r("t", "a"), _r("t", "in")),
              Is(o),
              o.classList.remove(_r("t", "in"))));
        }
        onValueUpdate_() {
          this.update_();
        }
        onCursorChange_() {
          this.update_();
        }
      }),
      (xr = class {
        constructor(t, e) {
          if (
            ((this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this)),
            (this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this)),
            (this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this)),
            (this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this)),
            (this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.cursor_ = Jr(-1)),
            (this.view = new yr(t, {
              cursor: this.cursor_,
              formatter: e.formatter,
              rows: e.rows,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            zs(t))
          ) {
            const t = new Jn(this.view.element);
            (t.emitter.on("down", this.onGraphPointerDown_),
              t.emitter.on("move", this.onGraphPointerMove_),
              t.emitter.on("up", this.onGraphPointerUp_));
          } else
            (this.view.element.addEventListener(
              "mousemove",
              this.onGraphMouseMove_,
            ),
              this.view.element.addEventListener(
                "mouseleave",
                this.onGraphMouseLeave_,
              ));
        }
        importProps(t) {
          return Os(
            t,
            null,
            (t) => ({ max: t.required.number, min: t.required.number }),
            (t) => (
              this.props.set("max", t.max),
              this.props.set("min", t.min),
              !0
            ),
          );
        }
        exportProps() {
          return Ts(null, {
            max: this.props.get("max"),
            min: this.props.get("min"),
          });
        }
        onGraphMouseLeave_() {
          this.cursor_.rawValue = -1;
        }
        onGraphMouseMove_(t) {
          const { clientWidth: e } = this.view.element;
          this.cursor_.rawValue = Math.floor(
            gs(t.offsetX, 0, e, 0, this.value.rawValue.length),
          );
        }
        onGraphPointerDown_(t) {
          this.onGraphPointerMove_(t);
        }
        onGraphPointerMove_(t) {
          t.data.point
            ? (this.cursor_.rawValue = Math.floor(
                gs(
                  t.data.point.x,
                  0,
                  t.data.bounds.width,
                  0,
                  this.value.rawValue.length,
                ),
              ))
            : (this.cursor_.rawValue = -1);
        }
        onGraphPointerUp_() {
          this.cursor_.rawValue = -1;
        }
      }),
      (Cr = to({
        id: "monitor-number",
        type: "monitor",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          const n = Ds(e, (t) => ({
            format: t.optional.function,
            max: t.optional.number,
            min: t.optional.number,
            readonly: t.required.constant(!0),
            rows: t.optional.number,
            view: t.optional.string,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          defaultBufferSize: (t) => (el(t) ? 64 : 1),
          reader: (t) => vs,
        },
        controller: (t) =>
          el(t.params)
            ? (function (t) {
                var e, n, i;
                return new xr(t.document, {
                  formatter: tl(t.params),
                  rows:
                    null !== (e = t.params.rows) && void 0 !== e
                      ? e
                      : hr.monitor.defaultRows,
                  props: we.fromObject({
                    max: null !== (n = t.params.max) && void 0 !== n ? n : 100,
                    min: null !== (i = t.params.min) && void 0 !== i ? i : 0,
                  }),
                  value: t.value,
                  viewProps: t.viewProps,
                });
              })(t)
            : (function (t) {
                var e;
                return 1 === t.value.rawValue.length
                  ? new gr(t.document, {
                      formatter: tl(t.params),
                      value: t.value,
                      viewProps: t.viewProps,
                    })
                  : new vr(t.document, {
                      formatter: tl(t.params),
                      rows:
                        null !== (e = t.params.rows) && void 0 !== e
                          ? e
                          : hr.monitor.defaultRows,
                      value: t.value,
                      viewProps: t.viewProps,
                    });
              })(t),
        api: (t) =>
          t.controller.valueController instanceof xr
            ? new wr(t.controller)
            : null,
      })),
      (Pr = to({
        id: "monitor-string",
        type: "monitor",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = Ds(e, (t) => ({
            multiline: t.optional.boolean,
            readonly: t.required.constant(!0),
            rows: t.optional.number,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => mo },
        controller: (t) => {
          var e;
          const n = t.value;
          return n.rawValue.length > 1 || t.params.multiline
            ? new vr(t.document, {
                formatter: fo,
                rows:
                  null !== (e = t.params.rows) && void 0 !== e
                    ? e
                    : hr.monitor.defaultRows,
                value: n,
                viewProps: t.viewProps,
              })
            : new gr(t.document, {
                formatter: fo,
                value: n,
                viewProps: t.viewProps,
              });
        },
      })),
      (Er = class {
        constructor() {
          this.map_ = new Map();
        }
        get(t) {
          var e;
          return null !== (e = this.map_.get(t)) && void 0 !== e ? e : null;
        }
        has(t) {
          return this.map_.has(t);
        }
        add(t, e) {
          return (
            this.map_.set(t, e),
            t.viewProps.handleDispose(() => {
              this.map_.delete(t);
            }),
            e
          );
        }
      }),
      (kr = class {
        constructor(t) {
          ((this.target = t.target),
            (this.reader_ = t.reader),
            (this.writer_ = t.writer));
        }
        read() {
          return this.reader_(this.target.read());
        }
        write(t) {
          this.writer_(this.target, t);
        }
        inject(t) {
          this.write(this.reader_(t));
        }
      }),
      (Sr = class {
        constructor(t) {
          ((this.target = t.target), (this.reader_ = t.reader));
        }
        read() {
          return this.reader_(this.target.read());
        }
      }),
      (Vr = class {
        constructor(t) {
          ((this.pluginsMap_ = { blades: [], inputs: [], monitors: [] }),
            (this.apiCache_ = t));
        }
        getAll() {
          return [
            ...this.pluginsMap_.blades,
            ...this.pluginsMap_.inputs,
            ...this.pluginsMap_.monitors,
          ];
        }
        register(t, e) {
          if (!(n = e.core) || n.major !== an.major)
            throw de.notCompatible(t, e.id);
          var n;
          "blade" === e.type
            ? this.pluginsMap_.blades.unshift(e)
            : "input" === e.type
              ? this.pluginsMap_.inputs.unshift(e)
              : "monitor" === e.type && this.pluginsMap_.monitors.unshift(e);
        }
        createInput_(t, e, n) {
          return this.pluginsMap_.inputs.reduce(
            (i, r) =>
              null != i
                ? i
                : (function (t, e) {
                    var n;
                    const i = t.accept(e.target.read(), e.params);
                    if (qr(i)) return null;
                    const r = {
                        target: e.target,
                        initialValue: i.initialValue,
                        params: i.params,
                      },
                      s = Ds(e.params, (t) => ({
                        disabled: t.optional.boolean,
                        hidden: t.optional.boolean,
                        label: t.optional.string,
                        tag: t.optional.string,
                      })),
                      o = t.binding.reader(r),
                      a = t.binding.constraint
                        ? t.binding.constraint(r)
                        : void 0,
                      l = new kr({
                        reader: o,
                        target: e.target,
                        writer: t.binding.writer(r),
                      }),
                      c = new Be(
                        Jr(o(i.initialValue), {
                          constraint: a,
                          equals: t.binding.equals,
                        }),
                        l,
                      ),
                      p = t.controller({
                        constraint: a,
                        document: e.document,
                        initialValue: i.initialValue,
                        params: i.params,
                        value: c,
                        viewProps: xn.create({
                          disabled: null == s ? void 0 : s.disabled,
                          hidden: null == s ? void 0 : s.hidden,
                        }),
                      });
                    return new Je(e.document, {
                      blade: io(),
                      props: we.fromObject({
                        label:
                          "label" in e.params
                            ? null !== (n = null == s ? void 0 : s.label) &&
                              void 0 !== n
                              ? n
                              : null
                            : e.target.key,
                      }),
                      tag: null == s ? void 0 : s.tag,
                      value: c,
                      valueController: p,
                    });
                  })(r, { document: t, target: e, params: n }),
            null,
          );
        }
        createMonitor_(t, e, n) {
          return this.pluginsMap_.monitors.reduce(
            (i, r) =>
              null != i
                ? i
                : (function (t, e) {
                    var n, i, r;
                    const s = t.accept(e.target.read(), e.params);
                    if (qr(s)) return null;
                    const o = {
                        target: e.target,
                        initialValue: s.initialValue,
                        params: s.params,
                      },
                      a = Ds(e.params, (t) => ({
                        bufferSize: t.optional.number,
                        disabled: t.optional.boolean,
                        hidden: t.optional.boolean,
                        interval: t.optional.number,
                        label: t.optional.string,
                      })),
                      l = t.binding.reader(o),
                      c =
                        null !==
                          (i =
                            null !== (n = null == a ? void 0 : a.bufferSize) &&
                            void 0 !== n
                              ? n
                              : t.binding.defaultBufferSize &&
                                t.binding.defaultBufferSize(s.params)) &&
                        void 0 !== i
                          ? i
                          : 1,
                      p = new Qe({
                        binding: new Sr({ reader: l, target: e.target }),
                        bufferSize: c,
                        ticker: nl(e.document, null == a ? void 0 : a.interval),
                      }),
                      h = t.controller({
                        document: e.document,
                        params: s.params,
                        value: p,
                        viewProps: xn.create({
                          disabled: null == a ? void 0 : a.disabled,
                          hidden: null == a ? void 0 : a.hidden,
                        }),
                      });
                    return (
                      h.viewProps.bindDisabled(p.ticker),
                      h.viewProps.handleDispose(() => {
                        p.ticker.dispose();
                      }),
                      new Ze(e.document, {
                        blade: io(),
                        props: we.fromObject({
                          label:
                            "label" in e.params
                              ? null !== (r = null == a ? void 0 : a.label) &&
                                void 0 !== r
                                ? r
                                : null
                              : e.target.key,
                        }),
                        value: p,
                        valueController: h,
                      })
                    );
                  })(r, { document: t, params: n, target: e }),
            null,
          );
        }
        createBinding(t, e, n) {
          if (qr(e.read()))
            throw new de({
              context: { key: e.key },
              type: "nomatchingcontroller",
            });
          const i = this.createInput_(t, e, n);
          if (i) return i;
          const r = this.createMonitor_(t, e, n);
          if (r) return r;
          throw new de({
            context: { key: e.key },
            type: "nomatchingcontroller",
          });
        }
        createBlade(t, e) {
          const n = this.pluginsMap_.blades.reduce(
            (n, i) =>
              null != n
                ? n
                : (function (t, e) {
                    const n = t.accept(e.params);
                    if (!n) return null;
                    const i = Ds(e.params, (t) => ({
                      disabled: t.optional.boolean,
                      hidden: t.optional.boolean,
                    }));
                    return t.controller({
                      blade: io(),
                      document: e.document,
                      params: Object.assign(Object.assign({}, n.params), {
                        disabled: null == i ? void 0 : i.disabled,
                        hidden: null == i ? void 0 : i.hidden,
                      }),
                      viewProps: xn.create({
                        disabled: null == i ? void 0 : i.disabled,
                        hidden: null == i ? void 0 : i.hidden,
                      }),
                    });
                  })(i, { document: t, params: e }),
            null,
          );
          if (!n)
            throw new de({ type: "nomatchingview", context: { params: e } });
          return n;
        }
        createInputBindingApi_(t) {
          const e = this.pluginsMap_.inputs.reduce((e, n) => {
            var i, r;
            return (
              e ||
              (null !==
                (r =
                  null === (i = n.api) || void 0 === i
                    ? void 0
                    : i.call(n, { controller: t })) && void 0 !== r
                ? r
                : null)
            );
          }, null);
          return this.apiCache_.add(t, null != e ? e : new ze(t));
        }
        createMonitorBindingApi_(t) {
          const e = this.pluginsMap_.monitors.reduce((e, n) => {
            var i, r;
            return (
              e ||
              (null !==
                (r =
                  null === (i = n.api) || void 0 === i
                    ? void 0
                    : i.call(n, { controller: t })) && void 0 !== r
                ? r
                : null)
            );
          }, null);
          return this.apiCache_.add(t, null != e ? e : new ze(t));
        }
        createBindingApi(t) {
          if (this.apiCache_.has(t)) return this.apiCache_.get(t);
          if (Ys(t)) return this.createInputBindingApi_(t);
          if (Js(t)) return this.createMonitorBindingApi_(t);
          throw de.shouldNeverHappen();
        }
        createApi(t) {
          if (this.apiCache_.has(t)) return this.apiCache_.get(t);
          if (
            (function (t) {
              return As(t) && js(t.value);
            })(t)
          )
            return this.createBindingApi(t);
          const e = this.pluginsMap_.blades.reduce(
            (e, n) => (null != e ? e : n.api({ controller: t, pool: this })),
            null,
          );
          if (!e) throw de.shouldNeverHappen();
          return this.apiCache_.add(t, e);
        }
      }),
      (Mr = new Er()),
      (Lr = class extends De {
        constructor(t) {
          (super(t),
            (this.emitter_ = new me()),
            this.controller.value.emitter.on("change", (t) => {
              this.emitter_.emit("change", new Te(this, t.rawValue));
            }));
        }
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get options() {
          return this.controller.valueController.props.get("options");
        }
        set options(t) {
          this.controller.valueController.props.set("options", t);
        }
        get value() {
          return this.controller.value.rawValue;
        }
        set value(t) {
          this.controller.value.rawValue = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
      }),
      (Dr = class extends De {}),
      (Or = class extends De {
        constructor(t) {
          (super(t),
            (this.emitter_ = new me()),
            this.controller.value.emitter.on("change", (t) => {
              this.emitter_.emit("change", new Te(this, t.rawValue));
            }));
        }
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get max() {
          return this.controller.valueController.sliderController.props.get(
            "max",
          );
        }
        set max(t) {
          this.controller.valueController.sliderController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.sliderController.props.get(
            "min",
          );
        }
        set min(t) {
          this.controller.valueController.sliderController.props.set("min", t);
        }
        get value() {
          return this.controller.value.rawValue;
        }
        set value(t) {
          this.controller.value.rawValue = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
      }),
      (Tr = class extends De {
        constructor(t) {
          (super(t),
            (this.emitter_ = new me()),
            this.controller.value.emitter.on("change", (t) => {
              this.emitter_.emit("change", new Te(this, t.rawValue));
            }));
        }
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get formatter() {
          return this.controller.valueController.props.get("formatter");
        }
        set formatter(t) {
          this.controller.valueController.props.set("formatter", t);
        }
        get value() {
          return this.controller.value.rawValue;
        }
        set value(t) {
          this.controller.value.rawValue = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(
              t,
              (t) => {
                n(t);
              },
              { key: e },
            ),
            this
          );
        }
        off(t, e) {
          return (this.emitter_.off(t, e), this);
        }
      }),
      (Ar = {
        id: "list",
        type: "blade",
        core: an,
        accept(t) {
          const e = Ds(t, (t) => ({
            options: t.required.custom(lo),
            value: t.required.raw,
            view: t.required.constant("list"),
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          const e = new Rn(co(t.params.options)),
            n = Jr(t.params.value, { constraint: e }),
            i = new Kn(t.document, {
              props: new we({ options: e.values.value("options") }),
              value: n,
              viewProps: t.viewProps,
            });
          return new We(t.document, {
            blade: t.blade,
            props: we.fromObject({ label: t.params.label }),
            value: n,
            valueController: i,
          });
        },
        api: (t) =>
          t.controller instanceof We &&
          t.controller.valueController instanceof Kn
            ? new Lr(t.controller)
            : null,
      }),
      (jr = class extends fn {
        constructor(t, e) {
          super(t, e);
        }
        get element() {
          return this.controller.view.element;
        }
      }),
      (Ir = class extends wn {
        constructor(t, e) {
          super(t, {
            expanded: e.expanded,
            blade: e.blade,
            props: e.props,
            root: !0,
            viewProps: e.viewProps,
          });
        }
      }),
      (zr = Hs("spr")),
      (Br = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(zr()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("hr");
          (n.classList.add(zr("r")), this.element.appendChild(n));
        }
      }),
      (Ur = class extends Ye {
        constructor(t, e) {
          super(
            Object.assign(Object.assign({}, e), {
              view: new Br(t, { viewProps: e.viewProps }),
            }),
          );
        }
      }),
      (Rr = {
        id: "separator",
        type: "blade",
        core: an,
        accept(t) {
          const e = Ds(t, (t) => ({ view: t.required.constant("separator") }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new Ur(t.document, { blade: t.blade, viewProps: t.viewProps }),
        api: (t) => (t.controller instanceof Ur ? new Dr(t.controller) : null),
      }),
      (Nr = {
        id: "slider",
        type: "blade",
        core: an,
        accept(t) {
          const e = Ds(t, (t) => ({
            max: t.required.number,
            min: t.required.number,
            view: t.required.constant("slider"),
            format: t.optional.function,
            label: t.optional.string,
            value: t.optional.number,
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          var e, n;
          const i = null !== (e = t.params.value) && void 0 !== e ? e : 0,
            r = new _e({ max: t.params.max, min: t.params.min }),
            s = Jr(i, { constraint: r }),
            o = new oi(
              t.document,
              Object.assign(
                Object.assign(
                  {},
                  Co({
                    formatter:
                      null !== (n = t.params.format) && void 0 !== n ? n : ms,
                    keyScale: Jr(1),
                    max: r.values.value("max"),
                    min: r.values.value("min"),
                    pointerScale: Cs(t.params, i),
                  }),
                ),
                { parser: ds, value: s, viewProps: t.viewProps },
              ),
            );
          return new We(t.document, {
            blade: t.blade,
            props: we.fromObject({ label: t.params.label }),
            value: s,
            valueController: o,
          });
        },
        api: (t) =>
          t.controller instanceof We &&
          t.controller.valueController instanceof oi
            ? new Or(t.controller)
            : null,
      }),
      (Fr = {
        id: "text",
        type: "blade",
        core: an,
        accept(t) {
          const e = Ds(t, (t) => ({
            parse: t.required.function,
            value: t.required.raw,
            view: t.required.constant("text"),
            format: t.optional.function,
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          var e;
          const n = Jr(t.params.value),
            i = new Wn(t.document, {
              parser: t.params.parse,
              props: we.fromObject({
                formatter:
                  null !== (e = t.params.format) && void 0 !== e
                    ? e
                    : (t) => String(t),
              }),
              value: n,
              viewProps: t.viewProps,
            });
          return new We(t.document, {
            blade: t.blade,
            props: we.fromObject({ label: t.params.label }),
            value: n,
            valueController: i,
          });
        },
        api: (t) =>
          t.controller instanceof We &&
          t.controller.valueController instanceof Wn
            ? new Tr(t.controller)
            : null,
      }),
      (Kr = class extends jr {
        constructor(t) {
          var e, n;
          const i = null != t ? t : {},
            r = null !== (e = i.document) && void 0 !== e ? e : Bs(),
            s = (function () {
              const t = new Vr(Mr);
              return (
                [
                  ir,
                  or,
                  cr,
                  pr,
                  Yi,
                  Fi,
                  Ni,
                  Ri,
                  hi,
                  br,
                  Pr,
                  Cr,
                  ln,
                  _n,
                  jn,
                ].forEach((e) => {
                  t.register("core", e);
                }),
                t
              );
            })();
          (super(
            new Ir(r, {
              expanded: i.expanded,
              blade: io(),
              props: we.fromObject({ title: i.title }),
              viewProps: xn.create(),
            }),
            s,
          ),
            (this.pool_ = s),
            (this.containerElem_ =
              null !== (n = i.container) && void 0 !== n
                ? n
                : (function (t) {
                    const e = t.createElement("div");
                    return (
                      e.classList.add(Hs("dfw")()),
                      t.body && t.body.appendChild(e),
                      e
                    );
                  })(r)),
            this.containerElem_.appendChild(this.element),
            (this.doc_ = r),
            (this.usesDefaultWrapper_ = !i.container),
            this.setUpDefaultPlugins_());
        }
        get document() {
          if (!this.doc_) throw de.alreadyDisposed();
          return this.doc_;
        }
        dispose() {
          const t = this.containerElem_;
          if (!t) throw de.alreadyDisposed();
          if (this.usesDefaultWrapper_) {
            const e = t.parentElement;
            e && e.removeChild(t);
          }
          ((this.containerElem_ = null), (this.doc_ = null), super.dispose());
        }
        registerPlugin(t) {
          (t.css &&
            (function (t, e, n) {
              if (t.querySelector(`style[data-tp-style=${e}]`)) return;
              const i = t.createElement("style");
              ((i.dataset.tpStyle = e),
                (i.textContent = n),
                t.head.appendChild(i));
            })(this.document, `plugin-${t.id}`, t.css),
            ("plugin" in t
              ? [t.plugin]
              : "plugins" in t
                ? t.plugins
                : []
            ).forEach((e) => {
              this.pool_.register(t.id, e);
            }));
        }
        setUpDefaultPlugins_() {
          this.registerPlugin({
            id: "default",
            css: '.tp-tbiv_b,.tp-coltxtv_ms,.tp-colswv_b,.tp-ckbv_i,.tp-sglv_i,.tp-mllv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-rotv_b,.tp-fldv_b,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--bld-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--cnt-usz);line-height:var(--cnt-usz);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tbpv_c>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-vp))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tbpv_c>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--cnt-usp)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tbpv_c>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tbpv_c>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tbpv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tbpv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tbpv_c>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tbpv_c>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--bld-br);border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tbpv_c .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tbpv_c>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tbpv_c>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--bld-br)}.tp-tbpv_c .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--bld-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);overflow:hidden;padding-left:var(--cnt-hp);padding-right:calc(4px + var(--cnt-usz) + var(--cnt-hp));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-hp) + (var(--cnt-usz) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-vp);padding-top:var(--cnt-vp);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--cnt-usz);line-height:var(--cnt-usz);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-sglv_i,.tp-mllv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--mo-fg);height:var(--cnt-usz);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-sglv_i::-webkit-scrollbar,.tp-mllv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-sglv_i::-webkit-scrollbar-corner,.tp-mllv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-sglv_i::-webkit-scrollbar-thumb,.tp-mllv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-rotv{--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-br: var(--tp-base-border-radius, 6px);--bs-ff: var(--tp-base-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--bld-br: var(--tp-blade-border-radius, 2px);--bld-hp: var(--tp-blade-horizontal-padding, 4px);--bld-vw: var(--tp-blade-value-width, 160px);--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--cnt-hp: var(--tp-container-horizontal-padding, 4px);--cnt-vp: var(--tp-container-vertical-padding, 4px);--cnt-usp: var(--tp-container-unit-spacing, 4px);--cnt-usz: var(--tp-container-unit-size, 20px);--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--bld-br);cursor:pointer;display:block;height:var(--cnt-usz);position:relative;width:var(--cnt-usz)}.tp-ckbv_w svg{display:block;height:16px;inset:0;margin:auto;opacity:0;position:absolute;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--cnt-usz)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--cnt-usp);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--cnt-usp)}.tp-colpv_rgb{display:flex;margin-top:var(--cnt-usp);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-vp);padding-top:calc(var(--cnt-vp) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-hp));position:absolute;right:calc(-1*var(--cnt-hp));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--bld-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--cnt-usz)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{inset:0;position:absolute}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--bld-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;inset:0;position:absolute}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--bld-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{cursor:pointer;display:block;height:var(--cnt-usz);left:0;position:absolute;top:0;width:var(--cnt-usz)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--bld-br);content:"";display:block;inset:0;position:absolute}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--bld-br);color:var(--lbl-fg);cursor:pointer;height:var(--cnt-usz);line-height:var(--cnt-usz);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--cnt-usz)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-hp);padding-right:var(--cnt-hp)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:var(--bld-vw)}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 var(--bld-hp);width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--cnt-usz)*3);line-height:var(--cnt-usz);padding-left:var(--bld-hp);padding-right:var(--bld-hp);resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--cnt-usz);margin-right:4px;position:relative;width:var(--cnt-usz)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--cnt-usp);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-p2dpv{padding-left:calc(var(--cnt-usz) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:var(--bld-vw);padding:var(--cnt-vp) var(--cnt-hp);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--cnt-usz);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin:auto;position:absolute}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin-bottom:auto;margin-top:auto;position:absolute}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--bld-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--cnt-usz) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-hp) + 4px);padding-right:calc(var(--cnt-hp) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);content:"";inset:0 0 2px;pointer-events:none;position:absolute}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);opacity:.5;overflow:hidden;position:relative;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-tbpv_c{padding-bottom:var(--cnt-vp);padding-left:4px;padding-top:var(--cnt-vp)}.tp-txtv{position:relative}.tp-txtv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:calc(var(--bld-hp) - 5px);position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--cnt-usz) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--bld-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--bs-ff);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--cnt-usz) + var(--cnt-hp));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0;transition-delay:0s;transition-duration:0s}.tp-rotv.tp-rotv-not>.tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst.tp-fldv-expanded>.tp-fldv_b{transition-delay:0s;transition-duration:0s}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}',
            plugins: [Ar, Rr, Nr, jn, Fr],
          });
        }
      }),
      new on("4.0.5"));
  }),
  Xh = l({
    ButtonCellApi: () => Yp,
    ButtonGridApi: () => Xp,
    ButtonGridController: () => Jp,
    CubicBezier: () => ih,
    CubicBezierApi: () => th,
    CubicBezierAssembly: () => rh,
    CubicBezierController: () => fh,
    CubicBezierGraphController: () => vh,
    CubicBezierGraphView: () => hh,
    CubicBezierPickerController: () => mh,
    CubicBezierPickerView: () => ch,
    CubicBezierPreviewView: () => dh,
    CubicBezierView: () => ah,
    FpsGraphBladeApi: () => bh,
    FpsGraphController: () => xh,
    FpsView: () => yh,
    Fpswatch: () => wh,
    Interval: () => Eh,
    IntervalAssembly: () => kh,
    IntervalConstraint: () => Sh,
    RadioCellApi: () => jh,
    RadioController: () => Rh,
    RadioGridApi: () => zh,
    RadioGridController: () => Nh,
    RadioView: () => Uh,
    RangeSliderController: () => Oh,
    RangeSliderTextController: () => Th,
    RangeSliderTextView: () => Mh,
    RangeSliderView: () => Dh,
    TpRadioGridChangeEvent: () => Ih,
    css: () => Gh,
    id: () => Hh,
    plugins: () => Yh,
  });
function Jh(t) {
  return null == t;
}
function Qh(t) {
  return null !== t && "object" == typeof t;
}
function Zh(t) {
  return null !== t && "object" == typeof t;
}
function tu(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function eu(t, e) {
  return Array.from(new Set([...Object.keys(t), ...Object.keys(e)])).reduce(
    (n, i) => {
      const r = t[i],
        s = e[i];
      return Zh(r) && Zh(s)
        ? Object.assign(Object.assign({}, n), { [i]: eu(r, s) })
        : Object.assign(Object.assign({}, n), { [i]: i in e ? s : r });
    },
    {},
  );
}
function nu(t, e) {
  const n = null == e ? void 0 : e.constraint,
    i = null == e ? void 0 : e.equals;
  return n || i ? new al(t, e) : new ll(t);
}
function iu(t) {
  return (e, n) => {
    for (let i = 0; i < t.length; i++) {
      const r = t[i](e, n);
      if ("" !== r) return r;
    }
    return "";
  };
}
function ru(t, e) {
  var n;
  const i = t.substr(e).match(/^\s+/);
  return null !== (n = i && i[0]) && void 0 !== n ? n : "";
}
function su(t, e) {
  var n;
  const i = t.substr(e).match(/^[0-9]+/);
  return null !== (n = i && i[0]) && void 0 !== n ? n : "";
}
function ou(t, e) {
  const n = t.substr(e, 1);
  if (((e += 1), "e" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    const n = su(t, e);
    if ("" !== n) return n;
    const i = t.substr(e, 1);
    if ("-" !== i && "+" !== i) return "";
    const r = su(t, (e += 1));
    return "" === r ? "" : i + r;
  })(t, e);
  return "" === i ? "" : n + i;
}
function au(t, e) {
  const n = t.substr(e, 1);
  if ("0" === n) return n;
  const i = (function (t, e) {
    const n = t.substr(e, 1);
    return n.match(/^[1-9]$/) ? n : "";
  })(t, e);
  return ((e += i.length), "" === i ? "" : i + su(t, e));
}
function lu(t, e) {
  const n = au(t, e);
  if (((e += n.length), "" === n)) return "";
  const i = t.substr(e, 1);
  if (((e += i.length), "." !== i)) return "";
  const r = su(t, e);
  return n + i + r + ou(t, (e += r.length));
}
function cu(t, e) {
  const n = t.substr(e, 1);
  if (((e += n.length), "." !== n)) return "";
  const i = su(t, e);
  return ((e += i.length), "" === i ? "" : n + i + ou(t, e));
}
function pu(t, e) {
  const n = au(t, e);
  return ((e += n.length), "" === n ? "" : n + ou(t, e));
}
function hu(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0b" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[01]+/);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function uu(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0o" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[0-7]+/);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function du(t, e) {
  const n = t.substr(e, 2);
  if (((e += n.length), "0x" !== n.toLowerCase())) return "";
  const i = (function (t, e) {
    var n;
    const i = t.substr(e).match(/^[0-9a-f]+/i);
    return null !== (n = i && i[0]) && void 0 !== n ? n : "";
  })(t, e);
  return "" === i ? "" : n + i;
}
function vu(t, e) {
  var n;
  return null !==
    (n = (function (t, e) {
      const n = _l(t, e);
      return (
        (e += n.length),
        "" === n ? null : { evaluable: new vl(n), cursor: e }
      );
    })(t, e)) && void 0 !== n
    ? n
    : (function (t, e) {
        const n = t.substr(e, 1);
        if (((e += n.length), "(" !== n)) return null;
        const i = gu(t, e);
        if (!i) return null;
        ((e = i.cursor), (e += ru(t, e).length));
        const r = t.substr(e, 1);
        return (
          (e += r.length),
          ")" !== r ? null : { evaluable: i.evaluable, cursor: e }
        );
      })(t, e);
}
function mu(t, e) {
  const n = vu(t, e);
  if (n) return n;
  const i = t.substr(e, 1);
  if (((e += i.length), "+" !== i && "-" !== i && "~" !== i)) return null;
  const r = mu(t, e);
  return r
    ? { cursor: (e = r.cursor), evaluable: new bl(i, r.evaluable) }
    : null;
}
function fu(t, e, n) {
  n += ru(e, n).length;
  const i = t.filter((t) => e.startsWith(t, n))[0];
  return i
    ? ((n += i.length), { cursor: (n += ru(e, n).length), operator: i })
    : null;
}
function gu(t, e) {
  return ((e += ru(t, e).length), yl(t, e));
}
function bu(t) {
  var e;
  const n = (function (t) {
    const e = gu(t, 0);
    return e
      ? e.cursor + ru(t, e.cursor).length !== t.length
        ? null
        : e.evaluable
      : null;
  })(t);
  return null !== (e = null == n ? void 0 : n.evaluate()) && void 0 !== e
    ? e
    : null;
}
function wu(t) {
  if ("number" == typeof t) return t;
  if ("string" == typeof t) {
    const e = bu(t);
    if (!Jh(e)) return e;
  }
  return 0;
}
function _u(t) {
  return (e) => e.toFixed(Math.max(Math.min(t, 20), 0));
}
function yu(t, e, n, i, r) {
  return i + ((t - e) / (n - e)) * (r - i);
}
function xu(t) {
  return String(t.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
}
function Cu(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function Pu(t, e) {
  return ((t % e) + e) % e;
}
function Eu(t, e) {
  return Jh(t.step) ? Math.max(xu(e), 2) : xu(t.step);
}
function ku(t) {
  var e;
  return null !== (e = t.step) && void 0 !== e ? e : 1;
}
function Su(t, e) {
  var n;
  const i = Math.abs(null !== (n = t.step) && void 0 !== n ? n : e);
  return 0 === i ? 0.1 : Math.pow(10, Math.floor(Math.log10(i)) - 1);
}
function Vu(t, e) {
  return Jh(t.step) ? null : new dl(t.step, e);
}
function Mu(t) {
  return Jh(t.max) || Jh(t.min)
    ? Jh(t.max) && Jh(t.min)
      ? null
      : new ul({ max: t.max, min: t.min })
    : new hl({ max: t.max, min: t.min });
}
function Lu(t, e) {
  var n, i, r;
  return {
    formatter: null !== (n = t.format) && void 0 !== n ? n : _u(Eu(t, e)),
    keyScale: null !== (i = t.keyScale) && void 0 !== i ? i : ku(t),
    pointerScale: null !== (r = t.pointerScale) && void 0 !== r ? r : Su(t, e),
  };
}
function Du(t) {
  return {
    format: t.optional.function,
    keyScale: t.optional.number,
    max: t.optional.number,
    min: t.optional.number,
    pointerScale: t.optional.number,
    step: t.optional.number,
  };
}
function Ou(t) {
  return {
    constraint: t.constraint,
    textProps: pl.fromObject(Lu(t.params, t.initialValue)),
  };
}
function Tu(t) {
  return (e) => (n) => {
    if (!e && void 0 === n) return { succeeded: !1, value: void 0 };
    if (e && void 0 === n) return { succeeded: !0, value: void 0 };
    const i = t(n);
    return void 0 !== i
      ? { succeeded: !0, value: i }
      : { succeeded: !1, value: void 0 };
  };
}
function Au(t) {
  return {
    custom: (e) => Tu(e)(t),
    boolean: Tu((t) => ("boolean" == typeof t ? t : void 0))(t),
    number: Tu((t) => ("number" == typeof t ? t : void 0))(t),
    string: Tu((t) => ("string" == typeof t ? t : void 0))(t),
    function: Tu((t) => ("function" == typeof t ? t : void 0))(t),
    constant: (e) => Tu((t) => (t === e ? e : void 0))(t),
    raw: Tu((t) => t)(t),
    object: (e) =>
      Tu((t) => {
        var n;
        if (null !== (n = t) && "object" == typeof n)
          return (function (t, e) {
            return Object.keys(e).reduce((n, i) => {
              if (void 0 === n) return;
              const r = (0, e[i])(t[i]);
              return r.succeeded
                ? Object.assign(Object.assign({}, n), { [i]: r.value })
                : void 0;
            }, {});
          })(t, e);
      })(t),
    array: (e) =>
      Tu((t) => {
        var n;
        if (Array.isArray(t))
          return (
            (n = e),
            t.reduce((t, e) => {
              if (void 0 === t) return;
              const i = n(e);
              return i.succeeded && void 0 !== i.value
                ? [...t, i.value]
                : void 0;
            }, [])
          );
      })(t),
  };
}
function ju(t, e) {
  const n = e(Vl),
    i = Vl.required.object(n)(t);
  return i.succeeded ? i.value : void 0;
}
function Iu(t, e, n, i) {
  if (e && !e(t)) return !1;
  const r = ju(t, n);
  return !!r && i(r);
}
function zu(t, e) {
  var n;
  return eu(
    null !== (n = null == t ? void 0 : t()) && void 0 !== n ? n : {},
    e,
  );
}
function Bu(t) {
  return "value" in t;
}
function Uu(t) {
  if (!Qh(t) || !("binding" in t)) return !1;
  const e = t.binding;
  return !!Qh((n = e)) && "target" in n;
  var n;
}
function Ru(t) {
  t.offsetHeight;
}
function Nu(t) {
  return void 0 !== t.ontouchstart;
}
function Fu(t, e) {
  const n = t.createElementNS(Ml, "svg");
  return ((n.innerHTML = Ll[e]), n);
}
function Ku(t, e, n) {
  t.insertBefore(e, t.children[n]);
}
function $u(t) {
  t.parentElement && t.parentElement.removeChild(t);
}
function qu(t) {
  for (; t.children.length > 0;) t.removeChild(t.children[0]);
}
function Hu(t) {
  return t.relatedTarget
    ? t.relatedTarget
    : "explicitOriginalTarget" in t
      ? t.explicitOriginalTarget
      : null;
}
function Gu(t, e) {
  (t.emitter.on("change", (t) => {
    e(t.rawValue);
  }),
    e(t.rawValue));
}
function Yu(t, e, n) {
  Gu(t.value(e), n);
}
function Wu(t) {
  return (e, n) =>
    [Dl, "-", t, "v", e ? `_${e}` : "", n ? `-${n}` : ""].join("");
}
function Xu(t, e) {
  for (; t.length < e;) t.push(void 0);
}
function Ju(t) {
  const e = [];
  return (Xu(e, t), e);
}
function Qu(t) {
  const e = t.indexOf(void 0);
  return e < 0 ? t : t.slice(0, e);
}
function Zu(t, e) {
  return (n) => {
    !(function (t, e, n) {
      n ? t.classList.add(e) : t.classList.remove(e);
    })(t, e, n);
  };
}
function td(t, e) {
  Gu(t, (t) => {
    e.textContent = null != t ? t : "";
  });
}
function ed(t) {
  return Object.assign({ core: $l }, t);
}
function nd(t) {
  return "rackController" in t;
}
function id(t) {
  return nd(t) ? t.rackController.rack.bcSet_ : null;
}
function rd() {
  return new pl({ positions: nu([], { equals: tu }) });
}
function sd(t, e) {
  e.style.height = t.styleHeight;
}
function od(t, e) {
  (t.value("expanded").emitter.on("beforechange", () => {
    if ((t.set("completed", !1), Jh(t.get("expandedHeight")))) {
      const n = (function (t, e) {
        let n = 0;
        return (
          (function (t, e) {
            const n = t.style.transition;
            ((t.style.transition = "none"), e(), (t.style.transition = n));
          })(e, () => {
            (t.set("expandedHeight", null),
              t.set("temporaryExpanded", !0),
              Ru(e),
              (n = e.clientHeight),
              t.set("temporaryExpanded", null),
              Ru(e));
          }),
          n
        );
      })(t, e);
      n > 0 && t.set("expandedHeight", n);
    }
    (t.set("shouldFixHeight", !0), Ru(e));
  }),
    t.emitter.on("change", () => {
      sd(t, e);
    }),
    sd(t, e),
    e.addEventListener("transitionend", (e) => {
      "height" === e.propertyName && t.cleanUpTransition();
    }));
}
function ad(t, e) {
  return Zu(t, nc(void 0, e));
}
function ld(t, e) {
  if (t instanceof e) return t;
  if (t instanceof wc) {
    const n = t.constraints.reduce(
      (t, n) => t || (n instanceof e ? n : null),
      null,
    );
    if (n) return n;
  }
  return null;
}
function cd(t) {
  var e;
  const n = Vl;
  return Array.isArray(t)
    ? null ===
        (e = ju({ items: t }, (t) => ({
          items: t.required.array(
            t.required.object({
              text: t.required.string,
              value: t.required.raw,
            }),
          ),
        }))) || void 0 === e
      ? void 0
      : e.items
    : "object" == typeof t
      ? n.required.raw(t).value
      : void 0;
}
function pd(t) {
  if (Array.isArray(t)) return t;
  const e = [];
  return (
    Object.keys(t).forEach((n) => {
      e.push({ text: n, value: t[n] });
    }),
    e
  );
}
function hd(t) {
  return Jh(t) ? null : new _c(pd(t));
}
function ud(t) {
  return "false" !== t && !!t;
}
function dd(t) {
  return (function (t) {
    return String(t);
  })(t);
}
function vd(t) {
  return Lc(t) + "%";
}
function md(t) {
  return String(t);
}
function fd(t) {
  return t;
}
function gd({ primary: t, secondary: e, forward: n, backward: i }) {
  let r = !1;
  function s(t) {
    r || ((r = !0), t(), (r = !1));
  }
  (t.emitter.on("change", (i) => {
    s(() => {
      e.setRawValue(n(t.rawValue, e.rawValue), i.options);
    });
  }),
    e.emitter.on("change", (r) => {
      (s(() => {
        t.setRawValue(i(t.rawValue, e.rawValue), r.options);
      }),
        s(() => {
          e.setRawValue(n(t.rawValue, e.rawValue), r.options);
        }));
    }),
    s(() => {
      e.setRawValue(n(t.rawValue, e.rawValue), { forceEmit: !1, last: !0 });
    }));
}
function bd(t, e) {
  const n = t * (e.altKey ? 0.1 : 1) * (e.shiftKey ? 10 : 1);
  return e.upKey ? +n : e.downKey ? -n : 0;
}
function wd(t) {
  return {
    altKey: t.altKey,
    downKey: "ArrowDown" === t.key,
    shiftKey: t.shiftKey,
    upKey: "ArrowUp" === t.key,
  };
}
function _d(t) {
  return {
    altKey: t.altKey,
    downKey: "ArrowLeft" === t.key,
    shiftKey: t.shiftKey,
    upKey: "ArrowRight" === t.key,
  };
}
function yd(t) {
  return (
    (function (t) {
      return "ArrowUp" === t || "ArrowDown" === t;
    })(t) ||
    "ArrowLeft" === t ||
    "ArrowRight" === t
  );
}
function xd(t, e) {
  var n, i;
  const r = e.ownerDocument.defaultView,
    s = e.getBoundingClientRect();
  return {
    x:
      t.pageX -
      ((null !== (n = r && r.scrollX) && void 0 !== n ? n : 0) + s.left),
    y:
      t.pageY -
      ((null !== (i = r && r.scrollY) && void 0 !== i ? i : 0) + s.top),
  };
}
function Cd(t) {
  return `--${Nc[t]}`;
}
function Pd(t) {
  return Du(t);
}
function Ed(t) {
  if (Zh(t)) return ju(t, Pd);
}
function kd(t, e) {
  if (!t) return;
  const n = [],
    i = Vu(t, e);
  i && n.push(i);
  const r = Mu(t);
  return (r && n.push(r), new wc(n));
}
function Sd(t) {
  if ("inline" === t || "popup" === t) return t;
}
function Vd(t, e) {
  t.write(e);
}
function Md(t, e, n) {
  const i = Cu(t / 255, 0, 1),
    r = Cu(e / 255, 0, 1),
    s = Cu(n / 255, 0, 1),
    o = Math.max(i, r, s),
    a = Math.min(i, r, s),
    l = o - a;
  let c = 0,
    p = 0;
  const h = (a + o) / 2;
  return (
    0 !== l &&
      ((p = l / (1 - Math.abs(o + a - 1))),
      (c = i === o ? (r - s) / l : r === o ? 2 + (s - i) / l : 4 + (i - r) / l),
      (c = c / 6 + (c < 0 ? 1 : 0))),
    [360 * c, 100 * p, 100 * h]
  );
}
function Ld(t, e, n) {
  const i = ((t % 360) + 360) % 360,
    r = Cu(e / 100, 0, 1),
    s = Cu(n / 100, 0, 1),
    o = (1 - Math.abs(2 * s - 1)) * r,
    a = o * (1 - Math.abs(((i / 60) % 2) - 1)),
    l = s - o / 2;
  let c, p, h;
  return (
    ([c, p, h] =
      i >= 0 && i < 60
        ? [o, a, 0]
        : i >= 60 && i < 120
          ? [a, o, 0]
          : i >= 120 && i < 180
            ? [0, o, a]
            : i >= 180 && i < 240
              ? [0, a, o]
              : i >= 240 && i < 300
                ? [a, 0, o]
                : [o, 0, a]),
    [255 * (c + l), 255 * (p + l), 255 * (h + l)]
  );
}
function Dd(t, e, n) {
  const i = Cu(t / 255, 0, 1),
    r = Cu(e / 255, 0, 1),
    s = Cu(n / 255, 0, 1),
    o = Math.max(i, r, s),
    a = o - Math.min(i, r, s);
  let l;
  l =
    0 === a
      ? 0
      : o === i
        ? (((((r - s) / a) % 6) + 6) % 6) * 60
        : o === r
          ? 60 * ((s - i) / a + 2)
          : 60 * ((i - r) / a + 4);
  return [l, 100 * (0 === o ? 0 : a / o), 100 * o];
}
function Od(t, e, n) {
  const i = Pu(t, 360),
    r = Cu(e / 100, 0, 1),
    s = Cu(n / 100, 0, 1),
    o = s * r,
    a = o * (1 - Math.abs(((i / 60) % 2) - 1)),
    l = s - o;
  let c, p, h;
  return (
    ([c, p, h] =
      i >= 0 && i < 60
        ? [o, a, 0]
        : i >= 60 && i < 120
          ? [a, o, 0]
          : i >= 120 && i < 180
            ? [0, o, a]
            : i >= 180 && i < 240
              ? [0, a, o]
              : i >= 240 && i < 300
                ? [a, 0, o]
                : [o, 0, a]),
    [255 * (c + l), 255 * (p + l), 255 * (h + l)]
  );
}
function Td(t, e, n) {
  const i = n + (e * (100 - Math.abs(2 * n - 100))) / 200;
  return [
    t,
    0 !== i ? (e * (100 - Math.abs(2 * n - 100))) / i : 0,
    n + (e * (100 - Math.abs(2 * n - 100))) / 200,
  ];
}
function Ad(t, e, n) {
  const i = 100 - Math.abs((n * (200 - e)) / 100 - 100);
  return [t, 0 !== i ? (e * n) / i : 0, (n * (200 - e)) / 200];
}
function jd(t) {
  return [t[0], t[1], t[2]];
}
function Id(t, e) {
  return [t[0], t[1], t[2], e];
}
function zd(t, e) {
  return [
    "float" === e ? 1 : "rgb" === t ? 255 : 360,
    "float" === e ? 1 : "rgb" === t ? 255 : 100,
    "float" === e ? 1 : "rgb" === t ? 255 : 100,
  ];
}
function Bd(t, e) {
  return t === e ? e : Pu(t, e);
}
function Ud(t, e, n) {
  var i;
  const r = zd(e, n);
  return [
    "rgb" === e ? Cu(t[0], 0, r[0]) : Bd(t[0], r[0]),
    Cu(t[1], 0, r[1]),
    Cu(t[2], 0, r[2]),
    Cu(null !== (i = t[3]) && void 0 !== i ? i : 1, 0, 1),
  ];
}
function Rd(t, e, n, i) {
  const r = zd(e, n),
    s = zd(e, i);
  return t.map((t, e) => (t / r[e]) * s[e]);
}
function Nd(t, e, n) {
  const i = Rd(t, e.mode, e.type, "int");
  return Rd(Yc[e.mode][n.mode](...i), n.mode, "int", n.type);
}
function Fd(t) {
  return "int" === t ? "int" : "float" === t ? "float" : void 0;
}
function Kd(t) {
  return ju(t, (t) => ({
    color: t.optional.object({
      alpha: t.optional.boolean,
      type: t.optional.custom(Fd),
    }),
    expanded: t.optional.boolean,
    picker: t.optional.custom(Sd),
    readonly: t.optional.constant(!1),
  }));
}
function $d(t) {
  return t ? 0.1 : 1;
}
function qd(t) {
  var e;
  return null === (e = t.color) || void 0 === e ? void 0 : e.type;
}
function Hd(t, e, n) {
  return Zc[n](t, e);
}
function Gd(t, e) {
  if (t.type === e) return t;
  if (
    (function (t) {
      return "int" === t.type;
    })(t) &&
    "float" === e
  )
    return (function (t) {
      const e = t.getComponents(),
        n = zd(t.mode, "int");
      return new Qc(
        [
          yu(e[0], 0, n[0], 0, 1),
          yu(e[1], 0, n[1], 0, 1),
          yu(e[2], 0, n[2], 0, 1),
          e[3],
        ],
        t.mode,
      );
    })(t);
  if (
    (function (t) {
      return "float" === t.type;
    })(t) &&
    "int" === e
  )
    return (function (t) {
      const e = t.getComponents(),
        n = zd(t.mode, "int");
      return new Wc(
        [
          Math.round(yu(e[0], 0, 1, 0, n[0])),
          Math.round(yu(e[1], 0, 1, 0, n[1])),
          Math.round(yu(e[2], 0, 1, 0, n[2])),
          e[3],
        ],
        t.mode,
      );
    })(t);
  throw rl.shouldNeverHappen();
}
function Yd(t, e) {
  const n = t.match(/^(.+)%$/);
  return n
    ? Math.min(0.01 * parseFloat(n[1]) * e, e)
    : Math.min(parseFloat(t), e);
}
function Wd(t) {
  const e = t.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
  if (!e) return parseFloat(t);
  const n = parseFloat(e[1]),
    i = e[2];
  return tp[i](n);
}
function Xd(t) {
  const e = t.match(
    /^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Yd(e[1], 255), Yd(e[2], 255), Yd(e[3], 255)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function Jd(t) {
  const e = Xd(t);
  return e ? new Wc(e, "rgb") : null;
}
function Qd(t) {
  const e = t.match(
    /^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Yd(e[1], 255), Yd(e[2], 255), Yd(e[3], 255), Yd(e[4], 1)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function Zd(t) {
  const e = Qd(t);
  return e ? new Wc(e, "rgb") : null;
}
function tv(t) {
  const e = t.match(
    /^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Wd(e[1]), Yd(e[2], 100), Yd(e[3], 100)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function ev(t) {
  const e = tv(t);
  return e ? new Wc(e, "hsl") : null;
}
function nv(t) {
  const e = t.match(
    /^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/,
  );
  if (!e) return null;
  const n = [Wd(e[1]), Yd(e[2], 100), Yd(e[3], 100), Yd(e[4], 1)];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function iv(t) {
  const e = nv(t);
  return e ? new Wc(e, "hsl") : null;
}
function rv(t) {
  const e = t.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (e)
    return [
      parseInt(e[1] + e[1], 16),
      parseInt(e[2] + e[2], 16),
      parseInt(e[3] + e[3], 16),
    ];
  const n = t.match(
    /^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  return n
    ? [parseInt(n[1], 16), parseInt(n[2], 16), parseInt(n[3], 16)]
    : null;
}
function sv(t) {
  const e = rv(t);
  return e ? new Wc(e, "rgb") : null;
}
function ov(t) {
  const e = t.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
  if (e)
    return [
      parseInt(e[1] + e[1], 16),
      parseInt(e[2] + e[2], 16),
      parseInt(e[3] + e[3], 16),
      yu(parseInt(e[4] + e[4], 16), 0, 255, 0, 1),
    ];
  const n = t.match(
    /^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/,
  );
  return n
    ? [
        parseInt(n[1], 16),
        parseInt(n[2], 16),
        parseInt(n[3], 16),
        yu(parseInt(n[4], 16), 0, 255, 0, 1),
      ]
    : null;
}
function av(t) {
  const e = ov(t);
  return e ? new Wc(e, "rgb") : null;
}
function lv(t) {
  const e = t.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!e) return null;
  const n = [parseFloat(e[1]), parseFloat(e[2]), parseFloat(e[3])];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) ? null : n;
}
function cv(t) {
  return (e) => {
    const n = lv(e);
    return n ? Hd(n, "rgb", t) : null;
  };
}
function pv(t) {
  const e = t.match(
    /^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/,
  );
  if (!e) return null;
  const n = [
    parseFloat(e[1]),
    parseFloat(e[2]),
    parseFloat(e[3]),
    parseFloat(e[4]),
  ];
  return isNaN(n[0]) || isNaN(n[1]) || isNaN(n[2]) || isNaN(n[3]) ? null : n;
}
function hv(t) {
  return (e) => {
    const n = pv(e);
    return n ? Hd(n, "rgb", t) : null;
  };
}
function uv(t, e = "int") {
  const n = (function (t) {
    return ep.reduce(
      (e, { parser: n, result: i }) => e || (n(t) ? i : null),
      null,
    );
  })(t);
  return n
    ? "hex" === n.notation && "float" !== e
      ? Object.assign(Object.assign({}, n), { type: "int" })
      : "func" === n.notation
        ? Object.assign(Object.assign({}, n), { type: e })
        : null
    : null;
}
function dv(t) {
  const e = [sv, av, Jd, Zd, ev, iv];
  ("int" === t && e.push(cv("int"), hv("int")),
    "float" === t && e.push(cv("float"), hv("float")));
  const n = (function (t) {
    return (e) => t.reduce((t, n) => (null !== t ? t : n(e)), null);
  })(e);
  return (e) => {
    const i = n(e);
    return i ? Gd(i, t) : null;
  };
}
function vv(t) {
  const e = dv("int");
  if ("string" != typeof t) return Wc.black();
  const n = e(t);
  return null != n ? n : Wc.black();
}
function mv(t) {
  const e = Cu(Math.floor(t), 0, 255).toString(16);
  return 1 === e.length ? `0${e}` : e;
}
function fv(t, e = "#") {
  return `${e}${jd(t.getComponents("rgb")).map(mv).join("")}`;
}
function gv(t, e = "#") {
  const n = t.getComponents("rgb");
  return `${e}${[n[0], n[1], n[2], 255 * n[3]].map(mv).join("")}`;
}
function bv(t) {
  const e = _u(0);
  return `rgb(${jd(Gd(t, "int").getComponents("rgb"))
    .map((t) => e(t))
    .join(", ")})`;
}
function wv(t) {
  const e = _u(2),
    n = _u(0);
  return `rgba(${Gd(t, "int")
    .getComponents("rgb")
    .map((t, i) => (3 === i ? e : n)(t))
    .join(", ")})`;
}
function _v(t) {
  const e = [_u(0), vd, vd];
  return `hsl(${jd(Gd(t, "int").getComponents("hsl"))
    .map((t, n) => e[n](t))
    .join(", ")})`;
}
function yv(t) {
  const e = [_u(0), vd, vd, _u(2)];
  return `hsla(${Gd(t, "int")
    .getComponents("hsl")
    .map((t, n) => e[n](t))
    .join(", ")})`;
}
function xv(t, e) {
  const n = _u("float" === e ? 2 : 0),
    i = ["r", "g", "b"];
  return `{${jd(Gd(t, e).getComponents("rgb"))
    .map((t, e) => `${i[e]}: ${n(t)}`)
    .join(", ")}}`;
}
function Cv(t) {
  return (e) => xv(e, t);
}
function Pv(t, e) {
  const n = _u(2),
    i = _u("float" === e ? 2 : 0),
    r = ["r", "g", "b", "a"];
  return `{${Gd(t, e)
    .getComponents("rgb")
    .map((t, e) => `${r[e]}: ${(3 === e ? n : i)(t)}`)
    .join(", ")}}`;
}
function Ev(t) {
  return (e) => Pv(e, t);
}
function kv(t) {
  return np.reduce((e, n) => {
    return (
      e ||
      ((i = n.format),
      (r = t),
      i.alpha === r.alpha &&
      i.mode === r.mode &&
      i.notation === r.notation &&
      i.type === r.type
        ? n.stringifier
        : null)
    );
    var i, r;
  }, null);
}
function Sv(t, e, n) {
  const i = zd(t, e)[n];
  return new hl({ min: 0, max: i });
}
function Vv(t, e) {
  const n = {
    colorMode: e.colorMode,
    colorType: e.colorType,
    parser: bu,
    viewProps: e.viewProps,
  };
  return [0, 1, 2].map((i) => {
    const r = (function (t, e, n) {
      return new Ac(t, {
        arrayPosition: 0 === n ? "fst" : 2 === n ? "lst" : "mid",
        parser: e.parser,
        props: pl.fromObject({
          formatter: ((i = e.colorType), _u("float" === i ? 2 : 0)),
          keyScale: $d(!1),
          pointerScale: "float" === e.colorType ? 0.01 : 1,
        }),
        value: nu(0, { constraint: Sv(e.colorMode, e.colorType, n) }),
        viewProps: e.viewProps,
      });
      var i;
    })(t, n, i);
    return (
      gd({
        primary: e.value,
        secondary: r.value,
        forward: (t) => Gd(t, e.colorType).getComponents(e.colorMode)[i],
        backward(t, n) {
          const r = e.colorMode,
            s = Gd(t, e.colorType).getComponents(r);
          return ((s[i] = n), Gd(Hd(Id(jd(s), s[3]), r, e.colorType), "int"));
        },
      }),
      r
    );
  });
}
function Mv(t) {
  return jd(t.getComponents("rgb")).reduce(
    (t, e) => (t << 8) | (255 & Math.floor(e)),
    0,
  );
}
function Lv(t) {
  return (
    t
      .getComponents("rgb")
      .reduce(
        (t, e, n) => (t << 8) | (255 & Math.floor(3 === n ? 255 * e : e)),
        0,
      ) >>> 0
  );
}
function Dv(t) {
  return "number" != typeof t
    ? Wc.black()
    : new Wc([((e = t) >> 16) & 255, (e >> 8) & 255, 255 & e], "rgb");
  var e;
}
function Ov(t) {
  return "number" != typeof t
    ? Wc.black()
    : new Wc(
        [
          ((e = t) >> 24) & 255,
          (e >> 16) & 255,
          (e >> 8) & 255,
          yu(255 & e, 0, 255, 0, 1),
        ],
        "rgb",
      );
  var e;
}
function Tv(t, e) {
  return "object" == typeof t && !Jh(t) && e in t && "number" == typeof t[e];
}
function Av(t) {
  return Tv(t, "r") && Tv(t, "g") && Tv(t, "b");
}
function jv(t) {
  return Av(t) && Tv(t, "a");
}
function Iv(t) {
  return Av(t);
}
function zv(t, e) {
  if (t.mode !== e.mode) return !1;
  if (t.type !== e.type) return !1;
  const n = t.getComponents(),
    i = e.getComponents();
  for (let r = 0; r < n.length; r++) if (n[r] !== i[r]) return !1;
  return !0;
}
function Bv(t) {
  return "a" in t ? [t.r, t.g, t.b, t.a] : [t.r, t.g, t.b];
}
function Uv(t, e) {
  return (n, i) => {
    t
      ? (function (t, e, n) {
          const i = Gd(e, n).toRgbaObject();
          (t.writeProperty("r", i.r),
            t.writeProperty("g", i.g),
            t.writeProperty("b", i.b),
            t.writeProperty("a", i.a));
        })(n, i, e)
      : (function (t, e, n) {
          const i = Gd(e, n).toRgbaObject();
          (t.writeProperty("r", i.r),
            t.writeProperty("g", i.g),
            t.writeProperty("b", i.b));
        })(n, i, e);
  };
}
function Rv(t) {
  var e;
  return !!(null === (e = null == t ? void 0 : t.color) || void 0 === e
    ? void 0
    : e.alpha);
}
function Nv(t) {
  return (e) =>
    Gd(
      (function (t, e) {
        if (!Iv(t)) return Gd(Wc.black(), e);
        if ("int" === e) {
          const e = Bv(t);
          return new Wc(e, "rgb");
        }
        if ("float" === e) {
          const e = Bv(t);
          return new Qc(e, "rgb");
        }
        return Gd(Wc.black(), "int");
      })(e, t),
      "int",
    );
}
function Fv(t, e) {
  return (n) => (t ? Pv(n, e) : xv(n, e));
}
function Kv(t, e, n) {
  return [bd(e[0], _d(t)), bd(e[1], wd(t)) * (n ? 1 : -1)];
}
function $v(t) {
  return Ep.isObject(t) ? new Ep(t.x, t.y) : new Ep();
}
function qv(t, e) {
  (t.writeProperty("x", e.x), t.writeProperty("y", e.y));
}
function Hv(t, e) {
  var n, i;
  if (!Jh(t.min) || !Jh(t.max))
    return Math.max(
      Math.abs(null !== (n = t.min) && void 0 !== n ? n : 0),
      Math.abs(null !== (i = t.max) && void 0 !== i ? i : 0),
    );
  const r = ku(t);
  return Math.max(10 * Math.abs(r), 10 * Math.abs(e));
}
function Gv(t, e) {
  var n, i;
  const r = Hv(eu(t, null !== (n = t.x) && void 0 !== n ? n : {}), e.x),
    s = Hv(eu(t, null !== (i = t.y) && void 0 !== i ? i : {}), e.y);
  return Math.max(r, s);
}
function Yv(t) {
  if (!("y" in t)) return !1;
  const e = t.y;
  return !!e && "inverted" in e && !!e.inverted;
}
function Wv(t) {
  return Tp.isObject(t) ? new Tp(t.x, t.y, t.z) : new Tp();
}
function Xv(t, e) {
  (t.writeProperty("x", e.x),
    t.writeProperty("y", e.y),
    t.writeProperty("z", e.z));
}
function Jv(t) {
  return jp.isObject(t) ? new jp(t.x, t.y, t.z, t.w) : new jp();
}
function Qv(t, e) {
  (t.writeProperty("x", e.x),
    t.writeProperty("y", e.y),
    t.writeProperty("z", e.z),
    t.writeProperty("w", e.w));
}
function Zv(t) {
  return Jh(t.format) ? _u(2) : t.format;
}
function tm(t) {
  return "graph" === t.view;
}
function em(t, e, n) {
  return t * (1 - n) + e * n;
}
function nm(t, e) {
  let n = 0.25,
    i = 0.5,
    r = -1;
  for (let s = 0; s < eh; s++) {
    const [s, o] = t.curve(i);
    if (
      ((i += n * (s < e ? 1 : -1)), (r = o), (n *= 0.5), Math.abs(e - s) < nh)
    )
      break;
  }
  return r;
}
function im(t) {
  const e = _u(2);
  return `cubic-bezier(${t
    .toObject()
    .map((t) => e(t))
    .join(", ")})`;
}
function rm(t) {
  const e = t.match(
    /^cubic-bezier\s*\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\)$/,
  );
  if (!e) return new ih(...sh);
  const n = [e[1], e[2], e[3], e[4]].reduce((t, e) => {
    if (!t) return null;
    const n = Number(e);
    return isNaN(n) ? null : [...t, n];
  }, []);
  return new ih(...(null != n ? n : sh));
}
function sm(t, e) {
  const n = new MutationObserver((t) => {
      for (const i of t)
        "childList" === i.type &&
          i.addedNodes.forEach((t) => {
            t.contains(t) && (e(), n.disconnect());
          });
    }),
    i = t.ownerDocument;
  n.observe(i.body, { attributes: !0, childList: !0, subtree: !0 });
}
function om(t, e, n, i) {
  const r = n - t,
    s = i - e;
  return Math.sqrt(r * r + s * s);
}
function am(t, e) {
  return 0 === e
    ? new gc()
    : new bc(t, null != e ? e : zp.monitor.defaultInterval);
}
function lm(t) {
  return Eh.isObject(t) ? new Eh(t.min, t.max) : new Eh(0, 0);
}
function cm(t, e) {
  (t.writeProperty("max", e.max), t.writeProperty("min", e.min));
}
function pm(t) {
  return ed({
    id: "input-radiogrid",
    type: "input",
    accept(e, n) {
      if (!t.isType(e)) return null;
      const i = ju(n, (t) => ({
        cells: t.required.function,
        groupName: t.required.string,
        size: t.required.array(t.required.number),
        view: t.required.constant("radiogrid"),
      }));
      return i ? { initialValue: e, params: i } : null;
    },
    binding: t.binding,
    controller: (t) =>
      new Nh(t.document, {
        cellConfig: t.params.cells,
        groupName: t.params.groupName,
        size: t.params.size,
        value: t.value,
      }),
  });
}
var hm,
  um,
  dm,
  vm,
  mm = o(() => {
    ((il = {
      alreadydisposed: () => "View has been already disposed",
      invalidparams: (t) => `Invalid parameters for '${t.name}'`,
      nomatchingcontroller: (t) => `No matching controller for '${t.key}'`,
      nomatchingview: (t) =>
        `No matching view for '${JSON.stringify(t.params)}'`,
      notbindable: () => "Value is not bindable",
      notcompatible: (t) => `Not compatible with  plugin '${t.id}'`,
      propertynotfound: (t) => `Property '${t.name}' not found`,
      shouldneverhappen: () => "This error should never happen",
    }),
      (rl = class t {
        static alreadyDisposed() {
          return new t({ type: "alreadydisposed" });
        }
        static notBindable() {
          return new t({ type: "notbindable" });
        }
        static notCompatible(e, n) {
          return new t({ type: "notcompatible", context: { id: `${e}.${n}` } });
        }
        static propertyNotFound(e) {
          return new t({ type: "propertynotfound", context: { name: e } });
        }
        static shouldNeverHappen() {
          return new t({ type: "shouldneverhappen" });
        }
        constructor(t) {
          var e;
          ((this.message =
            null !== (e = il[t.type](t.context)) && void 0 !== e
              ? e
              : "Unexpected error"),
            (this.name = this.constructor.name),
            (this.stack = new Error(this.message).stack),
            (this.type = t.type));
        }
        toString() {
          return this.message;
        }
      }),
      (sl = class t {
        constructor(t, e) {
          ((this.obj_ = t), (this.key = e));
        }
        static isBindable(t) {
          return null !== t && ("object" == typeof t || "function" == typeof t);
        }
        read() {
          return this.obj_[this.key];
        }
        write(t) {
          this.obj_[this.key] = t;
        }
        writeProperty(e, n) {
          const i = this.read();
          if (!t.isBindable(i)) throw rl.notBindable();
          if (!(e in i)) throw rl.propertyNotFound(e);
          i[e] = n;
        }
      }),
      (ol = class {
        constructor() {
          this.observers_ = {};
        }
        on(t, e) {
          let n = this.observers_[t];
          return (
            n || (n = this.observers_[t] = []),
            n.push({ handler: e }),
            this
          );
        }
        off(t, e) {
          const n = this.observers_[t];
          return (
            n && (this.observers_[t] = n.filter((t) => t.handler !== e)),
            this
          );
        }
        emit(t, e) {
          const n = this.observers_[t];
          n &&
            n.forEach((t) => {
              t.handler(e);
            });
        }
      }),
      (al = class {
        constructor(t, e) {
          var n;
          ((this.constraint_ = null == e ? void 0 : e.constraint),
            (this.equals_ =
              null !== (n = null == e ? void 0 : e.equals) && void 0 !== n
                ? n
                : (t, e) => t === e),
            (this.emitter = new ol()),
            (this.rawValue_ = t));
        }
        get constraint() {
          return this.constraint_;
        }
        get rawValue() {
          return this.rawValue_;
        }
        set rawValue(t) {
          this.setRawValue(t, { forceEmit: !1, last: !0 });
        }
        setRawValue(t, e) {
          const n = null != e ? e : { forceEmit: !1, last: !0 },
            i = this.constraint_ ? this.constraint_.constrain(t) : t,
            r = this.rawValue_;
          (this.equals_(r, i) && !n.forceEmit) ||
            (this.emitter.emit("beforechange", { sender: this }),
            (this.rawValue_ = i),
            this.emitter.emit("change", {
              options: n,
              previousRawValue: r,
              rawValue: i,
              sender: this,
            }));
        }
      }),
      (ll = class {
        constructor(t) {
          ((this.emitter = new ol()), (this.value_ = t));
        }
        get rawValue() {
          return this.value_;
        }
        set rawValue(t) {
          this.setRawValue(t, { forceEmit: !1, last: !0 });
        }
        setRawValue(t, e) {
          const n = null != e ? e : { forceEmit: !1, last: !0 },
            i = this.value_;
          (i !== t || n.forceEmit) &&
            (this.emitter.emit("beforechange", { sender: this }),
            (this.value_ = t),
            this.emitter.emit("change", {
              options: n,
              previousRawValue: i,
              rawValue: this.value_,
              sender: this,
            }));
        }
      }),
      (cl = class {
        constructor(t) {
          ((this.emitter = new ol()),
            (this.onValueBeforeChange_ = this.onValueBeforeChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value_ = t),
            this.value_.emitter.on("beforechange", this.onValueBeforeChange_),
            this.value_.emitter.on("change", this.onValueChange_));
        }
        get rawValue() {
          return this.value_.rawValue;
        }
        onValueBeforeChange_(t) {
          this.emitter.emit(
            "beforechange",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
        onValueChange_(t) {
          this.emitter.emit(
            "change",
            Object.assign(Object.assign({}, t), { sender: this }),
          );
        }
      }),
      (pl = class t {
        constructor(t) {
          ((this.emitter = new ol()), (this.valMap_ = t));
          for (const e in this.valMap_)
            this.valMap_[e].emitter.on("change", () => {
              this.emitter.emit("change", { key: e, sender: this });
            });
        }
        static createCore(t) {
          return Object.keys(t).reduce(
            (e, n) => Object.assign(e, { [n]: nu(t[n]) }),
            {},
          );
        }
        static fromObject(e) {
          const n = this.createCore(e);
          return new t(n);
        }
        get(t) {
          return this.valMap_[t].rawValue;
        }
        set(t, e) {
          this.valMap_[t].rawValue = e;
        }
        value(t) {
          return this.valMap_[t];
        }
      }),
      (hl = class {
        constructor(t) {
          this.values = pl.fromObject({ max: t.max, min: t.min });
        }
        constrain(t) {
          const e = this.values.get("max"),
            n = this.values.get("min");
          return Math.min(Math.max(t, n), e);
        }
      }),
      (ul = class {
        constructor(t) {
          this.values = pl.fromObject({ max: t.max, min: t.min });
        }
        constrain(t) {
          const e = this.values.get("max"),
            n = this.values.get("min");
          let i = t;
          return (
            Jh(n) || (i = Math.max(i, n)),
            Jh(e) || (i = Math.min(i, e)),
            i
          );
        }
      }),
      (dl = class {
        constructor(t, e = 0) {
          ((this.step = t), (this.origin = e));
        }
        constrain(t) {
          const e = this.origin % this.step;
          return e + Math.round((t - e) / this.step) * this.step;
        }
      }),
      (vl = class {
        constructor(t) {
          this.text = t;
        }
        evaluate() {
          return Number(this.text);
        }
        toString() {
          return this.text;
        }
      }),
      (ml = {
        "**": (t, e) => Math.pow(t, e),
        "*": (t, e) => t * e,
        "/": (t, e) => t / e,
        "%": (t, e) => t % e,
        "+": (t, e) => t + e,
        "-": (t, e) => t - e,
        "<<": (t, e) => t << e,
        ">>": (t, e) => t >> e,
        ">>>": (t, e) => t >>> e,
        "&": (t, e) => t & e,
        "^": (t, e) => t ^ e,
        "|": (t, e) => t | e,
      }),
      (fl = class {
        constructor(t, e, n) {
          ((this.left = e), (this.operator = t), (this.right = n));
        }
        evaluate() {
          const t = ml[this.operator];
          if (!t)
            throw new Error(`unexpected binary operator: '${this.operator}`);
          return t(this.left.evaluate(), this.right.evaluate());
        }
        toString() {
          return [
            "b(",
            this.left.toString(),
            this.operator,
            this.right.toString(),
            ")",
          ].join(" ");
        }
      }),
      (gl = { "+": (t) => t, "-": (t) => -t, "~": (t) => ~t }),
      (bl = class {
        constructor(t, e) {
          ((this.operator = t), (this.expression = e));
        }
        evaluate() {
          const t = gl[this.operator];
          if (!t)
            throw new Error(`unexpected unary operator: '${this.operator}`);
          return t(this.expression.evaluate());
        }
        toString() {
          return ["u(", this.operator, this.expression.toString(), ")"].join(
            " ",
          );
        }
      }),
      (wl = iu([lu, cu, pu])),
      (_l = iu([iu([hu, uu, du]), wl])),
      (yl = [
        ["**"],
        ["*", "/", "%"],
        ["+", "-"],
        ["<<", ">>>", ">>"],
        ["&"],
        ["^"],
        ["|"],
      ].reduce(
        (t, e) =>
          (function (t, e) {
            return (n, i) => {
              const r = t(n, i);
              if (!r) return null;
              i = r.cursor;
              let s = r.evaluable;
              for (;;) {
                const r = fu(e, n, i);
                if (!r) break;
                i = r.cursor;
                const o = t(n, i);
                if (!o) return null;
                ((i = o.cursor), (s = new fl(r.operator, s, o.evaluable)));
              }
              return s ? { cursor: i, evaluable: s } : null;
            };
          })(t, e),
        mu,
      )),
      (xl = class {
        constructor(t) {
          this.controller = t;
        }
        get element() {
          return this.controller.view.element;
        }
        get disabled() {
          return this.controller.viewProps.get("disabled");
        }
        set disabled(t) {
          this.controller.viewProps.set("disabled", t);
        }
        get hidden() {
          return this.controller.viewProps.get("hidden");
        }
        set hidden(t) {
          this.controller.viewProps.set("hidden", t);
        }
        dispose() {
          this.controller.viewProps.set("disposed", !0);
        }
        importState(t) {
          return this.controller.importState(t);
        }
        exportState() {
          return this.controller.exportState();
        }
      }),
      (Cl = class {
        constructor(t) {
          this.target = t;
        }
      }),
      (Pl = class extends Cl {
        constructor(t, e, n) {
          (super(t), (this.value = e), (this.last = null == n || n));
        }
      }),
      (El = class extends Cl {
        constructor(t, e) {
          (super(t), (this.expanded = e));
        }
      }),
      (kl = class extends Cl {
        constructor(t, e) {
          (super(t), (this.index = e));
        }
      }),
      (Sl = class extends xl {
        constructor(t) {
          (super(t),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.emitter_ = new ol()),
            this.controller.value.emitter.on("change", this.onValueChange_));
        }
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get key() {
          return this.controller.value.binding.target.key;
        }
        get tag() {
          return this.controller.tag;
        }
        set tag(t) {
          this.controller.tag = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(t, (t) => {
              n(t);
            }),
            this
          );
        }
        refresh() {
          this.controller.value.fetch();
        }
        onValueChange_(t) {
          const e = this.controller.value;
          this.emitter_.emit(
            "change",
            new Pl(this, e.binding.target.read(), t.options.last),
          );
        }
      }),
      (Vl = { optional: Au(!0), required: Au(!1) }),
      (Ml = "http://www.w3.org/2000/svg"),
      (Ll = {
        check: '<path d="M2 8l4 4l8 -8"/>',
        dropdown: '<path d="M5 7h6l-3 3 z"/>',
        p2dpad:
          '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>',
      }),
      (Dl = "tp"),
      (Ol = Wu("lbl")),
      (Tl = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Ol()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Ol("l")),
            Yu(e.props, "label", (e) => {
              Jh(e)
                ? this.element.classList.add(Ol(void 0, "nol"))
                : (this.element.classList.remove(Ol(void 0, "nol")),
                  (function (t) {
                    for (; t.childNodes.length > 0;)
                      t.removeChild(t.childNodes[0]);
                  })(n),
                  n.appendChild(
                    (function (t, e) {
                      const n = t.createDocumentFragment();
                      return (
                        e
                          .split("\n")
                          .map((e) => t.createTextNode(e))
                          .forEach((e, i) => {
                            (i > 0 && n.appendChild(t.createElement("br")),
                              n.appendChild(e));
                          }),
                        n
                      );
                    })(t, e),
                  ));
            }),
            this.element.appendChild(n),
            (this.labelElement = n));
          const i = t.createElement("div");
          (i.classList.add(Ol("v")),
            this.element.appendChild(i),
            (this.valueElement = i));
        }
      }),
      (Al = class {
        constructor(t, e) {
          ((this.props = e.props),
            (this.valueController = e.valueController),
            (this.viewProps = e.valueController.viewProps),
            (this.view = new Tl(t, {
              props: e.props,
              viewProps: this.viewProps,
            })),
            this.view.valueElement.appendChild(
              this.valueController.view.element,
            ));
        }
        importProps(t) {
          return Iu(
            t,
            null,
            (t) => ({ label: t.optional.string }),
            (t) => (this.props.set("label", t.label), !0),
          );
        }
        exportProps() {
          return zu(null, { label: this.props.get("label") });
        }
      }),
      (jl = Wu("")),
      (Il = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" }),
      (zl = class {
        constructor(t) {
          ((this.parent_ = null),
            (this.blade = t.blade),
            (this.view = t.view),
            (this.viewProps = t.viewProps));
          const e = this.view.element;
          (this.blade.value("positions").emitter.on("change", () => {
            (["veryfirst", "first", "last", "verylast"].forEach((t) => {
              e.classList.remove(jl(void 0, Il[t]));
            }),
              this.blade.get("positions").forEach((t) => {
                e.classList.add(jl(void 0, Il[t]));
              }));
          }),
            this.viewProps.handleDispose(() => {
              $u(e);
            }));
        }
        get parent() {
          return this.parent_;
        }
        set parent(t) {
          ((this.parent_ = t),
            this.viewProps.set(
              "parent",
              this.parent_ ? this.parent_.viewProps : null,
            ));
        }
        importState(t) {
          return Iu(
            t,
            null,
            (t) => ({
              disabled: t.required.boolean,
              hidden: t.required.boolean,
            }),
            (t) => (this.viewProps.importState(t), !0),
          );
        }
        exportState() {
          return zu(null, Object.assign({}, this.viewProps.exportState()));
        }
      }),
      (Bl = class extends zl {
        constructor(t, e) {
          if (e.value !== e.valueController.value) throw rl.shouldNeverHappen();
          const n = e.valueController.viewProps,
            i = new Al(t, {
              blade: e.blade,
              props: e.props,
              valueController: e.valueController,
            });
          (super(
            Object.assign(Object.assign({}, e), {
              view: new Tl(t, { props: e.props, viewProps: n }),
              viewProps: n,
            }),
          ),
            (this.labelController = i),
            (this.value = e.value),
            (this.valueController = e.valueController),
            this.view.valueElement.appendChild(
              this.valueController.view.element,
            ));
        }
        importState(t) {
          return Iu(
            t,
            (e) => {
              var n, i, r;
              return (
                super.importState(e) &&
                this.labelController.importProps(e) &&
                (null ===
                  (r =
                    null === (i = (n = this.valueController).importProps) ||
                    void 0 === i
                      ? void 0
                      : i.call(n, t)) ||
                  void 0 === r ||
                  r)
              );
            },
            (t) => ({ value: t.optional.raw }),
            (t) => (t.value && (this.value.rawValue = t.value), !0),
          );
        }
        exportState() {
          var t, e, n;
          return zu(
            () => super.exportState(),
            Object.assign(
              Object.assign(
                { value: this.value.rawValue },
                this.labelController.exportProps(),
              ),
              null !==
                (n =
                  null === (e = (t = this.valueController).exportProps) ||
                  void 0 === e
                    ? void 0
                    : e.call(t)) && void 0 !== n
                ? n
                : {},
            ),
          );
        }
      }),
      (Ul = class extends xl {
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get title() {
          var t;
          return null !==
            (t = this.controller.buttonController.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller.buttonController.props.set("title", t);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.controller.buttonController.emitter.on(t, () => {
              n(new Cl(this));
            }),
            this
          );
        }
      }),
      (Rl = Wu("btn")),
      (Nl = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Rl()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("button");
          (n.classList.add(Rl("b")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.buttonElement = n));
          const i = t.createElement("div");
          (i.classList.add(Rl("t")),
            td(e.props.value("title"), i),
            this.buttonElement.appendChild(i));
        }
      }),
      (Fl = class {
        constructor(t, e) {
          ((this.emitter = new ol()),
            (this.onClick_ = this.onClick_.bind(this)),
            (this.props = e.props),
            (this.viewProps = e.viewProps),
            (this.view = new Nl(t, {
              props: this.props,
              viewProps: this.viewProps,
            })),
            this.view.buttonElement.addEventListener("click", this.onClick_));
        }
        importProps(t) {
          return Iu(
            t,
            null,
            (t) => ({ title: t.optional.string }),
            (t) => (this.props.set("title", t.title), !0),
          );
        }
        exportProps() {
          return zu(null, { title: this.props.get("title") });
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }),
      (Kl = class extends zl {
        constructor(t, e) {
          const n = new Fl(t, { props: e.buttonProps, viewProps: e.viewProps }),
            i = new Al(t, {
              blade: e.blade,
              props: e.labelProps,
              valueController: n,
            });
          (super({ blade: e.blade, view: i.view, viewProps: e.viewProps }),
            (this.buttonController = n),
            (this.labelController = i));
        }
        importState(t) {
          return Iu(
            t,
            (t) =>
              super.importState(t) &&
              this.buttonController.importProps(t) &&
              this.labelController.importProps(t),
            () => ({}),
            () => !0,
          );
        }
        exportState() {
          return zu(
            () => super.exportState(),
            Object.assign(
              Object.assign({}, this.buttonController.exportProps()),
              this.labelController.exportProps(),
            ),
          );
        }
      }),
      ($l = new (class {
        constructor(t) {
          const [e, n] = t.split("-"),
            i = e.split(".");
          ((this.major = parseInt(i[0], 10)),
            (this.minor = parseInt(i[1], 10)),
            (this.patch = parseInt(i[2], 10)),
            (this.prerelease = null != n ? n : null));
        }
        toString() {
          const t = [this.major, this.minor, this.patch].join(".");
          return null !== this.prerelease ? [t, this.prerelease].join("-") : t;
        }
      })("2.0.0-beta.2")),
      ed({
        id: "button",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            title: t.required.string,
            view: t.required.constant("button"),
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new Kl(t.document, {
            blade: t.blade,
            buttonProps: pl.fromObject({ title: t.params.title }),
            labelProps: pl.fromObject({ label: t.params.label }),
            viewProps: t.viewProps,
          }),
        api: (t) => (t.controller instanceof Kl ? new Ul(t.controller) : null),
      }),
      (ql = class {
        constructor(t, e) {
          ((this.onRackValueChange_ = this.onRackValueChange_.bind(this)),
            (this.controller_ = t),
            (this.emitter_ = new ol()),
            (this.pool_ = e),
            this.controller_.rack.emitter.on(
              "valuechange",
              this.onRackValueChange_,
            ));
        }
        get children() {
          return this.controller_.rack.children.map((t) =>
            this.pool_.createApi(t),
          );
        }
        addBinding(t, e, n) {
          const i = null != n ? n : {},
            r = this.controller_.element.ownerDocument,
            s = this.pool_.createBinding(
              r,
              (function (t, e) {
                if (!sl.isBindable(t)) throw rl.notBindable();
                return new sl(t, e);
              })(t, e),
              i,
            ),
            o = this.pool_.createBindingApi(s);
          return this.add(o, i.index);
        }
        addFolder(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "folder" }),
            );
          })(this, t);
        }
        addButton(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "button" }),
            );
          })(this, t);
        }
        addTab(t) {
          return (function (t, e) {
            return t.addBlade(
              Object.assign(Object.assign({}, e), { view: "tab" }),
            );
          })(this, t);
        }
        add(t, e) {
          const n = t.controller;
          return (this.controller_.rack.add(n, e), t);
        }
        remove(t) {
          this.controller_.rack.remove(t.controller);
        }
        addBlade(t) {
          const e = this.controller_.element.ownerDocument,
            n = this.pool_.createBlade(e, t),
            i = this.pool_.createApi(n);
          return this.add(i, t.index);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(t, (t) => {
              n(t);
            }),
            this
          );
        }
        refresh() {
          this.children.forEach((t) => {
            var e;
            Qh((e = t)) &&
              "refresh" in e &&
              "function" == typeof e.refresh &&
              t.refresh();
          });
        }
        onRackValueChange_(t) {
          const e = t.bladeController,
            n = this.pool_.createApi(e),
            i = Uu(e.value) ? e.value.binding : null;
          this.emitter_.emit(
            "change",
            new Pl(n, i ? i.target.read() : e.value.rawValue, t.options.last),
          );
        }
      }),
      (Hl = class extends xl {
        constructor(t, e) {
          (super(t), (this.rackApi_ = new ql(t.rackController, e)));
        }
      }),
      (Gl = class extends zl {
        constructor(t) {
          (super({
            blade: t.blade,
            view: t.view,
            viewProps: t.rackController.viewProps,
          }),
            (this.rackController = t.rackController));
        }
        importState(t) {
          return Iu(
            t,
            (t) => super.importState(t),
            (t) => ({ children: t.required.array(t.required.raw) }),
            (t) =>
              this.rackController.rack.children.every((e, n) =>
                e.importState(t.children[n]),
              ),
          );
        }
        exportState() {
          return zu(() => super.exportState(), {
            children: this.rackController.rack.children.map((t) =>
              t.exportState(),
            ),
          });
        }
      }),
      (Yl = class {
        constructor(t) {
          ((this.emitter = new ol()),
            (this.items_ = []),
            (this.cache_ = new Set()),
            (this.onSubListAdd_ = this.onSubListAdd_.bind(this)),
            (this.onSubListRemove_ = this.onSubListRemove_.bind(this)),
            (this.extract_ = t));
        }
        get items() {
          return this.items_;
        }
        allItems() {
          return Array.from(this.cache_);
        }
        find(t) {
          for (const e of this.allItems()) if (t(e)) return e;
          return null;
        }
        includes(t) {
          return this.cache_.has(t);
        }
        add(t, e) {
          if (this.includes(t)) throw rl.shouldNeverHappen();
          const n = void 0 !== e ? e : this.items_.length;
          (this.items_.splice(n, 0, t), this.cache_.add(t));
          const i = this.extract_(t);
          (i &&
            (i.emitter.on("add", this.onSubListAdd_),
            i.emitter.on("remove", this.onSubListRemove_),
            i.allItems().forEach((t) => {
              this.cache_.add(t);
            })),
            this.emitter.emit("add", {
              index: n,
              item: t,
              root: this,
              target: this,
            }));
        }
        remove(t) {
          const e = this.items_.indexOf(t);
          if (e < 0) return;
          (this.items_.splice(e, 1), this.cache_.delete(t));
          const n = this.extract_(t);
          (n &&
            (n.allItems().forEach((t) => {
              this.cache_.delete(t);
            }),
            n.emitter.off("add", this.onSubListAdd_),
            n.emitter.off("remove", this.onSubListRemove_)),
            this.emitter.emit("remove", {
              index: e,
              item: t,
              root: this,
              target: this,
            }));
        }
        onSubListAdd_(t) {
          (this.cache_.add(t.item),
            this.emitter.emit("add", {
              index: t.index,
              item: t.item,
              root: this,
              target: t.target,
            }));
        }
        onSubListRemove_(t) {
          (this.cache_.delete(t.item),
            this.emitter.emit("remove", {
              index: t.index,
              item: t.item,
              root: this,
              target: t.target,
            }));
        }
      }),
      (Wl = class {
        constructor(t) {
          var e, n;
          ((this.emitter = new ol()),
            (this.onBladePositionsChange_ =
              this.onBladePositionsChange_.bind(this)),
            (this.onSetAdd_ = this.onSetAdd_.bind(this)),
            (this.onSetRemove_ = this.onSetRemove_.bind(this)),
            (this.onChildDispose_ = this.onChildDispose_.bind(this)),
            (this.onChildPositionsChange_ =
              this.onChildPositionsChange_.bind(this)),
            (this.onChildValueChange_ = this.onChildValueChange_.bind(this)),
            (this.onChildViewPropsChange_ =
              this.onChildViewPropsChange_.bind(this)),
            (this.onRackLayout_ = this.onRackLayout_.bind(this)),
            (this.onRackValueChange_ = this.onRackValueChange_.bind(this)),
            (this.blade_ = null !== (e = t.blade) && void 0 !== e ? e : null),
            null === (n = this.blade_) ||
              void 0 === n ||
              n
                .value("positions")
                .emitter.on("change", this.onBladePositionsChange_),
            (this.viewProps = t.viewProps),
            (this.bcSet_ = new Yl(id)),
            this.bcSet_.emitter.on("add", this.onSetAdd_),
            this.bcSet_.emitter.on("remove", this.onSetRemove_));
        }
        get children() {
          return this.bcSet_.items;
        }
        add(t, e) {
          var n;
          (null === (n = t.parent) || void 0 === n || n.remove(t),
            (t.parent = this),
            this.bcSet_.add(t, e));
        }
        remove(t) {
          ((t.parent = null), this.bcSet_.remove(t));
        }
        find(t) {
          return this.bcSet_.allItems().filter(t);
        }
        onSetAdd_(t) {
          this.updatePositions_();
          const e = t.target === t.root;
          if (
            (this.emitter.emit("add", {
              bladeController: t.item,
              index: t.index,
              root: e,
              sender: this,
            }),
            !e)
          )
            return;
          const n = t.item;
          if (
            (n.viewProps.emitter.on("change", this.onChildViewPropsChange_),
            n.blade
              .value("positions")
              .emitter.on("change", this.onChildPositionsChange_),
            n.viewProps.handleDispose(this.onChildDispose_),
            Bu(n))
          )
            n.value.emitter.on("change", this.onChildValueChange_);
          else if (nd(n)) {
            const t = n.rackController.rack;
            if (t) {
              const e = t.emitter;
              (e.on("layout", this.onRackLayout_),
                e.on("valuechange", this.onRackValueChange_));
            }
          }
        }
        onSetRemove_(t) {
          this.updatePositions_();
          const e = t.target === t.root;
          if (
            (this.emitter.emit("remove", {
              bladeController: t.item,
              root: e,
              sender: this,
            }),
            !e)
          )
            return;
          const n = t.item;
          if (Bu(n)) n.value.emitter.off("change", this.onChildValueChange_);
          else if (nd(n)) {
            const t = n.rackController.rack;
            if (t) {
              const e = t.emitter;
              (e.off("layout", this.onRackLayout_),
                e.off("valuechange", this.onRackValueChange_));
            }
          }
        }
        updatePositions_() {
          const t = this.bcSet_.items.filter((t) => !t.viewProps.get("hidden")),
            e = t[0],
            n = t[t.length - 1];
          this.bcSet_.items.forEach((t) => {
            const i = [];
            (t === e &&
              (i.push("first"),
              (this.blade_ &&
                !this.blade_.get("positions").includes("veryfirst")) ||
                i.push("veryfirst")),
              t === n &&
                (i.push("last"),
                (this.blade_ &&
                  !this.blade_.get("positions").includes("verylast")) ||
                  i.push("verylast")),
              t.blade.set("positions", i));
          });
        }
        onChildPositionsChange_() {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onChildViewPropsChange_(t) {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onChildDispose_() {
          this.bcSet_.items
            .filter((t) => t.viewProps.get("disposed"))
            .forEach((t) => {
              this.bcSet_.remove(t);
            });
        }
        onChildValueChange_(t) {
          const e = (function (t, e) {
            for (let n = 0; n < t.length; n++) {
              const i = t[n];
              if (Bu(i) && i.value === e) return i;
            }
            return null;
          })(this.find(Bu), t.sender);
          if (!e) throw rl.alreadyDisposed();
          this.emitter.emit("valuechange", {
            bladeController: e,
            options: t.options,
            sender: this,
          });
        }
        onRackLayout_(t) {
          (this.updatePositions_(),
            this.emitter.emit("layout", { sender: this }));
        }
        onRackValueChange_(t) {
          this.emitter.emit("valuechange", {
            bladeController: t.bladeController,
            options: t.options,
            sender: this,
          });
        }
        onBladePositionsChange_() {
          this.updatePositions_();
        }
      }),
      (Xl = class {
        constructor(t) {
          ((this.onRackAdd_ = this.onRackAdd_.bind(this)),
            (this.onRackRemove_ = this.onRackRemove_.bind(this)),
            (this.element = t.element),
            (this.viewProps = t.viewProps));
          const e = new Wl({
            blade: t.root ? void 0 : t.blade,
            viewProps: t.viewProps,
          });
          (e.emitter.on("add", this.onRackAdd_),
            e.emitter.on("remove", this.onRackRemove_),
            (this.rack = e),
            this.viewProps.handleDispose(() => {
              for (let t = this.rack.children.length - 1; t >= 0; t--)
                this.rack.children[t].viewProps.set("disposed", !0);
            }));
        }
        onRackAdd_(t) {
          t.root && Ku(this.element, t.bladeController.view.element, t.index);
        }
        onRackRemove_(t) {
          t.root && $u(t.bladeController.view.element);
        }
      }),
      (Jl = class t extends pl {
        constructor(t) {
          super(t);
        }
        static create(e) {
          const n = {
              completed: !0,
              expanded: e,
              expandedHeight: null,
              shouldFixHeight: !1,
              temporaryExpanded: null,
            },
            i = pl.createCore(n);
          return new t(i);
        }
        get styleExpanded() {
          var t;
          return null !== (t = this.get("temporaryExpanded")) && void 0 !== t
            ? t
            : this.get("expanded");
        }
        get styleHeight() {
          if (!this.styleExpanded) return "0";
          const t = this.get("expandedHeight");
          return this.get("shouldFixHeight") && !Jh(t) ? `${t}px` : "auto";
        }
        bindExpandedClass(t, e) {
          const n = () => {
            this.styleExpanded ? t.classList.add(e) : t.classList.remove(e);
          };
          (Yu(this, "expanded", n), Yu(this, "temporaryExpanded", n));
        }
        cleanUpTransition() {
          (this.set("shouldFixHeight", !1),
            this.set("expandedHeight", null),
            this.set("completed", !0));
        }
      }),
      (Ql = class extends Hl {
        constructor(t, e) {
          (super(t, e),
            (this.emitter_ = new ol()),
            this.controller.foldable
              .value("expanded")
              .emitter.on("change", (t) => {
                this.emitter_.emit("fold", new El(this, t.sender.rawValue));
              }),
            this.rackApi_.on("change", (t) => {
              this.emitter_.emit("change", t);
            }));
        }
        get expanded() {
          return this.controller.foldable.get("expanded");
        }
        set expanded(t) {
          this.controller.foldable.set("expanded", t);
        }
        get title() {
          return this.controller.props.get("title");
        }
        set title(t) {
          this.controller.props.set("title", t);
        }
        get children() {
          return this.rackApi_.children;
        }
        addBinding(t, e, n) {
          return this.rackApi_.addBinding(t, e, n);
        }
        addFolder(t) {
          return this.rackApi_.addFolder(t);
        }
        addButton(t) {
          return this.rackApi_.addButton(t);
        }
        addTab(t) {
          return this.rackApi_.addTab(t);
        }
        add(t, e) {
          return this.rackApi_.add(t, e);
        }
        remove(t) {
          this.rackApi_.remove(t);
        }
        addBlade(t) {
          return this.rackApi_.addBlade(t);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(t, (t) => {
              n(t);
            }),
            this
          );
        }
        refresh() {
          this.rackApi_.refresh();
        }
      }),
      (Zl = Wu("cnt")),
      (tc = class {
        constructor(t, e) {
          var n;
          ((this.className_ = Wu(
            null !== (n = e.viewName) && void 0 !== n ? n : "fld",
          )),
            (this.element = t.createElement("div")),
            this.element.classList.add(this.className_(), Zl()),
            e.viewProps.bindClassModifiers(this.element),
            (this.foldable_ = e.foldable),
            this.foldable_.bindExpandedClass(
              this.element,
              this.className_(void 0, "expanded"),
            ),
            Yu(
              this.foldable_,
              "completed",
              Zu(this.element, this.className_(void 0, "cpl")),
            ));
          const i = t.createElement("button");
          (i.classList.add(this.className_("b")),
            Yu(e.props, "title", (t) => {
              Jh(t)
                ? this.element.classList.add(this.className_(void 0, "not"))
                : this.element.classList.remove(this.className_(void 0, "not"));
            }),
            e.viewProps.bindDisabled(i),
            this.element.appendChild(i),
            (this.buttonElement = i));
          const r = t.createElement("div");
          (r.classList.add(this.className_("i")), this.element.appendChild(r));
          const s = t.createElement("div");
          (s.classList.add(this.className_("t")),
            td(e.props.value("title"), s),
            this.buttonElement.appendChild(s),
            (this.titleElement = s));
          const o = t.createElement("div");
          (o.classList.add(this.className_("m")),
            this.buttonElement.appendChild(o));
          const a = t.createElement("div");
          (a.classList.add(this.className_("c")),
            this.element.appendChild(a),
            (this.containerElement = a));
        }
      }),
      (ec = class extends Gl {
        constructor(t, e) {
          var n;
          const i = Jl.create(null === (n = e.expanded) || void 0 === n || n),
            r = new tc(t, {
              foldable: i,
              props: e.props,
              viewName: e.root ? "rot" : void 0,
              viewProps: e.viewProps,
            });
          (super(
            Object.assign(Object.assign({}, e), {
              rackController: new Xl({
                blade: e.blade,
                element: r.containerElement,
                root: e.root,
                viewProps: e.viewProps,
              }),
              view: r,
            }),
          ),
            (this.onTitleClick_ = this.onTitleClick_.bind(this)),
            (this.props = e.props),
            (this.foldable = i),
            od(this.foldable, this.view.containerElement),
            this.rackController.rack.emitter.on("add", () => {
              this.foldable.cleanUpTransition();
            }),
            this.rackController.rack.emitter.on("remove", () => {
              this.foldable.cleanUpTransition();
            }),
            this.view.buttonElement.addEventListener(
              "click",
              this.onTitleClick_,
            ));
        }
        get document() {
          return this.view.element.ownerDocument;
        }
        importState(t) {
          return Iu(
            t,
            (t) => super.importState(t),
            (t) => ({ expanded: t.required.boolean, title: t.optional.string }),
            (t) => (
              this.foldable.set("expanded", t.expanded),
              this.props.set("title", t.title),
              !0
            ),
          );
        }
        exportState() {
          return zu(() => super.exportState(), {
            expanded: this.foldable.get("expanded"),
            title: this.props.get("title"),
          });
        }
        onTitleClick_() {
          this.foldable.set("expanded", !this.foldable.get("expanded"));
        }
      }),
      ed({
        id: "folder",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            title: t.required.string,
            view: t.required.constant("folder"),
            expanded: t.optional.boolean,
          }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new ec(t.document, {
            blade: t.blade,
            expanded: t.params.expanded,
            props: pl.fromObject({ title: t.params.title }),
            viewProps: t.viewProps,
          }),
        api: (t) =>
          t.controller instanceof ec ? new Ql(t.controller, t.pool) : null,
      }),
      (nc = Wu("")),
      (ic = class t extends pl {
        constructor(t) {
          var e, n;
          (super(t),
            (this.onDisabledChange_ = this.onDisabledChange_.bind(this)),
            (this.onParentChange_ = this.onParentChange_.bind(this)),
            (this.onParentGlobalDisabledChange_ =
              this.onParentGlobalDisabledChange_.bind(this)),
            ([this.globalDisabled_, this.setGlobalDisabled_] =
              ((n = nu(this.getGlobalDisabled_())),
              [
                new cl(n),
                (t, e) => {
                  n.setRawValue(t, e);
                },
              ])),
            this.value("disabled").emitter.on("change", this.onDisabledChange_),
            this.value("parent").emitter.on("change", this.onParentChange_),
            null === (e = this.get("parent")) ||
              void 0 === e ||
              e.globalDisabled.emitter.on(
                "change",
                this.onParentGlobalDisabledChange_,
              ));
        }
        static create(e) {
          var n, i, r;
          const s = null != e ? e : {};
          return new t(
            pl.createCore({
              disabled: null !== (n = s.disabled) && void 0 !== n && n,
              disposed: !1,
              hidden: null !== (i = s.hidden) && void 0 !== i && i,
              parent: null !== (r = s.parent) && void 0 !== r ? r : null,
            }),
          );
        }
        get globalDisabled() {
          return this.globalDisabled_;
        }
        bindClassModifiers(t) {
          (Gu(this.globalDisabled_, ad(t, "disabled")),
            Yu(this, "hidden", ad(t, "hidden")));
        }
        bindDisabled(t) {
          Gu(this.globalDisabled_, (e) => {
            t.disabled = e;
          });
        }
        bindTabIndex(t) {
          Gu(this.globalDisabled_, (e) => {
            t.tabIndex = e ? -1 : 0;
          });
        }
        handleDispose(t) {
          this.value("disposed").emitter.on("change", (e) => {
            e && t();
          });
        }
        importState(t) {
          (this.set("disabled", t.disabled), this.set("hidden", t.hidden));
        }
        exportState() {
          return { disabled: this.get("disabled"), hidden: this.get("hidden") };
        }
        getGlobalDisabled_() {
          const t = this.get("parent");
          return (!!t && t.globalDisabled.rawValue) || this.get("disabled");
        }
        updateGlobalDisabled_() {
          this.setGlobalDisabled_(this.getGlobalDisabled_());
        }
        onDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentGlobalDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentChange_(t) {
          var e;
          const n = t.previousRawValue;
          (null == n ||
            n.globalDisabled.emitter.off(
              "change",
              this.onParentGlobalDisabledChange_,
            ),
            null === (e = this.get("parent")) ||
              void 0 === e ||
              e.globalDisabled.emitter.on(
                "change",
                this.onParentGlobalDisabledChange_,
              ),
            this.updateGlobalDisabled_());
        }
      }),
      (rc = Wu("tbp")),
      (sc = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(rc()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(rc("c")),
            this.element.appendChild(n),
            (this.containerElement = n));
        }
      }),
      (oc = Wu("tbi")),
      (ac = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(oc()),
            e.viewProps.bindClassModifiers(this.element),
            Yu(e.props, "selected", (t) => {
              t
                ? this.element.classList.add(oc(void 0, "sel"))
                : this.element.classList.remove(oc(void 0, "sel"));
            }));
          const n = t.createElement("button");
          (n.classList.add(oc("b")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.buttonElement = n));
          const i = t.createElement("div");
          (i.classList.add(oc("t")),
            td(e.props.value("title"), i),
            this.buttonElement.appendChild(i),
            (this.titleElement = i));
        }
      }),
      (lc = class {
        constructor(t, e) {
          ((this.emitter = new ol()),
            (this.onClick_ = this.onClick_.bind(this)),
            (this.props = e.props),
            (this.viewProps = e.viewProps),
            (this.view = new ac(t, { props: e.props, viewProps: e.viewProps })),
            this.view.buttonElement.addEventListener("click", this.onClick_));
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }),
      (cc = class extends Gl {
        constructor(t, e) {
          const n = new sc(t, { viewProps: e.viewProps });
          (super(
            Object.assign(Object.assign({}, e), {
              rackController: new Xl({
                blade: e.blade,
                element: n.containerElement,
                viewProps: e.viewProps,
              }),
              view: n,
            }),
          ),
            (this.onItemClick_ = this.onItemClick_.bind(this)),
            (this.ic_ = new lc(t, {
              props: e.itemProps,
              viewProps: ic.create(),
            })),
            this.ic_.emitter.on("click", this.onItemClick_),
            (this.props = e.props),
            Yu(this.props, "selected", (t) => {
              (this.itemController.props.set("selected", t),
                this.viewProps.set("hidden", !t));
            }));
        }
        get itemController() {
          return this.ic_;
        }
        importState(t) {
          return Iu(
            t,
            (t) => super.importState(t),
            (t) => ({ selected: t.required.boolean, title: t.required.string }),
            (t) => (
              this.ic_.props.set("selected", t.selected),
              this.ic_.props.set("title", t.title),
              !0
            ),
          );
        }
        exportState() {
          return zu(() => super.exportState(), {
            selected: this.ic_.props.get("selected"),
            title: this.ic_.props.get("title"),
          });
        }
        onItemClick_() {
          this.props.set("selected", !0);
        }
      }),
      (pc = class extends Hl {
        constructor(t, e) {
          (super(t, e),
            (this.emitter_ = new ol()),
            (this.onSelect_ = this.onSelect_.bind(this)),
            (this.pool_ = e),
            this.rackApi_.on("change", (t) => {
              this.emitter_.emit("change", t);
            }),
            this.controller.tab.selectedIndex.emitter.on(
              "change",
              this.onSelect_,
            ));
        }
        get pages() {
          return this.rackApi_.children;
        }
        addPage(t) {
          const e = this.controller.view.element.ownerDocument,
            n = new cc(e, {
              blade: rd(),
              itemProps: pl.fromObject({ selected: !1, title: t.title }),
              props: pl.fromObject({ selected: !1 }),
              viewProps: ic.create(),
            }),
            i = this.pool_.createApi(n);
          return this.rackApi_.add(i, t.index);
        }
        removePage(t) {
          this.rackApi_.remove(this.rackApi_.children[t]);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(t, (t) => {
              n(t);
            }),
            this
          );
        }
        onSelect_(t) {
          this.emitter_.emit("select", new kl(this, t.rawValue));
        }
      }),
      (hc = class extends Hl {
        get title() {
          var t;
          return null !==
            (t = this.controller.itemController.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller.itemController.props.set("title", t);
        }
        get selected() {
          return this.controller.props.get("selected");
        }
        set selected(t) {
          this.controller.props.set("selected", t);
        }
        get children() {
          return this.rackApi_.children;
        }
        addButton(t) {
          return this.rackApi_.addButton(t);
        }
        addFolder(t) {
          return this.rackApi_.addFolder(t);
        }
        addTab(t) {
          return this.rackApi_.addTab(t);
        }
        add(t, e) {
          this.rackApi_.add(t, e);
        }
        remove(t) {
          this.rackApi_.remove(t);
        }
        addBinding(t, e, n) {
          return this.rackApi_.addBinding(t, e, n);
        }
        addBlade(t) {
          return this.rackApi_.addBlade(t);
        }
        refresh() {
          this.rackApi_.refresh();
        }
      }),
      (uc = class {
        constructor() {
          ((this.onItemSelectedChange_ = this.onItemSelectedChange_.bind(this)),
            (this.empty = nu(!0)),
            (this.selectedIndex = nu(-1)),
            (this.items_ = []));
        }
        add(t, e) {
          const n = null != e ? e : this.items_.length;
          (this.items_.splice(n, 0, t),
            t.emitter.on("change", this.onItemSelectedChange_),
            this.keepSelection_());
        }
        remove(t) {
          const e = this.items_.indexOf(t);
          e < 0 ||
            (this.items_.splice(e, 1),
            t.emitter.off("change", this.onItemSelectedChange_),
            this.keepSelection_());
        }
        keepSelection_() {
          if (0 === this.items_.length)
            return (
              (this.selectedIndex.rawValue = -1),
              void (this.empty.rawValue = !0)
            );
          const t = this.items_.findIndex((t) => t.rawValue);
          (t < 0
            ? (this.items_.forEach((t, e) => {
                t.rawValue = 0 === e;
              }),
              (this.selectedIndex.rawValue = 0))
            : (this.items_.forEach((e, n) => {
                e.rawValue = n === t;
              }),
              (this.selectedIndex.rawValue = t)),
            (this.empty.rawValue = !1));
        }
        onItemSelectedChange_(t) {
          if (t.rawValue) {
            const e = this.items_.findIndex((e) => e === t.sender);
            (this.items_.forEach((t, n) => {
              t.rawValue = n === e;
            }),
              (this.selectedIndex.rawValue = e));
          } else this.keepSelection_();
        }
      }),
      (dc = Wu("tab")),
      (vc = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(dc(), Zl()),
            e.viewProps.bindClassModifiers(this.element),
            Gu(e.empty, Zu(this.element, dc(void 0, "nop"))));
          const n = t.createElement("div");
          (n.classList.add(dc("t")),
            this.element.appendChild(n),
            (this.itemsElement = n));
          const i = t.createElement("div");
          (i.classList.add(dc("i")), this.element.appendChild(i));
          const r = t.createElement("div");
          (r.classList.add(dc("c")),
            this.element.appendChild(r),
            (this.contentsElement = r));
        }
      }),
      (mc = class extends Gl {
        constructor(t, e) {
          const n = new uc(),
            i = new vc(t, { empty: n.empty, viewProps: e.viewProps });
          (super({
            blade: e.blade,
            rackController: new Xl({
              blade: e.blade,
              element: i.contentsElement,
              viewProps: e.viewProps,
            }),
            view: i,
          }),
            (this.onRackAdd_ = this.onRackAdd_.bind(this)),
            (this.onRackRemove_ = this.onRackRemove_.bind(this)));
          const r = this.rackController.rack;
          (r.emitter.on("add", this.onRackAdd_),
            r.emitter.on("remove", this.onRackRemove_),
            (this.tab = n));
        }
        add(t, e) {
          this.rackController.rack.add(t, e);
        }
        remove(t) {
          this.rackController.rack.remove(this.rackController.rack.children[t]);
        }
        onRackAdd_(t) {
          if (!t.root) return;
          const e = t.bladeController;
          (Ku(this.view.itemsElement, e.itemController.view.element, t.index),
            e.itemController.viewProps.set("parent", this.viewProps),
            this.tab.add(e.props.value("selected")));
        }
        onRackRemove_(t) {
          if (!t.root) return;
          const e = t.bladeController;
          ($u(e.itemController.view.element),
            e.itemController.viewProps.set("parent", null),
            this.tab.remove(e.props.value("selected")));
        }
      }),
      ed({
        id: "tab",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            pages: t.required.array(
              t.required.object({ title: t.required.string }),
            ),
            view: t.required.constant("tab"),
          }));
          return e && 0 !== e.pages.length ? { params: e } : null;
        },
        controller(t) {
          const e = new mc(t.document, {
            blade: t.blade,
            viewProps: t.viewProps,
          });
          return (
            t.params.pages.forEach((n) => {
              const i = new cc(t.document, {
                blade: rd(),
                itemProps: pl.fromObject({ selected: !1, title: n.title }),
                props: pl.fromObject({ selected: !1 }),
                viewProps: ic.create(),
              });
              e.add(i);
            }),
            e
          );
        },
        api: (t) =>
          t.controller instanceof mc
            ? new pc(t.controller, t.pool)
            : t.controller instanceof cc
              ? new hc(t.controller, t.pool)
              : null,
      }),
      (fc = class extends Sl {
        get options() {
          return this.controller.valueController.props.get("options");
        }
        set options(t) {
          this.controller.valueController.props.set("options", t);
        }
      }),
      (gc = class {
        constructor() {
          ((this.disabled = !1), (this.emitter = new ol()));
        }
        dispose() {}
        tick() {
          this.disabled || this.emitter.emit("tick", { sender: this });
        }
      }),
      (bc = class {
        constructor(t, e) {
          ((this.disabled_ = !1),
            (this.timerId_ = null),
            (this.onTick_ = this.onTick_.bind(this)),
            (this.doc_ = t),
            (this.emitter = new ol()),
            (this.interval_ = e),
            this.setTimer_());
        }
        get disabled() {
          return this.disabled_;
        }
        set disabled(t) {
          ((this.disabled_ = t),
            this.disabled_ ? this.clearTimer_() : this.setTimer_());
        }
        dispose() {
          this.clearTimer_();
        }
        clearTimer_() {
          if (null === this.timerId_) return;
          const t = this.doc_.defaultView;
          (t && t.clearInterval(this.timerId_), (this.timerId_ = null));
        }
        setTimer_() {
          if ((this.clearTimer_(), this.interval_ <= 0)) return;
          const t = this.doc_.defaultView;
          t && (this.timerId_ = t.setInterval(this.onTick_, this.interval_));
        }
        onTick_() {
          this.disabled_ || this.emitter.emit("tick", { sender: this });
        }
      }),
      (wc = class {
        constructor(t) {
          this.constraints = t;
        }
        constrain(t) {
          return this.constraints.reduce((t, e) => e.constrain(t), t);
        }
      }),
      (_c = class {
        constructor(t) {
          this.values = pl.fromObject({ options: t });
        }
        constrain(t) {
          const e = this.values.get("options");
          return 0 === e.length || e.filter((e) => e.value === t).length > 0
            ? t
            : e[0].value;
        }
      }),
      (yc = Wu("lst")),
      (xc = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.props_ = e.props),
            (this.element = t.createElement("div")),
            this.element.classList.add(yc()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("select");
          (n.classList.add(yc("s")),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.selectElement = n));
          const i = t.createElement("div");
          (i.classList.add(yc("m")),
            i.appendChild(Fu(t, "dropdown")),
            this.element.appendChild(i),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value_ = e.value),
            Yu(this.props_, "options", (e) => {
              (qu(this.selectElement),
                e.forEach((e) => {
                  const n = t.createElement("option");
                  ((n.textContent = e.text), this.selectElement.appendChild(n));
                }),
                this.update_());
            }));
        }
        update_() {
          const t = this.props_.get("options").map((t) => t.value);
          this.selectElement.selectedIndex = t.indexOf(this.value_.rawValue);
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Cc = class {
        constructor(t, e) {
          ((this.onSelectChange_ = this.onSelectChange_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new xc(t, {
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.selectElement.addEventListener(
              "change",
              this.onSelectChange_,
            ));
        }
        onSelectChange_(t) {
          const e = t.currentTarget;
          this.value.rawValue =
            this.props.get("options")[e.selectedIndex].value;
        }
        importProps(t) {
          return Iu(
            t,
            null,
            (t) => ({ options: t.required.custom(cd) }),
            (t) => (this.props.set("options", pd(t.options)), !0),
          );
        }
        exportProps() {
          return zu(null, { options: this.props.get("options") });
        }
      }),
      (Pc = Wu("pop")),
      (Ec = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Pc()),
            e.viewProps.bindClassModifiers(this.element),
            Gu(e.shows, Zu(this.element, Pc(void 0, "v"))));
        }
      }),
      (kc = class {
        constructor(t, e) {
          ((this.shows = nu(!1)),
            (this.viewProps = e.viewProps),
            (this.view = new Ec(t, {
              shows: this.shows,
              viewProps: this.viewProps,
            })));
        }
      }),
      (Sc = Wu("txt")),
      (Vc = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(Sc()),
            e.viewProps.bindClassModifiers(this.element),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_));
          const n = t.createElement("input");
          (n.classList.add(Sc("i")),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            e.value.emitter.on("change", this.onChange_),
            (this.value_ = e.value),
            this.refresh());
        }
        refresh() {
          const t = this.props_.get("formatter");
          this.inputElement.value = t(this.value_.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }),
      (Mc = class {
        constructor(t, e) {
          ((this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.parser_ = e.parser),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Vc(t, {
              props: e.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ));
        }
        onInputChange_(t) {
          const e = t.currentTarget.value,
            n = this.parser_(e);
          (Jh(n) || (this.value.rawValue = n), this.view.refresh());
        }
      }),
      (Lc = _u(0)),
      (Dc = class {
        constructor(t) {
          ((this.lastTouch_ = null),
            (this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this)),
            (this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this)),
            (this.onMouseDown_ = this.onMouseDown_.bind(this)),
            (this.onTouchEnd_ = this.onTouchEnd_.bind(this)),
            (this.onTouchMove_ = this.onTouchMove_.bind(this)),
            (this.onTouchStart_ = this.onTouchStart_.bind(this)),
            (this.elem_ = t),
            (this.emitter = new ol()),
            t.addEventListener("touchstart", this.onTouchStart_, {
              passive: !1,
            }),
            t.addEventListener("touchmove", this.onTouchMove_, { passive: !0 }),
            t.addEventListener("touchend", this.onTouchEnd_),
            t.addEventListener("mousedown", this.onMouseDown_));
        }
        computePosition_(t) {
          const e = this.elem_.getBoundingClientRect();
          return {
            bounds: { width: e.width, height: e.height },
            point: t ? { x: t.x, y: t.y } : null,
          };
        }
        onMouseDown_(t) {
          var e;
          (t.preventDefault(),
            null === (e = t.currentTarget) || void 0 === e || e.focus());
          const n = this.elem_.ownerDocument;
          (n.addEventListener("mousemove", this.onDocumentMouseMove_),
            n.addEventListener("mouseup", this.onDocumentMouseUp_),
            this.emitter.emit("down", {
              altKey: t.altKey,
              data: this.computePosition_(xd(t, this.elem_)),
              sender: this,
              shiftKey: t.shiftKey,
            }));
        }
        onDocumentMouseMove_(t) {
          this.emitter.emit("move", {
            altKey: t.altKey,
            data: this.computePosition_(xd(t, this.elem_)),
            sender: this,
            shiftKey: t.shiftKey,
          });
        }
        onDocumentMouseUp_(t) {
          const e = this.elem_.ownerDocument;
          (e.removeEventListener("mousemove", this.onDocumentMouseMove_),
            e.removeEventListener("mouseup", this.onDocumentMouseUp_),
            this.emitter.emit("up", {
              altKey: t.altKey,
              data: this.computePosition_(xd(t, this.elem_)),
              sender: this,
              shiftKey: t.shiftKey,
            }));
        }
        onTouchStart_(t) {
          t.preventDefault();
          const e = t.targetTouches.item(0),
            n = this.elem_.getBoundingClientRect();
          (this.emitter.emit("down", {
            altKey: t.altKey,
            data: this.computePosition_(
              e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          }),
            (this.lastTouch_ = e));
        }
        onTouchMove_(t) {
          const e = t.targetTouches.item(0),
            n = this.elem_.getBoundingClientRect();
          (this.emitter.emit("move", {
            altKey: t.altKey,
            data: this.computePosition_(
              e ? { x: e.clientX - n.left, y: e.clientY - n.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          }),
            (this.lastTouch_ = e));
        }
        onTouchEnd_(t) {
          var e;
          const n =
              null !== (e = t.targetTouches.item(0)) && void 0 !== e
                ? e
                : this.lastTouch_,
            i = this.elem_.getBoundingClientRect();
          this.emitter.emit("up", {
            altKey: t.altKey,
            data: this.computePosition_(
              n ? { x: n.clientX - i.left, y: n.clientY - i.top } : void 0,
            ),
            sender: this,
            shiftKey: t.shiftKey,
          });
        }
      }),
      (Oc = Wu("txt")),
      (Tc = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Oc(), Oc(void 0, "num")),
            e.arrayPosition &&
              this.element.classList.add(Oc(void 0, e.arrayPosition)),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("input");
          (n.classList.add(Oc("i")),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            (this.onDraggingChange_ = this.onDraggingChange_.bind(this)),
            (this.dragging_ = e.dragging),
            this.dragging_.emitter.on("change", this.onDraggingChange_),
            this.element.classList.add(Oc()),
            this.inputElement.classList.add(Oc("i")));
          const i = t.createElement("div");
          (i.classList.add(Oc("k")),
            this.element.appendChild(i),
            (this.knobElement = i));
          const r = t.createElementNS(Ml, "svg");
          (r.classList.add(Oc("g")), this.knobElement.appendChild(r));
          const s = t.createElementNS(Ml, "path");
          (s.classList.add(Oc("gb")),
            r.appendChild(s),
            (this.guideBodyElem_ = s));
          const o = t.createElementNS(Ml, "path");
          (o.classList.add(Oc("gh")),
            r.appendChild(o),
            (this.guideHeadElem_ = o));
          const a = t.createElement("div");
          (a.classList.add(Wu("tt")()),
            this.knobElement.appendChild(a),
            (this.tooltipElem_ = a),
            e.value.emitter.on("change", this.onChange_),
            (this.value = e.value),
            this.refresh());
        }
        onDraggingChange_(t) {
          if (null === t.rawValue)
            return void this.element.classList.remove(Oc(void 0, "drg"));
          this.element.classList.add(Oc(void 0, "drg"));
          const e = t.rawValue / this.props_.get("pointerScale"),
            n = e + (e > 0 ? -1 : e < 0 ? 1 : 0),
            i = Cu(-n, -4, 4);
          (this.guideHeadElem_.setAttributeNS(
            null,
            "d",
            [`M ${n + i},0 L${n},4 L${n + i},8`, `M ${e},-1 L${e},9`].join(" "),
          ),
            this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e},4`));
          const r = this.props_.get("formatter");
          ((this.tooltipElem_.textContent = r(this.value.rawValue)),
            (this.tooltipElem_.style.left = `${e}px`));
        }
        refresh() {
          const t = this.props_.get("formatter");
          this.inputElement.value = t(this.value.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }),
      (Ac = class {
        constructor(t, e) {
          var n;
          ((this.originRawValue_ = 0),
            (this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.onInputKeyDown_ = this.onInputKeyDown_.bind(this)),
            (this.onInputKeyUp_ = this.onInputKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.parser_ = e.parser),
            (this.props = e.props),
            (this.sliderProps_ =
              null !== (n = e.sliderProps) && void 0 !== n ? n : null),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.dragging_ = nu(null)),
            (this.view = new Tc(t, {
              arrayPosition: e.arrayPosition,
              dragging: this.dragging_,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ),
            this.view.inputElement.addEventListener(
              "keydown",
              this.onInputKeyDown_,
            ),
            this.view.inputElement.addEventListener(
              "keyup",
              this.onInputKeyUp_,
            ));
          const i = new Dc(this.view.knobElement);
          (i.emitter.on("down", this.onPointerDown_),
            i.emitter.on("move", this.onPointerMove_),
            i.emitter.on("up", this.onPointerUp_));
        }
        constrainValue_(t) {
          var e, n;
          const i =
              null === (e = this.sliderProps_) || void 0 === e
                ? void 0
                : e.get("min"),
            r =
              null === (n = this.sliderProps_) || void 0 === n
                ? void 0
                : n.get("max");
          let s = t;
          return (
            void 0 !== i && (s = Math.max(s, i)),
            void 0 !== r && (s = Math.min(s, r)),
            s
          );
        }
        onInputChange_(t) {
          const e = t.currentTarget.value,
            n = this.parser_(e);
          (Jh(n) || (this.value.rawValue = this.constrainValue_(n)),
            this.view.refresh());
        }
        onInputKeyDown_(t) {
          const e = bd(this.props.get("keyScale"), wd(t));
          0 !== e &&
            this.value.setRawValue(
              this.constrainValue_(this.value.rawValue + e),
              { forceEmit: !1, last: !1 },
            );
        }
        onInputKeyUp_(t) {
          0 !== bd(this.props.get("keyScale"), wd(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
        onPointerDown_() {
          ((this.originRawValue_ = this.value.rawValue),
            (this.dragging_.rawValue = 0));
        }
        computeDraggingValue_(t) {
          if (!t.point) return null;
          const e = t.point.x - t.bounds.width / 2;
          return this.constrainValue_(
            this.originRawValue_ + e * this.props.get("pointerScale"),
          );
        }
        onPointerMove_(t) {
          const e = this.computeDraggingValue_(t.data);
          null !== e &&
            (this.value.setRawValue(e, { forceEmit: !1, last: !1 }),
            (this.dragging_.rawValue =
              this.value.rawValue - this.originRawValue_));
        }
        onPointerUp_(t) {
          const e = this.computeDraggingValue_(t.data);
          null !== e &&
            (this.value.setRawValue(e, { forceEmit: !0, last: !0 }),
            (this.dragging_.rawValue = null));
        }
      }),
      (jc = Wu("sld")),
      (Ic = class {
        constructor(t, e) {
          ((this.onChange_ = this.onChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(jc()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(jc("t")),
            e.viewProps.bindTabIndex(n),
            this.element.appendChild(n),
            (this.trackElement = n));
          const i = t.createElement("div");
          (i.classList.add(jc("k")),
            this.trackElement.appendChild(i),
            (this.knobElement = i),
            e.value.emitter.on("change", this.onChange_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = Cu(
            yu(
              this.value.rawValue,
              this.props_.get("min"),
              this.props_.get("max"),
              0,
              100,
            ),
            0,
            100,
          );
          this.knobElement.style.width = `${t}%`;
        }
        onChange_() {
          this.update_();
        }
      }),
      (zc = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.props = e.props),
            (this.view = new Ic(t, {
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Dc(this.view.trackElement)),
            this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_),
            this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.trackElement.addEventListener("keydown", this.onKeyDown_),
            this.view.trackElement.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          t.point &&
            this.value.setRawValue(
              yu(
                Cu(t.point.x, 0, t.bounds.width),
                0,
                t.bounds.width,
                this.props.get("min"),
                this.props.get("max"),
              ),
              e,
            );
        }
        onPointerDownOrMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bd(this.props.get("keyScale"), _d(t));
          0 !== e &&
            this.value.setRawValue(this.value.rawValue + e, {
              forceEmit: !1,
              last: !1,
            });
        }
        onKeyUp_(t) {
          0 !== bd(this.props.get("keyScale"), _d(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (Bc = Wu("sldtxt")),
      (Uc = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Bc()));
          const n = t.createElement("div");
          (n.classList.add(Bc("s")),
            (this.sliderView_ = e.sliderView),
            n.appendChild(this.sliderView_.element),
            this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(Bc("t")),
            (this.textView_ = e.textView),
            i.appendChild(this.textView_.element),
            this.element.appendChild(i));
        }
      }),
      (Rc = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.sliderC_ = new zc(t, {
              props: e.sliderProps,
              value: e.value,
              viewProps: this.viewProps,
            })),
            (this.textC_ = new Ac(t, {
              parser: e.parser,
              props: e.textProps,
              sliderProps: e.sliderProps,
              value: e.value,
              viewProps: e.viewProps,
            })),
            (this.view = new Uc(t, {
              sliderView: this.sliderC_.view,
              textView: this.textC_.view,
            })));
        }
        get sliderController() {
          return this.sliderC_;
        }
        get textController() {
          return this.textC_;
        }
        importProps(t) {
          return Iu(
            t,
            null,
            (t) => ({ max: t.required.number, min: t.required.number }),
            (t) => {
              const e = this.sliderC_.props;
              return (e.set("max", t.max), e.set("min", t.min), !0);
            },
          );
        }
        exportProps() {
          const t = this.sliderC_.props;
          return zu(null, { max: t.get("max"), min: t.get("min") });
        }
      }),
      (Nc = { containerUnitSize: "cnt-usz" }),
      (Fc = class {
        constructor(t, e) {
          const n = Wu(e.viewName);
          ((this.element = t.createElement("div")),
            this.element.classList.add(n()),
            e.viewProps.bindClassModifiers(this.element));
        }
      }),
      (Kc = Wu("ckb")),
      ($c = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(Kc()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("label");
          (n.classList.add(Kc("l")), this.element.appendChild(n));
          const i = t.createElement("input");
          (i.classList.add(Kc("i")),
            (i.type = "checkbox"),
            n.appendChild(i),
            (this.inputElement = i),
            e.viewProps.bindDisabled(this.inputElement));
          const r = t.createElement("div");
          (r.classList.add(Kc("w")), n.appendChild(r));
          const s = Fu(t, "check");
          (r.appendChild(s),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          this.inputElement.checked = this.value.rawValue;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (qc = class {
        constructor(t, e) {
          ((this.onInputChange_ = this.onInputChange_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new $c(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.inputElement.addEventListener(
              "change",
              this.onInputChange_,
            ));
        }
        onInputChange_(t) {
          const e = t.currentTarget;
          this.value.rawValue = e.checked;
        }
      }),
      ed({
        id: "input-bool",
        type: "input",
        accept: (t, e) => {
          if ("boolean" != typeof t) return null;
          const n = ju(e, (t) => ({
            options: t.optional.custom(cd),
            readonly: t.optional.constant(!1),
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => ud,
          constraint: (t) =>
            (function (t) {
              const e = [],
                n = hd(t.options);
              return (n && e.push(n), new wc(e));
            })(t.params),
          writer: (t) => Vd,
        },
        controller: (t) => {
          const e = t.document,
            n = t.value,
            i = t.constraint,
            r = i && ld(i, _c);
          return r
            ? new Cc(e, {
                props: new pl({ options: r.values.value("options") }),
                value: n,
                viewProps: t.viewProps,
              })
            : new qc(e, { value: n, viewProps: t.viewProps });
        },
        api: (t) =>
          "boolean" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof Cc
              ? new fc(t.controller)
              : null,
      }),
      (Hc = Wu("col")),
      (Gc = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Hc()),
            e.foldable.bindExpandedClass(this.element, Hc(void 0, "expanded")),
            Yu(e.foldable, "completed", Zu(this.element, Hc(void 0, "cpl"))));
          const n = t.createElement("div");
          (n.classList.add(Hc("h")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(Hc("s")),
            n.appendChild(i),
            (this.swatchElement = i));
          const r = t.createElement("div");
          if (
            (r.classList.add(Hc("t")),
            n.appendChild(r),
            (this.textElement = r),
            "inline" === e.pickerLayout)
          ) {
            const e = t.createElement("div");
            (e.classList.add(Hc("p")),
              this.element.appendChild(e),
              (this.pickerElement = e));
          } else this.pickerElement = null;
        }
      }),
      (Yc = {
        hsl: { hsl: (t, e, n) => [t, e, n], hsv: Td, rgb: Ld },
        hsv: { hsl: Ad, hsv: (t, e, n) => [t, e, n], rgb: Od },
        rgb: { hsl: Md, hsv: Dd, rgb: (t, e, n) => [t, e, n] },
      }),
      (Wc = class t {
        static black() {
          return new t([0, 0, 0], "rgb");
        }
        constructor(t, e) {
          ((this.type = "int"),
            (this.mode = e),
            (this.comps_ = Ud(t, e, this.type)));
        }
        getComponents(t) {
          return Id(
            Nd(
              jd(this.comps_),
              { mode: this.mode, type: this.type },
              { mode: null != t ? t : this.mode, type: this.type },
            ),
            this.comps_[3],
          );
        }
        toRgbaObject() {
          const t = this.getComponents("rgb");
          return { r: t[0], g: t[1], b: t[2], a: t[3] };
        }
      }),
      (Xc = Wu("colp")),
      (Jc = class {
        constructor(t, e) {
          ((this.alphaViews_ = null),
            (this.element = t.createElement("div")),
            this.element.classList.add(Xc()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          n.classList.add(Xc("hsv"));
          const i = t.createElement("div");
          (i.classList.add(Xc("sv")),
            (this.svPaletteView_ = e.svPaletteView),
            i.appendChild(this.svPaletteView_.element),
            n.appendChild(i));
          const r = t.createElement("div");
          (r.classList.add(Xc("h")),
            (this.hPaletteView_ = e.hPaletteView),
            r.appendChild(this.hPaletteView_.element),
            n.appendChild(r),
            this.element.appendChild(n));
          const s = t.createElement("div");
          if (
            (s.classList.add(Xc("rgb")),
            (this.textsView_ = e.textsView),
            s.appendChild(this.textsView_.element),
            this.element.appendChild(s),
            e.alphaViews)
          ) {
            this.alphaViews_ = {
              palette: e.alphaViews.palette,
              text: e.alphaViews.text,
            };
            const n = t.createElement("div");
            n.classList.add(Xc("a"));
            const i = t.createElement("div");
            (i.classList.add(Xc("ap")),
              i.appendChild(this.alphaViews_.palette.element),
              n.appendChild(i));
            const r = t.createElement("div");
            (r.classList.add(Xc("at")),
              r.appendChild(this.alphaViews_.text.element),
              n.appendChild(r),
              this.element.appendChild(n));
          }
        }
        get allFocusableElements() {
          const t = [
            this.svPaletteView_.element,
            this.hPaletteView_.element,
            this.textsView_.modeSelectElement,
            ...this.textsView_.inputViews.map((t) => t.inputElement),
          ];
          return (
            this.alphaViews_ &&
              t.push(
                this.alphaViews_.palette.element,
                this.alphaViews_.text.inputElement,
              ),
            t
          );
        }
      }),
      (Qc = class {
        constructor(t, e) {
          ((this.type = "float"),
            (this.mode = e),
            (this.comps_ = Ud(t, e, this.type)));
        }
        getComponents(t) {
          return Id(
            Nd(
              jd(this.comps_),
              { mode: this.mode, type: this.type },
              { mode: null != t ? t : this.mode, type: this.type },
            ),
            this.comps_[3],
          );
        }
        toRgbaObject() {
          const t = this.getComponents("rgb");
          return { r: t[0], g: t[1], b: t[2], a: t[3] };
        }
      }),
      (Zc = { int: (t, e) => new Wc(t, e), float: (t, e) => new Qc(t, e) }),
      (tp = {
        deg: (t) => t,
        grad: (t) => (360 * t) / 400,
        rad: (t) => (360 * t) / (2 * Math.PI),
        turn: (t) => 360 * t,
      }),
      (ep = [
        { parser: rv, result: { alpha: !1, mode: "rgb", notation: "hex" } },
        { parser: ov, result: { alpha: !0, mode: "rgb", notation: "hex" } },
        { parser: Xd, result: { alpha: !1, mode: "rgb", notation: "func" } },
        { parser: Qd, result: { alpha: !0, mode: "rgb", notation: "func" } },
        { parser: tv, result: { alpha: !1, mode: "hsl", notation: "func" } },
        { parser: nv, result: { alpha: !0, mode: "hsl", notation: "func" } },
        { parser: lv, result: { alpha: !1, mode: "rgb", notation: "object" } },
        { parser: pv, result: { alpha: !0, mode: "rgb", notation: "object" } },
      ]),
      (np = [
        {
          format: { alpha: !1, mode: "rgb", notation: "hex", type: "int" },
          stringifier: fv,
        },
        {
          format: { alpha: !0, mode: "rgb", notation: "hex", type: "int" },
          stringifier: gv,
        },
        {
          format: { alpha: !1, mode: "rgb", notation: "func", type: "int" },
          stringifier: bv,
        },
        {
          format: { alpha: !0, mode: "rgb", notation: "func", type: "int" },
          stringifier: wv,
        },
        {
          format: { alpha: !1, mode: "hsl", notation: "func", type: "int" },
          stringifier: _v,
        },
        {
          format: { alpha: !0, mode: "hsl", notation: "func", type: "int" },
          stringifier: yv,
        },
        ...["int", "float"].reduce(
          (t, e) => [
            ...t,
            {
              format: { alpha: !1, mode: "rgb", notation: "object", type: e },
              stringifier: Cv(e),
            },
            {
              format: { alpha: !0, mode: "rgb", notation: "object", type: e },
              stringifier: Ev(e),
            },
          ],
          [],
        ),
      ]),
      (ip = Wu("apl")),
      (rp = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(ip()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("div");
          (n.classList.add(ip("b")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(ip("c")), n.appendChild(i), (this.colorElem_ = i));
          const r = t.createElement("div");
          (r.classList.add(ip("m")),
            this.element.appendChild(r),
            (this.markerElem_ = r));
          const s = t.createElement("div");
          (s.classList.add(ip("p")),
            this.markerElem_.appendChild(s),
            (this.previewElem_ = s),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue,
            e = t.getComponents("rgb"),
            n = new Wc([e[0], e[1], e[2], 0], "rgb"),
            i = new Wc([e[0], e[1], e[2], 255], "rgb"),
            r = ["to right", wv(n), wv(i)];
          ((this.colorElem_.style.background = `linear-gradient(${r.join(",")})`),
            (this.previewElem_.style.backgroundColor = wv(t)));
          const s = yu(e[3], 0, 1, 0, 100);
          this.markerElem_.style.left = `${s}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (sp = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new rp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Dc(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = t.point.x / t.bounds.width,
            [i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Wc([i, r, s, n], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bd($d(!0), _d(t));
          if (0 === e) return;
          const [n, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Wc([n, i, r, s + e], "hsv"), {
            forceEmit: !1,
            last: !1,
          });
        }
        onKeyUp_(t) {
          0 !== bd($d(!0), _d(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (op = Wu("coltxt")),
      (ap = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(op()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(op("m")),
            (this.modeElem_ = (function (t) {
              const e = t.createElement("select");
              return (
                e.appendChild(
                  [
                    { text: "RGB", value: "rgb" },
                    { text: "HSL", value: "hsl" },
                    { text: "HSV", value: "hsv" },
                    { text: "HEX", value: "hex" },
                  ].reduce((e, n) => {
                    const i = t.createElement("option");
                    return (
                      (i.textContent = n.text),
                      (i.value = n.value),
                      e.appendChild(i),
                      e
                    );
                  }, t.createDocumentFragment()),
                ),
                e
              );
            })(t)),
            this.modeElem_.classList.add(op("ms")),
            n.appendChild(this.modeSelectElement),
            e.viewProps.bindDisabled(this.modeElem_));
          const i = t.createElement("div");
          (i.classList.add(op("mm")),
            i.appendChild(Fu(t, "dropdown")),
            n.appendChild(i),
            this.element.appendChild(n));
          const r = t.createElement("div");
          (r.classList.add(op("w")),
            this.element.appendChild(r),
            (this.inputsElem_ = r),
            (this.inputViews_ = e.inputViews),
            this.applyInputViews_(),
            Gu(e.mode, (t) => {
              this.modeElem_.value = t;
            }));
        }
        get modeSelectElement() {
          return this.modeElem_;
        }
        get inputViews() {
          return this.inputViews_;
        }
        set inputViews(t) {
          ((this.inputViews_ = t), this.applyInputViews_());
        }
        applyInputViews_() {
          qu(this.inputsElem_);
          const t = this.element.ownerDocument;
          this.inputViews_.forEach((e) => {
            const n = t.createElement("div");
            (n.classList.add(op("c")),
              n.appendChild(e.element),
              this.inputsElem_.appendChild(n));
          });
        }
      }),
      (lp = class {
        constructor(t, e) {
          ((this.onModeSelectChange_ = this.onModeSelectChange_.bind(this)),
            (this.colorType_ = e.colorType),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.colorMode = nu(this.value.rawValue.mode)),
            (this.ccs_ = this.createComponentControllers_(t)),
            (this.view = new ap(t, {
              mode: this.colorMode,
              inputViews: [
                this.ccs_[0].view,
                this.ccs_[1].view,
                this.ccs_[2].view,
              ],
              viewProps: this.viewProps,
            })),
            this.view.modeSelectElement.addEventListener(
              "change",
              this.onModeSelectChange_,
            ));
        }
        createComponentControllers_(t) {
          const e = this.colorMode.rawValue;
          return (function (t) {
            return "hex" !== t;
          })(e)
            ? Vv(t, {
                colorMode: e,
                colorType: this.colorType_,
                value: this.value,
                viewProps: this.viewProps,
              })
            : (function (t, e) {
                const n = new Mc(t, {
                  parser: dv("int"),
                  props: pl.fromObject({ formatter: fv }),
                  value: nu(Wc.black()),
                  viewProps: e.viewProps,
                });
                return (
                  gd({
                    primary: e.value,
                    secondary: n.value,
                    forward: (t) => new Wc(jd(t.getComponents()), t.mode),
                    backward: (t, e) =>
                      new Wc(
                        Id(jd(e.getComponents(t.mode)), t.getComponents()[3]),
                        t.mode,
                      ),
                  }),
                  [n]
                );
              })(t, { value: this.value, viewProps: this.viewProps });
        }
        onModeSelectChange_(t) {
          const e = t.currentTarget;
          ((this.colorMode.rawValue = e.value),
            (this.ccs_ = this.createComponentControllers_(
              this.view.element.ownerDocument,
            )),
            (this.view.inputViews = this.ccs_.map((t) => t.view)));
        }
      }),
      (cp = Wu("hpl")),
      (pp = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(cp()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("div");
          (n.classList.add(cp("c")), this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(cp("m")),
            this.element.appendChild(i),
            (this.markerElem_ = i),
            this.update_());
        }
        update_() {
          const [t] = this.value.rawValue.getComponents("hsv");
          this.markerElem_.style.backgroundColor = bv(
            new Wc([t, 100, 100], "hsv"),
          );
          const e = yu(t, 0, 360, 0, 100);
          this.markerElem_.style.left = `${e}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (hp = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new pp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Dc(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = yu(
              Cu(t.point.x, 0, t.bounds.width),
              0,
              t.bounds.width,
              0,
              360,
            ),
            [, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Wc([n, i, r, s], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          const e = bd($d(!1), _d(t));
          if (0 === e) return;
          const [n, i, r, s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Wc([n + e, i, r, s], "hsv"), {
            forceEmit: !1,
            last: !1,
          });
        }
        onKeyUp_(t) {
          0 !== bd($d(!1), _d(t)) &&
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (up = Wu("svp")),
      (dp = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.value = e.value),
            this.value.emitter.on("change", this.onValueChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(up()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("canvas");
          ((n.height = 64),
            (n.width = 64),
            n.classList.add(up("c")),
            this.element.appendChild(n),
            (this.canvasElement = n));
          const i = t.createElement("div");
          (i.classList.add(up("m")),
            this.element.appendChild(i),
            (this.markerElem_ = i),
            this.update_());
        }
        update_() {
          const t = (function (t) {
            const e = t.ownerDocument.defaultView;
            return e && "document" in e
              ? t.getContext("2d", { willReadFrequently: !0 })
              : null;
          })(this.canvasElement);
          if (!t) return;
          const e = this.value.rawValue.getComponents("hsv"),
            n = this.canvasElement.width,
            i = this.canvasElement.height,
            r = t.getImageData(0, 0, n, i),
            s = r.data;
          for (let l = 0; l < i; l++)
            for (let t = 0; t < n; t++) {
              const r = yu(t, 0, n, 0, 100),
                o = yu(l, 0, i, 100, 0),
                a = Od(e[0], r, o),
                c = 4 * (l * n + t);
              ((s[c] = a[0]),
                (s[c + 1] = a[1]),
                (s[c + 2] = a[2]),
                (s[c + 3] = 255));
            }
          t.putImageData(r, 0, 0);
          const o = yu(e[1], 0, 100, 0, 100);
          this.markerElem_.style.left = `${o}%`;
          const a = yu(e[2], 0, 100, 100, 0);
          this.markerElem_.style.top = `${a}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (vp = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new dp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Dc(this.view.element)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = yu(t.point.x, 0, t.bounds.width, 0, 100),
            i = yu(t.point.y, 0, t.bounds.height, 100, 0),
            [r, , , s] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Wc([r, n, i, s], "hsv"), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          yd(t.key) && t.preventDefault();
          const [e, n, i, r] = this.value.rawValue.getComponents("hsv"),
            s = $d(!1),
            o = bd(s, _d(t)),
            a = bd(s, wd(t));
          (0 === o && 0 === a) ||
            this.value.setRawValue(new Wc([e, n + o, i + a, r], "hsv"), {
              forceEmit: !1,
              last: !1,
            });
        }
        onKeyUp_(t) {
          const e = $d(!1),
            n = bd(e, _d(t)),
            i = bd(e, wd(t));
          (0 === n && 0 === i) ||
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (mp = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.hPaletteC_ = new hp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.svPaletteC_ = new vp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.alphaIcs_ = e.supportsAlpha
              ? {
                  palette: new sp(t, {
                    value: this.value,
                    viewProps: this.viewProps,
                  }),
                  text: new Ac(t, {
                    parser: bu,
                    props: pl.fromObject({
                      pointerScale: 0.01,
                      keyScale: 0.1,
                      formatter: _u(2),
                    }),
                    value: nu(0, { constraint: new hl({ min: 0, max: 1 }) }),
                    viewProps: this.viewProps,
                  }),
                }
              : null),
            this.alphaIcs_ &&
              gd({
                primary: this.value,
                secondary: this.alphaIcs_.text.value,
                forward: (t) => t.getComponents()[3],
                backward: (t, e) => {
                  const n = t.getComponents();
                  return ((n[3] = e), new Wc(n, t.mode));
                },
              }),
            (this.textsC_ = new lp(t, {
              colorType: e.colorType,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new Jc(t, {
              alphaViews: this.alphaIcs_
                ? {
                    palette: this.alphaIcs_.palette.view,
                    text: this.alphaIcs_.text.view,
                  }
                : null,
              hPaletteView: this.hPaletteC_.view,
              supportsAlpha: e.supportsAlpha,
              svPaletteView: this.svPaletteC_.view,
              textsView: this.textsC_.view,
              viewProps: this.viewProps,
            })));
        }
        get textsController() {
          return this.textsC_;
        }
      }),
      (fp = Wu("colsw")),
      (gp = class {
        constructor(t, e) {
          ((this.onValueChange_ = this.onValueChange_.bind(this)),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            (this.element = t.createElement("div")),
            this.element.classList.add(fp()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(fp("sw")),
            this.element.appendChild(n),
            (this.swatchElem_ = n));
          const i = t.createElement("button");
          (i.classList.add(fp("b")),
            e.viewProps.bindDisabled(i),
            this.element.appendChild(i),
            (this.buttonElement = i),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue;
          this.swatchElem_.style.backgroundColor = gv(t);
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (bp = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new gp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      (wp = class {
        constructor(t, e) {
          ((this.onButtonBlur_ = this.onButtonBlur_.bind(this)),
            (this.onButtonClick_ = this.onButtonClick_.bind(this)),
            (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
            (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.foldable_ = Jl.create(e.expanded)),
            (this.swatchC_ = new bp(t, {
              value: this.value,
              viewProps: this.viewProps,
            })));
          const n = this.swatchC_.view.buttonElement;
          (n.addEventListener("blur", this.onButtonBlur_),
            n.addEventListener("click", this.onButtonClick_),
            (this.textC_ = new Mc(t, {
              parser: e.parser,
              props: pl.fromObject({ formatter: e.formatter }),
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new Gc(t, {
              foldable: this.foldable_,
              pickerLayout: e.pickerLayout,
            })),
            this.view.swatchElement.appendChild(this.swatchC_.view.element),
            this.view.textElement.appendChild(this.textC_.view.element),
            (this.popC_ =
              "popup" === e.pickerLayout
                ? new kc(t, { viewProps: this.viewProps })
                : null));
          const i = new mp(t, {
            colorType: e.colorType,
            supportsAlpha: e.supportsAlpha,
            value: this.value,
            viewProps: this.viewProps,
          });
          (i.view.allFocusableElements.forEach((t) => {
            (t.addEventListener("blur", this.onPopupChildBlur_),
              t.addEventListener("keydown", this.onPopupChildKeydown_));
          }),
            (this.pickerC_ = i),
            this.popC_
              ? (this.view.element.appendChild(this.popC_.view.element),
                this.popC_.view.element.appendChild(i.view.element),
                gd({
                  primary: this.foldable_.value("expanded"),
                  secondary: this.popC_.shows,
                  forward: (t) => t,
                  backward: (t, e) => e,
                }))
              : this.view.pickerElement &&
                (this.view.pickerElement.appendChild(
                  this.pickerC_.view.element,
                ),
                od(this.foldable_, this.view.pickerElement)));
        }
        get textController() {
          return this.textC_;
        }
        onButtonBlur_(t) {
          if (!this.popC_) return;
          const e = this.view.element,
            n = t.relatedTarget;
          (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
        }
        onButtonClick_() {
          (this.foldable_.set("expanded", !this.foldable_.get("expanded")),
            this.foldable_.get("expanded") &&
              this.pickerC_.view.allFocusableElements[0].focus());
        }
        onPopupChildBlur_(t) {
          if (!this.popC_) return;
          const e = this.popC_.view.element,
            n = Hu(t);
          (n && e.contains(n)) ||
            (n &&
              n === this.swatchC_.view.buttonElement &&
              !Nu(e.ownerDocument)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onPopupChildKeydown_(t) {
          this.popC_
            ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
            : this.view.pickerElement &&
              "Escape" === t.key &&
              this.swatchC_.view.buttonElement.focus();
        }
      }),
      ed({
        id: "input-color-number",
        type: "input",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          if (
            !(function (t) {
              return "color" in t || "color" === t.view;
            })(e)
          )
            return null;
          const n = Kd(e);
          return n
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, n), {
                  supportsAlpha: Rv(e),
                }),
              }
            : null;
        },
        binding: {
          reader: (t) => (t.params.supportsAlpha ? Ov : Dv),
          equals: zv,
          writer: (t) =>
            (function (t) {
              const e = t ? Lv : Mv;
              return (t, n) => {
                Vd(t, e(n));
              };
            })(t.params.supportsAlpha),
        },
        controller: (t) => {
          var e, n, i;
          return new wp(t.document, {
            colorType: "int",
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter:
              ((i = t.params.supportsAlpha),
              i ? (t) => gv(t, "0x") : (t) => fv(t, "0x")),
            parser: dv("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: t.params.supportsAlpha,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      }),
      ed({
        id: "input-color-object",
        type: "input",
        accept: (t, e) => {
          var n;
          if (!Iv(t)) return null;
          const i = Kd(e);
          return i
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, i), {
                  colorType: null !== (n = qd(e)) && void 0 !== n ? n : "int",
                }),
              }
            : null;
        },
        binding: {
          reader: (t) => Nv(t.params.colorType),
          equals: zv,
          writer: (t) => Uv(jv(t.initialValue), t.params.colorType),
        },
        controller: (t) => {
          var e, n;
          const i = jv(t.initialValue);
          return new wp(t.document, {
            colorType: t.params.colorType,
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter: Fv(i, t.params.colorType),
            parser: dv("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: i,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      }),
      ed({
        id: "input-color-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          if ("text" === e.view) return null;
          const n = uv(t, qd(e));
          if (!n) return null;
          const i = kv(n);
          if (!i) return null;
          const r = Kd(e);
          return r
            ? {
                initialValue: t,
                params: Object.assign(Object.assign({}, r), {
                  format: n,
                  stringifier: i,
                }),
              }
            : null;
        },
        binding: {
          reader: () => vv,
          equals: zv,
          writer: (t) => {
            const e = (function (t) {
              const e = kv(t);
              return e
                ? (t, n) => {
                    Vd(t, e(n));
                  }
                : null;
            })(t.params.format);
            if (!e) throw rl.notBindable();
            return e;
          },
        },
        controller: (t) => {
          var e, n;
          return new wp(t.document, {
            colorType: t.params.format.type,
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            formatter: t.params.stringifier,
            parser: dv("int"),
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            supportsAlpha: t.params.format.alpha,
            value: t.value,
            viewProps: t.viewProps,
          });
        },
      }),
      (_p = class {
        constructor(t) {
          ((this.components = t.components), (this.asm_ = t.assembly));
        }
        constrain(t) {
          const e = this.asm_.toComponents(t).map((t, e) => {
            var n, i;
            return null !==
              (i =
                null === (n = this.components[e]) || void 0 === n
                  ? void 0
                  : n.constrain(t)) && void 0 !== i
              ? i
              : t;
          });
          return this.asm_.fromComponents(e);
        }
      }),
      (yp = Wu("pndtxt")),
      (xp = class {
        constructor(t, e) {
          ((this.textViews = e.textViews),
            (this.element = t.createElement("div")),
            this.element.classList.add(yp()),
            this.textViews.forEach((e) => {
              const n = t.createElement("div");
              (n.classList.add(yp("a")),
                n.appendChild(e.element),
                this.element.appendChild(n));
            }));
        }
      }),
      (Cp = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.acs_ = e.axes.map((n, i) =>
              (function (t, e, n) {
                return new Ac(t, {
                  arrayPosition:
                    0 === n ? "fst" : n === e.axes.length - 1 ? "lst" : "mid",
                  parser: e.parser,
                  props: e.axes[n].textProps,
                  value: nu(0, { constraint: e.axes[n].constraint }),
                  viewProps: e.viewProps,
                });
              })(t, e, i),
            )),
            this.acs_.forEach((t, n) => {
              gd({
                primary: this.value,
                secondary: t.value,
                forward: (t) => e.assembly.toComponents(t)[n],
                backward: (t, i) => {
                  const r = e.assembly.toComponents(t);
                  return ((r[n] = i), e.assembly.fromComponents(r));
                },
              });
            }),
            (this.view = new xp(t, {
              textViews: this.acs_.map((t) => t.view),
            })));
        }
        get textControllers() {
          return this.acs_;
        }
      }),
      (Pp = class extends Sl {
        get max() {
          return this.controller.valueController.sliderController.props.get(
            "max",
          );
        }
        set max(t) {
          this.controller.valueController.sliderController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.sliderController.props.get(
            "min",
          );
        }
        set min(t) {
          this.controller.valueController.sliderController.props.set("min", t);
        }
      }),
      ed({
        id: "input-number",
        type: "input",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          const n = ju(e, (t) =>
            Object.assign(Object.assign({}, Du(t)), {
              options: t.optional.custom(cd),
              readonly: t.optional.constant(!1),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => wu,
          constraint: (t) =>
            (function (t, e) {
              const n = [],
                i = Vu(t, e);
              i && n.push(i);
              const r = Mu(t);
              r && n.push(r);
              const s = hd(t.options);
              return (s && n.push(s), new wc(n));
            })(t.params, t.initialValue),
          writer: (t) => Vd,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = n && ld(n, _c);
          if (i)
            return new Cc(t.document, {
              props: new pl({ options: i.values.value("options") }),
              value: e,
              viewProps: t.viewProps,
            });
          const r = Lu(t.params, e.rawValue),
            s = n && ld(n, hl);
          return s
            ? new Rc(
                t.document,
                Object.assign(
                  Object.assign(
                    {},
                    ((o = Object.assign(Object.assign({}, r), {
                      keyScale: nu(r.keyScale),
                      max: s.values.value("max"),
                      min: s.values.value("min"),
                    })),
                    {
                      sliderProps: new pl({
                        keyScale: o.keyScale,
                        max: o.max,
                        min: o.min,
                      }),
                      textProps: new pl({
                        formatter: nu(o.formatter),
                        keyScale: o.keyScale,
                        pointerScale: nu(o.pointerScale),
                      }),
                    }),
                  ),
                  { parser: bu, value: e, viewProps: t.viewProps },
                ),
              )
            : new Ac(t.document, {
                parser: bu,
                props: pl.fromObject(r),
                value: e,
                viewProps: t.viewProps,
              });
          var o;
        },
        api: (t) =>
          "number" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof Rc
              ? new Pp(t.controller)
              : t.controller.valueController instanceof Cc
                ? new fc(t.controller)
                : null,
      }),
      (Ep = class {
        constructor(t = 0, e = 0) {
          ((this.x = t), (this.y = e));
        }
        getComponents() {
          return [this.x, this.y];
        }
        static isObject(t) {
          if (Jh(t)) return !1;
          const e = t.x,
            n = t.y;
          return "number" == typeof e && "number" == typeof n;
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y;
        }
        toObject() {
          return { x: this.x, y: this.y };
        }
      }),
      (kp = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new Ep(...t),
      }),
      (Sp = Wu("p2d")),
      (Vp = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Sp()),
            e.viewProps.bindClassModifiers(this.element),
            Gu(e.expanded, Zu(this.element, Sp(void 0, "expanded"))));
          const n = t.createElement("div");
          (n.classList.add(Sp("h")), this.element.appendChild(n));
          const i = t.createElement("button");
          (i.classList.add(Sp("b")),
            i.appendChild(Fu(t, "p2dpad")),
            e.viewProps.bindDisabled(i),
            n.appendChild(i),
            (this.buttonElement = i));
          const r = t.createElement("div");
          if (
            (r.classList.add(Sp("t")),
            n.appendChild(r),
            (this.textElement = r),
            "inline" === e.pickerLayout)
          ) {
            const e = t.createElement("div");
            (e.classList.add(Sp("p")),
              this.element.appendChild(e),
              (this.pickerElement = e));
          } else this.pickerElement = null;
        }
      }),
      (Mp = Wu("p2dp")),
      (Lp = class {
        constructor(t, e) {
          ((this.onFoldableChange_ = this.onFoldableChange_.bind(this)),
            (this.onPropsChange_ = this.onPropsChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.props_ = e.props),
            this.props_.emitter.on("change", this.onPropsChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Mp()),
            "popup" === e.layout && this.element.classList.add(Mp(void 0, "p")),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(Mp("p")),
            e.viewProps.bindTabIndex(n),
            this.element.appendChild(n),
            (this.padElement = n));
          const i = t.createElementNS(Ml, "svg");
          (i.classList.add(Mp("g")),
            this.padElement.appendChild(i),
            (this.svgElem_ = i));
          const r = t.createElementNS(Ml, "line");
          (r.classList.add(Mp("ax")),
            r.setAttributeNS(null, "x1", "0"),
            r.setAttributeNS(null, "y1", "50%"),
            r.setAttributeNS(null, "x2", "100%"),
            r.setAttributeNS(null, "y2", "50%"),
            this.svgElem_.appendChild(r));
          const s = t.createElementNS(Ml, "line");
          (s.classList.add(Mp("ax")),
            s.setAttributeNS(null, "x1", "50%"),
            s.setAttributeNS(null, "y1", "0"),
            s.setAttributeNS(null, "x2", "50%"),
            s.setAttributeNS(null, "y2", "100%"),
            this.svgElem_.appendChild(s));
          const o = t.createElementNS(Ml, "line");
          (o.classList.add(Mp("l")),
            o.setAttributeNS(null, "x1", "50%"),
            o.setAttributeNS(null, "y1", "50%"),
            this.svgElem_.appendChild(o),
            (this.lineElem_ = o));
          const a = t.createElement("div");
          (a.classList.add(Mp("m")),
            this.padElement.appendChild(a),
            (this.markerElem_ = a),
            e.value.emitter.on("change", this.onValueChange_),
            (this.value = e.value),
            this.update_());
        }
        get allFocusableElements() {
          return [this.padElement];
        }
        update_() {
          const [t, e] = this.value.rawValue.getComponents(),
            n = this.props_.get("max"),
            i = yu(t, -n, +n, 0, 100),
            r = yu(e, -n, +n, 0, 100),
            s = this.props_.get("invertsY") ? 100 - r : r;
          (this.lineElem_.setAttributeNS(null, "x2", `${i}%`),
            this.lineElem_.setAttributeNS(null, "y2", `${s}%`),
            (this.markerElem_.style.left = `${i}%`),
            (this.markerElem_.style.top = `${s}%`));
        }
        onValueChange_() {
          this.update_();
        }
        onPropsChange_() {
          this.update_();
        }
        onFoldableChange_() {
          this.update_();
        }
      }),
      (Dp = class {
        constructor(t, e) {
          ((this.onPadKeyDown_ = this.onPadKeyDown_.bind(this)),
            (this.onPadKeyUp_ = this.onPadKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Lp(t, {
              layout: e.layout,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.ptHandler_ = new Dc(this.view.padElement)),
            this.ptHandler_.emitter.on("down", this.onPointerDown_),
            this.ptHandler_.emitter.on("move", this.onPointerMove_),
            this.ptHandler_.emitter.on("up", this.onPointerUp_),
            this.view.padElement.addEventListener(
              "keydown",
              this.onPadKeyDown_,
            ),
            this.view.padElement.addEventListener("keyup", this.onPadKeyUp_));
        }
        handlePointerEvent_(t, e) {
          if (!t.point) return;
          const n = this.props.get("max"),
            i = yu(t.point.x, 0, t.bounds.width, -n, +n),
            r = yu(
              this.props.get("invertsY")
                ? t.bounds.height - t.point.y
                : t.point.y,
              0,
              t.bounds.height,
              -n,
              +n,
            );
          this.value.setRawValue(new Ep(i, r), e);
        }
        onPointerDown_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerMove_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          this.handlePointerEvent_(t.data, { forceEmit: !0, last: !0 });
        }
        onPadKeyDown_(t) {
          yd(t.key) && t.preventDefault();
          const [e, n] = Kv(
            t,
            [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
            this.props.get("invertsY"),
          );
          (0 === e && 0 === n) ||
            this.value.setRawValue(
              new Ep(this.value.rawValue.x + e, this.value.rawValue.y + n),
              { forceEmit: !1, last: !1 },
            );
        }
        onPadKeyUp_(t) {
          const [e, n] = Kv(
            t,
            [this.props.get("xKeyScale"), this.props.get("yKeyScale")],
            this.props.get("invertsY"),
          );
          (0 === e && 0 === n) ||
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (Op = class {
        constructor(t, e) {
          var n, i;
          ((this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
            (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
            (this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this)),
            (this.onPadButtonClick_ = this.onPadButtonClick_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.foldable_ = Jl.create(e.expanded)),
            (this.popC_ =
              "popup" === e.pickerLayout
                ? new kc(t, { viewProps: this.viewProps })
                : null));
          const r = new Dp(t, {
            layout: e.pickerLayout,
            props: new pl({
              invertsY: nu(e.invertsY),
              max: nu(e.max),
              xKeyScale: e.axes[0].textProps.value("keyScale"),
              yKeyScale: e.axes[1].textProps.value("keyScale"),
            }),
            value: this.value,
            viewProps: this.viewProps,
          });
          (r.view.allFocusableElements.forEach((t) => {
            (t.addEventListener("blur", this.onPopupChildBlur_),
              t.addEventListener("keydown", this.onPopupChildKeydown_));
          }),
            (this.pickerC_ = r),
            (this.textC_ = new Cp(t, {
              assembly: kp,
              axes: e.axes,
              parser: e.parser,
              value: this.value,
              viewProps: this.viewProps,
            })),
            (this.view = new Vp(t, {
              expanded: this.foldable_.value("expanded"),
              pickerLayout: e.pickerLayout,
              viewProps: this.viewProps,
            })),
            this.view.textElement.appendChild(this.textC_.view.element),
            null === (n = this.view.buttonElement) ||
              void 0 === n ||
              n.addEventListener("blur", this.onPadButtonBlur_),
            null === (i = this.view.buttonElement) ||
              void 0 === i ||
              i.addEventListener("click", this.onPadButtonClick_),
            this.popC_
              ? (this.view.element.appendChild(this.popC_.view.element),
                this.popC_.view.element.appendChild(this.pickerC_.view.element),
                gd({
                  primary: this.foldable_.value("expanded"),
                  secondary: this.popC_.shows,
                  forward: (t) => t,
                  backward: (t, e) => e,
                }))
              : this.view.pickerElement &&
                (this.view.pickerElement.appendChild(
                  this.pickerC_.view.element,
                ),
                od(this.foldable_, this.view.pickerElement)));
        }
        get textController() {
          return this.textC_;
        }
        onPadButtonBlur_(t) {
          if (!this.popC_) return;
          const e = this.view.element,
            n = t.relatedTarget;
          (n && e.contains(n)) || (this.popC_.shows.rawValue = !1);
        }
        onPadButtonClick_() {
          (this.foldable_.set("expanded", !this.foldable_.get("expanded")),
            this.foldable_.get("expanded") &&
              this.pickerC_.view.allFocusableElements[0].focus());
        }
        onPopupChildBlur_(t) {
          if (!this.popC_) return;
          const e = this.popC_.view.element,
            n = Hu(t);
          (n && e.contains(n)) ||
            (n && n === this.view.buttonElement && !Nu(e.ownerDocument)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onPopupChildKeydown_(t) {
          this.popC_
            ? "Escape" === t.key && (this.popC_.shows.rawValue = !1)
            : this.view.pickerElement &&
              "Escape" === t.key &&
              this.view.buttonElement.focus();
        }
      }),
      ed({
        id: "input-point2d",
        type: "input",
        accept: (t, e) => {
          if (!Ep.isObject(t)) return null;
          const n = ju(e, (t) =>
            Object.assign(Object.assign({}, Pd(t)), {
              expanded: t.optional.boolean,
              picker: t.optional.custom(Sd),
              readonly: t.optional.constant(!1),
              x: t.optional.custom(Ed),
              y: t.optional.object(
                Object.assign(Object.assign({}, Pd(t)), {
                  inverted: t.optional.boolean,
                }),
              ),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: () => $v,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new _p({
                assembly: kp,
                components: [
                  kd(Object.assign(Object.assign({}, e), e.x), n.x),
                  kd(Object.assign(Object.assign({}, e), e.y), n.y),
                ],
              })
            );
            var e, n;
          },
          equals: Ep.equals,
          writer: () => qv,
        },
        controller: (t) => {
          var e, n;
          const i = t.document,
            r = t.value,
            s = t.constraint,
            o = [t.params.x, t.params.y];
          return new Op(i, {
            axes: r.rawValue.getComponents().map((e, n) => {
              var i;
              return Ou({
                constraint: s.components[n],
                initialValue: e,
                params: eu(
                  t.params,
                  null !== (i = o[n]) && void 0 !== i ? i : {},
                ),
              });
            }),
            expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
            invertsY: Yv(t.params),
            max: Gv(t.params, r.rawValue),
            parser: bu,
            pickerLayout:
              null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
            value: r,
            viewProps: t.viewProps,
          });
        },
      }),
      (Tp = class {
        constructor(t = 0, e = 0, n = 0) {
          ((this.x = t), (this.y = e), (this.z = n));
        }
        getComponents() {
          return [this.x, this.y, this.z];
        }
        static isObject(t) {
          if (Jh(t)) return !1;
          const e = t.x,
            n = t.y,
            i = t.z;
          return (
            "number" == typeof e && "number" == typeof n && "number" == typeof i
          );
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y && t.z === e.z;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z };
        }
      }),
      (Ap = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new Tp(...t),
      }),
      ed({
        id: "input-point3d",
        type: "input",
        accept: (t, e) => {
          if (!Tp.isObject(t)) return null;
          const n = ju(e, (t) =>
            Object.assign(Object.assign({}, Pd(t)), {
              readonly: t.optional.constant(!1),
              x: t.optional.custom(Ed),
              y: t.optional.custom(Ed),
              z: t.optional.custom(Ed),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => Wv,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new _p({
                assembly: Ap,
                components: [
                  kd(Object.assign(Object.assign({}, e), e.x), n.x),
                  kd(Object.assign(Object.assign({}, e), e.y), n.y),
                  kd(Object.assign(Object.assign({}, e), e.z), n.z),
                ],
              })
            );
            var e, n;
          },
          equals: Tp.equals,
          writer: (t) => Xv,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = [t.params.x, t.params.y, t.params.z];
          return new Cp(t.document, {
            assembly: Ap,
            axes: e.rawValue.getComponents().map((e, r) => {
              var s;
              return Ou({
                constraint: n.components[r],
                initialValue: e,
                params: eu(
                  t.params,
                  null !== (s = i[r]) && void 0 !== s ? s : {},
                ),
              });
            }),
            parser: bu,
            value: e,
            viewProps: t.viewProps,
          });
        },
      }),
      (jp = class {
        constructor(t = 0, e = 0, n = 0, i = 0) {
          ((this.x = t), (this.y = e), (this.z = n), (this.w = i));
        }
        getComponents() {
          return [this.x, this.y, this.z, this.w];
        }
        static isObject(t) {
          if (Jh(t)) return !1;
          const e = t.x,
            n = t.y,
            i = t.z,
            r = t.w;
          return (
            "number" == typeof e &&
            "number" == typeof n &&
            "number" == typeof i &&
            "number" == typeof r
          );
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y && t.z === e.z && t.w === e.w;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z, w: this.w };
        }
      }),
      (Ip = {
        toComponents: (t) => t.getComponents(),
        fromComponents: (t) => new jp(...t),
      }),
      ed({
        id: "input-point4d",
        type: "input",
        accept: (t, e) => {
          if (!jp.isObject(t)) return null;
          const n = ju(e, (t) =>
            Object.assign(Object.assign({}, Pd(t)), {
              readonly: t.optional.constant(!1),
              w: t.optional.custom(Ed),
              x: t.optional.custom(Ed),
              y: t.optional.custom(Ed),
              z: t.optional.custom(Ed),
            }),
          );
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => Jv,
          constraint: (t) => {
            return (
              (e = t.params),
              (n = t.initialValue),
              new _p({
                assembly: Ip,
                components: [
                  kd(Object.assign(Object.assign({}, e), e.x), n.x),
                  kd(Object.assign(Object.assign({}, e), e.y), n.y),
                  kd(Object.assign(Object.assign({}, e), e.z), n.z),
                  kd(Object.assign(Object.assign({}, e), e.w), n.w),
                ],
              })
            );
            var e, n;
          },
          equals: jp.equals,
          writer: (t) => Qv,
        },
        controller: (t) => {
          const e = t.value,
            n = t.constraint,
            i = [t.params.x, t.params.y, t.params.z, t.params.w];
          return new Cp(t.document, {
            assembly: Ip,
            axes: e.rawValue.getComponents().map((e, r) => {
              var s;
              return Ou({
                constraint: n.components[r],
                initialValue: e,
                params: eu(
                  t.params,
                  null !== (s = i[r]) && void 0 !== s ? s : {},
                ),
              });
            }),
            parser: bu,
            value: e,
            viewProps: t.viewProps,
          });
        },
      }),
      ed({
        id: "input-string",
        type: "input",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = ju(e, (t) => ({
            readonly: t.optional.constant(!1),
            options: t.optional.custom(cd),
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          reader: (t) => md,
          constraint: (t) =>
            (function (t) {
              const e = [],
                n = hd(t.options);
              return (n && e.push(n), new wc(e));
            })(t.params),
          writer: (t) => Vd,
        },
        controller: (t) => {
          const e = t.document,
            n = t.value,
            i = t.constraint,
            r = i && ld(i, _c);
          return r
            ? new Cc(e, {
                props: new pl({ options: r.values.value("options") }),
                value: n,
                viewProps: t.viewProps,
              })
            : new Mc(e, {
                parser: (t) => t,
                props: pl.fromObject({ formatter: fd }),
                value: n,
                viewProps: t.viewProps,
              });
        },
        api: (t) =>
          "string" != typeof t.controller.value.rawValue
            ? null
            : t.controller.valueController instanceof Cc
              ? new fc(t.controller)
              : null,
      }),
      (zp = { monitor: { defaultInterval: 200, defaultRows: 3 } }),
      (Bp = Wu("mll")),
      (Up = class {
        constructor(t, e) {
          ((this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.formatter_ = e.formatter),
            (this.element = t.createElement("div")),
            this.element.classList.add(Bp()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("textarea");
          (n.classList.add(Bp("i")),
            (n.style.height = `calc(var(${Cd("containerUnitSize")}) * ${e.rows})`),
            (n.readOnly = !0),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.textareaElem_ = n),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = this.textareaElem_,
            e = t.scrollTop === t.scrollHeight - t.clientHeight,
            n = [];
          (this.value.rawValue.forEach((t) => {
            void 0 !== t && n.push(this.formatter_(t));
          }),
            (t.textContent = n.join("\n")),
            e && (t.scrollTop = t.scrollHeight));
        }
        onValueUpdate_() {
          this.update_();
        }
      }),
      (Rp = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Up(t, {
              formatter: e.formatter,
              rows: e.rows,
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      (Np = Wu("sgl")),
      (Fp = class {
        constructor(t, e) {
          ((this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.formatter_ = e.formatter),
            (this.element = t.createElement("div")),
            this.element.classList.add(Np()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("input");
          (n.classList.add(Np("i")),
            (n.readOnly = !0),
            (n.type = "text"),
            e.viewProps.bindDisabled(n),
            this.element.appendChild(n),
            (this.inputElement = n),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        update_() {
          const t = this.value.rawValue,
            e = t[t.length - 1];
          this.inputElement.value = void 0 !== e ? this.formatter_(e) : "";
        }
        onValueUpdate_() {
          this.update_();
        }
      }),
      (Kp = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new Fp(t, {
              formatter: e.formatter,
              value: this.value,
              viewProps: this.viewProps,
            })));
        }
      }),
      ed({
        id: "monitor-bool",
        type: "monitor",
        accept: (t, e) => {
          if ("boolean" != typeof t) return null;
          const n = ju(e, (t) => ({
            readonly: t.required.constant(!0),
            rows: t.optional.number,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => ud },
        controller: (t) => {
          var e;
          return 1 === t.value.rawValue.length
            ? new Kp(t.document, {
                formatter: dd,
                value: t.value,
                viewProps: t.viewProps,
              })
            : new Rp(t.document, {
                formatter: dd,
                rows:
                  null !== (e = t.params.rows) && void 0 !== e
                    ? e
                    : zp.monitor.defaultRows,
                value: t.value,
                viewProps: t.viewProps,
              });
        },
      }),
      ($p = class extends Sl {
        get max() {
          return this.controller.valueController.props.get("max");
        }
        set max(t) {
          this.controller.valueController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.props.get("min");
        }
        set min(t) {
          this.controller.valueController.props.set("min", t);
        }
      }),
      (qp = Wu("grl")),
      (Hp = class {
        constructor(t, e) {
          ((this.onCursorChange_ = this.onCursorChange_.bind(this)),
            (this.onValueUpdate_ = this.onValueUpdate_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(qp()),
            e.viewProps.bindClassModifiers(this.element),
            (this.formatter_ = e.formatter),
            (this.props_ = e.props),
            (this.cursor_ = e.cursor),
            this.cursor_.emitter.on("change", this.onCursorChange_));
          const n = t.createElementNS(Ml, "svg");
          (n.classList.add(qp("g")),
            (n.style.height = `calc(var(${Cd("containerUnitSize")}) * ${e.rows})`),
            this.element.appendChild(n),
            (this.svgElem_ = n));
          const i = t.createElementNS(Ml, "polyline");
          (this.svgElem_.appendChild(i), (this.lineElem_ = i));
          const r = t.createElement("div");
          (r.classList.add(qp("t"), Wu("tt")()),
            this.element.appendChild(r),
            (this.tooltipElem_ = r),
            e.value.emitter.on("change", this.onValueUpdate_),
            (this.value = e.value),
            this.update_());
        }
        get graphElement() {
          return this.svgElem_;
        }
        update_() {
          const t = this.svgElem_.getBoundingClientRect(),
            e = this.value.rawValue.length - 1,
            n = this.props_.get("min"),
            i = this.props_.get("max"),
            r = [];
          (this.value.rawValue.forEach((s, o) => {
            if (void 0 === s) return;
            const a = yu(o, 0, e, 0, t.width),
              l = yu(s, n, i, t.height, 0);
            r.push([a, l].join(","));
          }),
            this.lineElem_.setAttributeNS(null, "points", r.join(" ")));
          const s = this.tooltipElem_,
            o = this.value.rawValue[this.cursor_.rawValue];
          if (void 0 === o) return void s.classList.remove(qp("t", "a"));
          const a = yu(this.cursor_.rawValue, 0, e, 0, t.width),
            l = yu(o, n, i, t.height, 0);
          ((s.style.left = `${a}px`),
            (s.style.top = `${l}px`),
            (s.textContent = `${this.formatter_(o)}`),
            s.classList.contains(qp("t", "a")) ||
              (s.classList.add(qp("t", "a"), qp("t", "in")),
              Ru(s),
              s.classList.remove(qp("t", "in"))));
        }
        onValueUpdate_() {
          this.update_();
        }
        onCursorChange_() {
          this.update_();
        }
      }),
      (Gp = class {
        constructor(t, e) {
          if (
            ((this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this)),
            (this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this)),
            (this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this)),
            (this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this)),
            (this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this)),
            (this.props = e.props),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.cursor_ = nu(-1)),
            (this.view = new Hp(t, {
              cursor: this.cursor_,
              formatter: e.formatter,
              rows: e.rows,
              props: this.props,
              value: this.value,
              viewProps: this.viewProps,
            })),
            Nu(t))
          ) {
            const t = new Dc(this.view.element);
            (t.emitter.on("down", this.onGraphPointerDown_),
              t.emitter.on("move", this.onGraphPointerMove_),
              t.emitter.on("up", this.onGraphPointerUp_));
          } else
            (this.view.element.addEventListener(
              "mousemove",
              this.onGraphMouseMove_,
            ),
              this.view.element.addEventListener(
                "mouseleave",
                this.onGraphMouseLeave_,
              ));
        }
        importProps(t) {
          return Iu(
            t,
            null,
            (t) => ({ max: t.required.number, min: t.required.number }),
            (t) => (
              this.props.set("max", t.max),
              this.props.set("min", t.min),
              !0
            ),
          );
        }
        exportProps() {
          return zu(null, {
            max: this.props.get("max"),
            min: this.props.get("min"),
          });
        }
        onGraphMouseLeave_() {
          this.cursor_.rawValue = -1;
        }
        onGraphMouseMove_(t) {
          const e = this.view.element.getBoundingClientRect();
          this.cursor_.rawValue = Math.floor(
            yu(t.offsetX, 0, e.width, 0, this.value.rawValue.length),
          );
        }
        onGraphPointerDown_(t) {
          this.onGraphPointerMove_(t);
        }
        onGraphPointerMove_(t) {
          t.data.point
            ? (this.cursor_.rawValue = Math.floor(
                yu(
                  t.data.point.x,
                  0,
                  t.data.bounds.width,
                  0,
                  this.value.rawValue.length,
                ),
              ))
            : (this.cursor_.rawValue = -1);
        }
        onGraphPointerUp_() {
          this.cursor_.rawValue = -1;
        }
      }),
      ed({
        id: "monitor-number",
        type: "monitor",
        accept: (t, e) => {
          if ("number" != typeof t) return null;
          const n = ju(e, (t) => ({
            format: t.optional.function,
            max: t.optional.number,
            min: t.optional.number,
            readonly: t.required.constant(!0),
            rows: t.optional.number,
            view: t.optional.string,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: {
          defaultBufferSize: (t) => (tm(t) ? 64 : 1),
          reader: (t) => wu,
        },
        controller: (t) =>
          tm(t.params)
            ? (function (t) {
                var e, n, i;
                return new Gp(t.document, {
                  formatter: Zv(t.params),
                  rows:
                    null !== (e = t.params.rows) && void 0 !== e
                      ? e
                      : zp.monitor.defaultRows,
                  props: pl.fromObject({
                    max: null !== (n = t.params.max) && void 0 !== n ? n : 100,
                    min: null !== (i = t.params.min) && void 0 !== i ? i : 0,
                  }),
                  value: t.value,
                  viewProps: t.viewProps,
                });
              })(t)
            : (function (t) {
                var e;
                return 1 === t.value.rawValue.length
                  ? new Kp(t.document, {
                      formatter: Zv(t.params),
                      value: t.value,
                      viewProps: t.viewProps,
                    })
                  : new Rp(t.document, {
                      formatter: Zv(t.params),
                      rows:
                        null !== (e = t.params.rows) && void 0 !== e
                          ? e
                          : zp.monitor.defaultRows,
                      value: t.value,
                      viewProps: t.viewProps,
                    });
              })(t),
        api: (t) =>
          t.controller.valueController instanceof Gp
            ? new $p(t.controller)
            : null,
      }),
      ed({
        id: "monitor-string",
        type: "monitor",
        accept: (t, e) => {
          if ("string" != typeof t) return null;
          const n = ju(e, (t) => ({
            multiline: t.optional.boolean,
            readonly: t.required.constant(!0),
            rows: t.optional.number,
          }));
          return n ? { initialValue: t, params: n } : null;
        },
        binding: { reader: (t) => md },
        controller: (t) => {
          var e;
          const n = t.value;
          return n.rawValue.length > 1 || t.params.multiline
            ? new Rp(t.document, {
                formatter: fd,
                rows:
                  null !== (e = t.params.rows) && void 0 !== e
                    ? e
                    : zp.monitor.defaultRows,
                value: n,
                viewProps: t.viewProps,
              })
            : new Kp(t.document, {
                formatter: fd,
                value: n,
                viewProps: t.viewProps,
              });
        },
      }),
      (Yp = class {
        constructor(t) {
          this.controller_ = t;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t) {
          this.controller_.viewProps.set("disabled", t);
        }
        get title() {
          var t;
          return null !== (t = this.controller_.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller_.props.set("title", t);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.controller_.emitter.on(t, () => {
              n(new Cl(this));
            }),
            this
          );
        }
      }),
      (Wp = class extends Cl {
        constructor(t, e, n) {
          (super(t), (this.cell = e), (this.index = n));
        }
      }),
      (Xp = class extends xl {
        constructor(t) {
          (super(t),
            (this.cellToApiMap_ = new Map()),
            (this.emitter_ = new ol()));
          const e = this.controller.valueController;
          e.cellControllers.forEach((t, n) => {
            const i = new Yp(t);
            (this.cellToApiMap_.set(t, i),
              t.emitter.on("click", () => {
                const t = n % e.size[0],
                  r = Math.floor(n / e.size[0]);
                this.emitter_.emit("click", { event: new Wp(this, i, [t, r]) });
              }));
          });
        }
        cell(t, e) {
          const n = this.controller.valueController,
            i = n.cellControllers[e * n.size[0] + t];
          return this.cellToApiMap_.get(i);
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.emitter_.on(t, (t) => {
              n(t.event);
            }),
            this
          );
        }
      }),
      (Jp = class {
        constructor(t, e) {
          this.size = e.size;
          const [n, i] = this.size,
            r = [];
          for (let s = 0; s < i; s++)
            for (let i = 0; i < n; i++) {
              const n = new Fl(t, {
                props: pl.fromObject(Object.assign({}, e.cellConfig(i, s))),
                viewProps: ic.create(),
              });
              r.push(n);
            }
          ((this.cellCs_ = r),
            (this.viewProps = ic.create()),
            this.viewProps.handleDispose(() => {
              this.cellCs_.forEach((t) => {
                t.viewProps.set("disposed", !0);
              });
            }),
            (this.view = new Fc(t, {
              viewProps: this.viewProps,
              viewName: "btngrid",
            })),
            (this.view.element.style.gridTemplateColumns = `repeat(${n}, 1fr)`),
            this.cellCs_.forEach((t) => {
              this.view.element.appendChild(t.view.element);
            }));
        }
        get cellControllers() {
          return this.cellCs_;
        }
      }),
      (Qp = class extends zl {
        constructor(t, e) {
          const n = e.valueController,
            i = new Al(t, {
              blade: e.blade,
              props: e.labelProps,
              valueController: n,
            });
          (super({ blade: e.blade, view: i.view, viewProps: n.viewProps }),
            (this.valueController = n),
            (this.labelController = i));
        }
      }),
      (Zp = ed({
        id: "buttongrid",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            cells: t.required.function,
            size: t.required.array(t.required.number),
            view: t.required.constant("buttongrid"),
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller: (t) =>
          new Qp(t.document, {
            blade: t.blade,
            labelProps: pl.fromObject({ label: t.params.label }),
            valueController: new Jp(t.document, {
              cellConfig: t.params.cells,
              size: t.params.size,
            }),
          }),
        api: (t) => (t.controller instanceof Qp ? new Xp(t.controller) : null),
      })),
      (th = class extends xl {
        get label() {
          return this.controller.labelController.props.get("label");
        }
        set label(t) {
          this.controller.labelController.props.set("label", t);
        }
        get value() {
          return this.controller.valueController.value.rawValue;
        }
        set value(t) {
          this.controller.valueController.value.rawValue = t;
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.controller.valueController.value.emitter.on(t, (t) => {
              n(new Pl(this, t.rawValue, t.options.last));
            }),
            this
          );
        }
      }),
      (eh = 20),
      (nh = 0.001),
      (ih = class {
        constructor(t = 0, e = 0, n = 1, i = 1) {
          ((this.cache_ = []), (this.comps_ = [t, e, n, i]));
        }
        get x1() {
          return this.comps_[0];
        }
        get y1() {
          return this.comps_[1];
        }
        get x2() {
          return this.comps_[2];
        }
        get y2() {
          return this.comps_[3];
        }
        static isObject(t) {
          return (
            !Jh(t) &&
            !!Array.isArray(t) &&
            "number" == typeof t[0] &&
            "number" == typeof t[1] &&
            "number" == typeof t[2] &&
            "number" == typeof t[3]
          );
        }
        static equals(t, e) {
          return (
            t.x1 === e.x1 && t.y1 === e.y1 && t.x2 === e.x2 && t.y2 === e.y2
          );
        }
        curve(t) {
          const e = em(0, this.x1, t),
            n = em(0, this.y1, t),
            i = em(this.x1, this.x2, t),
            r = em(this.y1, this.y2, t),
            s = em(this.x2, 1, t),
            o = em(this.y2, 1, t),
            a = em(e, i, t),
            l = em(n, r, t),
            c = em(i, s, t),
            p = em(r, o, t);
          return [em(a, c, t), em(l, p, t)];
        }
        y(t) {
          if (0 === this.cache_.length) {
            const t = [];
            for (let e = 0; e < 100; e++) t.push(nm(this, yu(e, 0, 99, 0, 1)));
            this.cache_ = t;
          }
          return this.cache_[Math.round(yu(Cu(t, 0, 1), 0, 1, 0, 99))];
        }
        toObject() {
          return [
            this.comps_[0],
            this.comps_[1],
            this.comps_[2],
            this.comps_[3],
          ];
        }
      }),
      (rh = {
        toComponents: (t) => t.toObject(),
        fromComponents: (t) => new ih(...t),
      }),
      (sh = [0, 0.5, 0.5, 1]),
      (oh = Wu("cbz")),
      (ah = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(oh()),
            e.viewProps.bindClassModifiers(this.element),
            e.foldable.bindExpandedClass(this.element, oh(void 0, "expanded")),
            Yu(e.foldable, "completed", Zu(this.element, oh(void 0, "cpl"))));
          const n = t.createElement("div");
          (n.classList.add(oh("h")), this.element.appendChild(n));
          const i = t.createElement("button");
          (i.classList.add(oh("b")), e.viewProps.bindDisabled(i));
          const r = t.createElementNS(Ml, "svg");
          ((r.innerHTML = '<path d="M2 13C8 13 8 3 14 3"/>'),
            i.appendChild(r),
            n.appendChild(i),
            (this.buttonElement = i));
          const s = t.createElement("div");
          if (
            (s.classList.add(oh("t")),
            n.appendChild(s),
            (this.textElement = s),
            "inline" === e.pickerLayout)
          ) {
            const e = t.createElement("div");
            (e.classList.add(oh("p")),
              this.element.appendChild(e),
              (this.pickerElement = e));
          } else this.pickerElement = null;
        }
      }),
      (lh = Wu("cbzp")),
      (ch = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(lh()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("div");
          (n.classList.add(lh("g")),
            this.element.appendChild(n),
            (this.graphElement = n));
          const i = t.createElement("div");
          (i.classList.add(lh("t")),
            this.element.appendChild(i),
            (this.textElement = i));
        }
      }),
      (ph = Wu("cbzg")),
      (hh = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(ph()),
            e.viewProps.bindClassModifiers(this.element),
            e.viewProps.bindTabIndex(this.element));
          const n = t.createElement("div");
          (n.classList.add(ph("p")),
            this.element.appendChild(n),
            (this.previewElement = n));
          const i = t.createElementNS(Ml, "svg");
          (i.classList.add(ph("g")),
            this.element.appendChild(i),
            (this.svgElem_ = i));
          const r = t.createElementNS(Ml, "path");
          (r.classList.add(ph("u")),
            this.svgElem_.appendChild(r),
            (this.guideElem_ = r));
          const s = t.createElementNS(Ml, "polyline");
          (s.classList.add(ph("l")),
            this.svgElem_.appendChild(s),
            (this.lineElem_ = s),
            (this.handleElems_ = [
              t.createElement("div"),
              t.createElement("div"),
            ]),
            this.handleElems_.forEach((t) => {
              (t.classList.add(ph("h")), this.element.appendChild(t));
            }),
            (this.vectorElems_ = [
              t.createElementNS(Ml, "line"),
              t.createElementNS(Ml, "line"),
            ]),
            this.vectorElems_.forEach((t) => {
              (t.classList.add(ph("v")), this.svgElem_.appendChild(t));
            }),
            (this.value_ = e.value),
            this.value_.emitter.on("change", this.onValueChange_.bind(this)),
            (this.sel_ = e.selection),
            this.handleElems_.forEach((t, e) => {
              var n, i;
              Gu(
                this.sel_,
                ((n = (t) => t === e),
                (i = Zu(t, ph("h", "sel"))),
                (t) => i(n(t))),
              );
            }),
            sm(this.element, () => {
              this.refresh();
            }));
        }
        getVertMargin_(t) {
          return 0.25 * t;
        }
        valueToPosition(t, e) {
          const { clientWidth: n, clientHeight: i } = this.element,
            r = this.getVertMargin_(i);
          return { x: yu(t, 0, 1, 0, n), y: yu(e, 0, 1, i - r, r) };
        }
        positionToValue(t, e) {
          const n = this.element.getBoundingClientRect(),
            i = n.width,
            r = n.height,
            s = this.getVertMargin_(r);
          return { x: Cu(yu(t, 0, i, 0, 1), 0, 1), y: yu(e, r - s, s, 0, 1) };
        }
        refresh() {
          this.guideElem_.setAttributeNS(
            null,
            "d",
            [0, 1]
              .map((t) => {
                const e = this.valueToPosition(0, t),
                  n = this.valueToPosition(1, t);
                return [`M ${e.x},${e.y}`, `L ${n.x},${n.y}`].join(" ");
              })
              .join(" "),
          );
          const t = this.value_.rawValue,
            e = [];
          let n = 0;
          for (;;) {
            const i = this.valueToPosition(...t.curve(n));
            if ((e.push([i.x, i.y].join(",")), n >= 1)) break;
            n = Math.min(n + 0.05, 1);
          }
          this.lineElem_.setAttributeNS(null, "points", e.join(" "));
          const i = t.toObject();
          [0, 1].forEach((t) => {
            const e = this.valueToPosition(t, t),
              n = this.valueToPosition(i[2 * t], i[2 * t + 1]),
              r = this.vectorElems_[t];
            (r.setAttributeNS(null, "x1", String(e.x)),
              r.setAttributeNS(null, "y1", String(e.y)),
              r.setAttributeNS(null, "x2", String(n.x)),
              r.setAttributeNS(null, "y2", String(n.y)));
            const s = this.handleElems_[t];
            ((s.style.left = `${n.x}px`), (s.style.top = `${n.y}px`));
          });
        }
        onValueChange_() {
          this.refresh();
        }
      }),
      (uh = Wu("cbzprv")),
      (dh = class {
        constructor(t, e) {
          ((this.stopped_ = !0),
            (this.startTime_ = -1),
            (this.onDispose_ = this.onDispose_.bind(this)),
            (this.onTimer_ = this.onTimer_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.element = t.createElement("div")),
            this.element.classList.add(uh()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElementNS(Ml, "svg");
          (n.classList.add(uh("g")),
            this.element.appendChild(n),
            (this.svgElem_ = n));
          const i = t.createElementNS(Ml, "path");
          (i.classList.add(uh("t")),
            this.svgElem_.appendChild(i),
            (this.ticksElem_ = i));
          const r = t.createElement("div");
          (r.classList.add(uh("m")),
            this.element.appendChild(r),
            (this.markerElem_ = r),
            (this.value_ = e.value),
            this.value_.emitter.on("change", this.onValueChange_),
            e.viewProps.handleDispose(this.onDispose_),
            sm(this.element, () => {
              this.refresh();
            }));
        }
        play() {
          (this.stop(),
            this.updateMarker_(0),
            this.markerElem_.classList.add(uh("m", "a")),
            (this.startTime_ = new Date().getTime() + 400),
            (this.stopped_ = !1),
            requestAnimationFrame(this.onTimer_));
        }
        stop() {
          ((this.stopped_ = !0),
            this.markerElem_.classList.remove(uh("m", "a")));
        }
        onDispose_() {
          this.stop();
        }
        updateMarker_(t) {
          const e = this.value_.rawValue.y(Cu(t, 0, 1));
          this.markerElem_.style.left = 100 * e + "%";
        }
        refresh() {
          const { clientWidth: t, clientHeight: e } = this.svgElem_,
            n = [],
            i = this.value_.rawValue;
          for (let r = 0; r < 24; r++) {
            const s = yu(r, 0, 23, 0, 1),
              o = yu(i.y(s), 0, 1, 0, t);
            n.push(`M ${o},0 v${e}`);
          }
          this.ticksElem_.setAttributeNS(null, "d", n.join(" "));
        }
        onTimer_() {
          if (null === this.startTime_) return;
          const t = new Date().getTime() - this.startTime_,
            e = t / 1e3;
          (this.updateMarker_(e),
            t > 1400 && this.stop(),
            this.stopped_ || requestAnimationFrame(this.onTimer_));
        }
        onValueChange_() {
          (this.refresh(), this.play());
        }
      }),
      (vh = class {
        constructor(t, e) {
          ((this.onKeyDown_ = this.onKeyDown_.bind(this)),
            (this.onKeyUp_ = this.onKeyUp_.bind(this)),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.keyScale_ = e.keyScale),
            (this.value = e.value),
            (this.sel_ = nu(0)),
            (this.viewProps = e.viewProps),
            (this.view = new hh(t, {
              selection: this.sel_,
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.element.addEventListener("keydown", this.onKeyDown_),
            this.view.element.addEventListener("keyup", this.onKeyUp_),
            (this.prevView_ = new dh(t, {
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.prevView_.element.addEventListener("mousedown", (t) => {
              (t.stopImmediatePropagation(),
                t.preventDefault(),
                this.prevView_.play());
            }),
            this.view.previewElement.appendChild(this.prevView_.element));
          const n = new Dc(this.view.element);
          (n.emitter.on("down", this.onPointerDown_),
            n.emitter.on("move", this.onPointerMove_),
            n.emitter.on("up", this.onPointerUp_));
        }
        refresh() {
          (this.view.refresh(),
            this.prevView_.refresh(),
            this.prevView_.play());
        }
        updateValue_(t, e, n) {
          const i = this.sel_.rawValue,
            r = this.value.rawValue.toObject(),
            s = this.view.positionToValue(t.x, t.y),
            o = e
              ? (function (t, e, n, i) {
                  const r = om(t, e, n, i),
                    s = Math.atan2(i - e, n - t),
                    o = (Math.round(s / (Math.PI / 4)) * Math.PI) / 4;
                  return { x: t + Math.cos(o) * r, y: e + Math.sin(o) * r };
                })(i, i, s.x, s.y)
              : s;
          ((r[2 * i] = o.x),
            (r[2 * i + 1] = o.y),
            this.value.setRawValue(new ih(...r), n));
        }
        onPointerDown_(t) {
          const e = t.data;
          if (!e.point) return;
          const n = this.value.rawValue,
            i = this.view.valueToPosition(n.x1, n.y1),
            r = om(e.point.x, e.point.y, i.x, i.y),
            s = this.view.valueToPosition(n.x2, n.y2),
            o = om(e.point.x, e.point.y, s.x, s.y);
          ((this.sel_.rawValue = r <= o ? 0 : 1),
            this.updateValue_(e.point, t.shiftKey, {
              forceEmit: !1,
              last: !1,
            }));
        }
        onPointerMove_(t) {
          const e = t.data;
          e.point &&
            this.updateValue_(e.point, t.shiftKey, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          const e = t.data;
          e.point &&
            this.updateValue_(e.point, t.shiftKey, { forceEmit: !0, last: !0 });
        }
        onKeyDown_(t) {
          yd(t.key) && t.preventDefault();
          const e = this.sel_.rawValue,
            n = this.value.rawValue.toObject(),
            i = this.keyScale_.rawValue;
          ((n[2 * e] += bd(i, _d(t))),
            (n[2 * e + 1] += bd(i, wd(t))),
            this.value.setRawValue(new ih(...n), { forceEmit: !1, last: !1 }));
        }
        onKeyUp_(t) {
          yd(t.key) && t.preventDefault();
          const e = this.keyScale_.rawValue,
            n = bd(e, _d(t)),
            i = bd(e, wd(t));
          (0 === n && 0 === i) ||
            this.value.setRawValue(this.value.rawValue, {
              forceEmit: !0,
              last: !0,
            });
        }
      }),
      (mh = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new ch(t, { viewProps: this.viewProps })),
            (this.gc_ = new vh(t, {
              keyScale: e.axis.textProps.value("keyScale"),
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.graphElement.appendChild(this.gc_.view.element));
          const n = Object.assign(Object.assign({}, e.axis), {
              constraint: new ul({ max: 1, min: 0 }),
            }),
            i = Object.assign(Object.assign({}, e.axis), {
              constraint: void 0,
            });
          ((this.tc_ = new Cp(t, {
            assembly: rh,
            axes: [n, i, n, i],
            parser: bu,
            value: this.value,
            viewProps: this.viewProps,
          })),
            this.view.textElement.appendChild(this.tc_.view.element));
        }
        get allFocusableElements() {
          return [
            this.gc_.view.element,
            ...this.tc_.view.textViews.map((t) => t.inputElement),
          ];
        }
        refresh() {
          this.gc_.refresh();
        }
      }),
      (fh = class {
        constructor(t, e) {
          ((this.onButtonBlur_ = this.onButtonBlur_.bind(this)),
            (this.onButtonClick_ = this.onButtonClick_.bind(this)),
            (this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this)),
            (this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this)),
            (this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.foldable_ = Jl.create(e.expanded)),
            (this.view = new ah(t, {
              foldable: this.foldable_,
              pickerLayout: e.pickerLayout,
              viewProps: this.viewProps,
            })),
            this.view.buttonElement.addEventListener(
              "blur",
              this.onButtonBlur_,
            ),
            this.view.buttonElement.addEventListener(
              "click",
              this.onButtonClick_,
            ),
            (this.tc_ = new Mc(t, {
              parser: rm,
              props: pl.fromObject({ formatter: im }),
              value: this.value,
              viewProps: this.viewProps,
            })),
            this.view.textElement.appendChild(this.tc_.view.element),
            (this.popC_ =
              "popup" === e.pickerLayout
                ? new kc(t, { viewProps: this.viewProps })
                : null));
          const n = new mh(t, {
            axis: e.axis,
            value: this.value,
            viewProps: this.viewProps,
          });
          (n.allFocusableElements.forEach((t) => {
            (t.addEventListener("blur", this.onPopupChildBlur_),
              t.addEventListener("keydown", this.onPopupChildKeydown_));
          }),
            (this.pickerC_ = n),
            this.popC_
              ? (this.view.element.appendChild(this.popC_.view.element),
                this.popC_.view.element.appendChild(this.pickerC_.view.element),
                Gu(this.popC_.shows, (t) => {
                  t && n.refresh();
                }),
                gd({
                  primary: this.foldable_.value("expanded"),
                  secondary: this.popC_.shows,
                  forward: (t) => t,
                  backward: (t, e) => e,
                }))
              : this.view.pickerElement &&
                (this.view.pickerElement.appendChild(
                  this.pickerC_.view.element,
                ),
                od(this.foldable_, this.view.pickerElement)));
        }
        onButtonBlur_(t) {
          if (!this.popC_) return;
          const e = t.relatedTarget;
          (e && this.popC_.view.element.contains(e)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onButtonClick_() {
          (this.foldable_.set("expanded", !this.foldable_.get("expanded")),
            this.foldable_.get("expanded") &&
              this.pickerC_.allFocusableElements[0].focus());
        }
        onPopupChildBlur_(t) {
          if (!this.popC_) return;
          const e = this.popC_.view.element,
            n = Hu(t);
          (n && e.contains(n)) ||
            (n && n === this.view.buttonElement && !Nu(e.ownerDocument)) ||
            (this.popC_.shows.rawValue = !1);
        }
        onPopupChildKeydown_(t) {
          this.popC_ && "Escape" === t.key && (this.popC_.shows.rawValue = !1);
        }
      }),
      (gh = ed({
        id: "cubicbezier",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            value: t.required.array(t.required.number),
            view: t.required.constant("cubicbezier"),
            expanded: t.optional.boolean,
            label: t.optional.string,
            picker: t.optional.custom((t) =>
              "inline" === t || "popup" === t ? t : void 0,
            ),
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          var e, n;
          const i = nu(new ih(...t.params.value), {
              constraint: new _p({
                assembly: rh,
                components: [0, 1, 2, 3].map((t) =>
                  t % 2 == 0 ? new ul({ min: 0, max: 1 }) : void 0,
                ),
              }),
              equals: ih.equals,
            }),
            r = new fh(t.document, {
              axis: {
                textProps: pl.fromObject({
                  keyScale: 0.1,
                  pointerScale: 0.01,
                  formatter: _u(2),
                }),
              },
              expanded: null !== (e = t.params.expanded) && void 0 !== e && e,
              pickerLayout:
                null !== (n = t.params.picker) && void 0 !== n ? n : "popup",
              value: i,
              viewProps: t.viewProps,
            });
          return new Bl(t.document, {
            blade: t.blade,
            props: pl.fromObject({ label: t.params.label }),
            value: i,
            valueController: r,
          });
        },
        api: (t) =>
          t.controller instanceof Bl &&
          t.controller.valueController instanceof fh
            ? new th(t.controller)
            : null,
      })),
      (bh = class extends xl {
        get fps() {
          return this.controller.valueController.fps;
        }
        get max() {
          return this.controller.valueController.props.get("max");
        }
        set max(t) {
          this.controller.valueController.props.set("max", t);
        }
        get min() {
          return this.controller.valueController.props.get("min");
        }
        set min(t) {
          this.controller.valueController.props.set("min", t);
        }
        begin() {
          this.controller.valueController.begin();
        }
        end() {
          this.controller.valueController.end();
        }
        on(t, e) {
          const n = e.bind(this);
          return (
            this.controller.valueController.ticker.emitter.on(t, () => {
              n(new Cl(this));
            }),
            this
          );
        }
      }),
      (wh = class {
        constructor() {
          ((this.start_ = null),
            (this.duration_ = 0),
            (this.fps_ = null),
            (this.frameCount_ = 0),
            (this.timestamps_ = []));
        }
        get duration() {
          return this.duration_;
        }
        get fps() {
          return this.fps_;
        }
        begin(t) {
          this.start_ = t.getTime();
        }
        calculateFps_(t) {
          if (0 === this.timestamps_.length) return null;
          const e = this.timestamps_[0];
          return (1e3 * (this.frameCount_ - e.frameCount)) / (t - e.time);
        }
        compactTimestamps_() {
          if (this.timestamps_.length <= 20) return;
          const t = this.timestamps_.length - 20;
          this.timestamps_.splice(0, t);
          const e = this.timestamps_[0].frameCount;
          (this.timestamps_.forEach((t) => {
            t.frameCount -= e;
          }),
            (this.frameCount_ -= e));
        }
        end(t) {
          if (null === this.start_) return;
          const e = t.getTime();
          ((this.duration_ = e - this.start_),
            (this.start_ = null),
            (this.fps_ = this.calculateFps_(e)),
            this.timestamps_.push({ frameCount: this.frameCount_, time: e }),
            ++this.frameCount_,
            this.compactTimestamps_());
        }
      }),
      (_h = Wu("fps")),
      (yh = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(_h()),
            e.viewProps.bindClassModifiers(this.element),
            (this.graphElement = t.createElement("div")),
            this.graphElement.classList.add(_h("g")),
            this.element.appendChild(this.graphElement));
          const n = t.createElement("div");
          (n.classList.add(_h("l")), this.element.appendChild(n));
          const i = t.createElement("span");
          (i.classList.add(_h("v")),
            (i.textContent = "--"),
            n.appendChild(i),
            (this.valueElement = i));
          const r = t.createElement("span");
          (r.classList.add(_h("u")), (r.textContent = "FPS"), n.appendChild(r));
        }
      }),
      (xh = class {
        constructor(t, e) {
          ((this.stopwatch_ = new wh()),
            (this.onTick_ = this.onTick_.bind(this)),
            (this.ticker = e.ticker),
            this.ticker.emitter.on("tick", this.onTick_),
            (this.props = e.props),
            (this.value_ = e.value),
            (this.viewProps = e.viewProps),
            (this.view = new yh(t, { viewProps: this.viewProps })),
            (this.graphC_ = new Gp(t, {
              formatter: _u(0),
              props: this.props,
              rows: e.rows,
              value: this.value_,
              viewProps: this.viewProps,
            })),
            this.view.graphElement.appendChild(this.graphC_.view.element),
            this.viewProps.handleDispose(() => {
              (this.graphC_.viewProps.set("disposed", !0),
                this.ticker.dispose());
            }));
        }
        get fps() {
          return this.stopwatch_.fps;
        }
        begin() {
          this.stopwatch_.begin(new Date());
        }
        end() {
          this.stopwatch_.end(new Date());
        }
        onTick_() {
          const t = this.fps;
          if (null !== t) {
            const e = this.value_.rawValue;
            ((this.value_.rawValue = (function (t, e) {
              const n = [...Qu(t), e];
              return (
                n.length > t.length
                  ? n.splice(0, n.length - t.length)
                  : Xu(n, t.length),
                n
              );
            })(e, t)),
              (this.view.valueElement.textContent = t.toFixed(0)));
          }
        }
      }),
      (Ch = class extends zl {
        constructor(t, e) {
          const n = e.valueController,
            i = new Al(t, {
              blade: e.blade,
              props: e.labelProps,
              valueController: n,
            });
          (super({ blade: e.blade, view: i.view, viewProps: n.viewProps }),
            (this.valueController = n),
            (this.labelController = i));
        }
      }),
      (Ph = ed({
        id: "fpsgraph",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            view: t.required.constant("fpsgraph"),
            interval: t.optional.number,
            label: t.optional.string,
            rows: t.optional.number,
            max: t.optional.number,
            min: t.optional.number,
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          var e, n, i, r;
          const s = null !== (e = t.params.interval) && void 0 !== e ? e : 500;
          return new Ch(t.document, {
            blade: t.blade,
            labelProps: pl.fromObject({ label: t.params.label }),
            valueController: new xh(t.document, {
              props: pl.fromObject({
                max: null !== (n = t.params.max) && void 0 !== n ? n : 90,
                min: null !== (i = t.params.min) && void 0 !== i ? i : 0,
              }),
              rows: null !== (r = t.params.rows) && void 0 !== r ? r : 2,
              ticker: am(t.document, s),
              value: nu(Ju(80)),
              viewProps: t.viewProps,
            }),
          });
        },
        api: (t) => (t.controller instanceof Ch ? new bh(t.controller) : null),
      })),
      (Eh = class {
        constructor(t, e) {
          ((this.min = t), (this.max = e));
        }
        static isObject(t) {
          if ("object" != typeof t || null === t) return !1;
          const e = t.min,
            n = t.max;
          return "number" == typeof e && "number" == typeof n;
        }
        static equals(t, e) {
          return t.min === e.min && t.max === e.max;
        }
        get length() {
          return this.max - this.min;
        }
        toObject() {
          return { min: this.min, max: this.max };
        }
      }),
      (kh = {
        fromComponents: (t) => new Eh(t[0], t[1]),
        toComponents: (t) => [t.min, t.max],
      }),
      (Sh = class {
        constructor(t) {
          this.edge = t;
        }
        constrain(t) {
          var e, n, i, r, s, o, a, l;
          if (t.min <= t.max)
            return new Eh(
              null !==
                (n =
                  null === (e = this.edge) || void 0 === e
                    ? void 0
                    : e.constrain(t.min)) && void 0 !== n
                ? n
                : t.min,
              null !==
                (r =
                  null === (i = this.edge) || void 0 === i
                    ? void 0
                    : i.constrain(t.max)) && void 0 !== r
                ? r
                : t.max,
            );
          const c = (t.min + t.max) / 2;
          return new Eh(
            null !==
              (o =
                null === (s = this.edge) || void 0 === s
                  ? void 0
                  : s.constrain(c)) && void 0 !== o
              ? o
              : c,
            null !==
              (l =
                null === (a = this.edge) || void 0 === a
                  ? void 0
                  : a.constrain(c)) && void 0 !== l
              ? l
              : c,
          );
        }
      }),
      (Vh = Wu("rsltxt")),
      (Mh = class {
        constructor(t, e) {
          ((this.sliderView_ = e.sliderView),
            (this.textView_ = e.textView),
            (this.element = t.createElement("div")),
            this.element.classList.add(Vh()));
          const n = t.createElement("div");
          (n.classList.add(Vh("s")),
            n.appendChild(this.sliderView_.element),
            this.element.appendChild(n));
          const i = t.createElement("div");
          (i.classList.add(Vh("t")),
            i.appendChild(this.textView_.element),
            this.element.appendChild(i));
        }
      }),
      (Lh = Wu("rsl")),
      (Dh = class {
        constructor(t, e) {
          ((this.onSliderPropsChange_ = this.onSliderPropsChange_.bind(this)),
            (this.onValueChange_ = this.onValueChange_.bind(this)),
            (this.sliderProps_ = e.sliderProps),
            this.sliderProps_.emitter.on("change", this.onSliderPropsChange_),
            (this.element = t.createElement("div")),
            this.element.classList.add(Lh()),
            e.viewProps.bindClassModifiers(this.element),
            (this.value_ = e.value),
            this.value_.emitter.on("change", this.onValueChange_));
          const n = t.createElement("div");
          (n.classList.add(Lh("t")),
            this.element.appendChild(n),
            (this.trackElement = n));
          const i = t.createElement("div");
          (i.classList.add(Lh("b")), n.appendChild(i), (this.barElement = i));
          const r = ["min", "max"].map((e) => {
            const i = t.createElement("div");
            return (i.classList.add(Lh("k"), Lh("k", e)), n.appendChild(i), i);
          });
          ((this.knobElements = [r[0], r[1]]), this.update_());
        }
        valueToX_(t) {
          return (
            100 *
            Cu(
              yu(
                t,
                this.sliderProps_.get("min"),
                this.sliderProps_.get("max"),
                0,
                1,
              ),
              0,
              1,
            )
          );
        }
        update_() {
          const t = this.value_.rawValue;
          0 === t.length
            ? this.element.classList.add(Lh(void 0, "zero"))
            : this.element.classList.remove(Lh(void 0, "zero"));
          const e = [this.valueToX_(t.min), this.valueToX_(t.max)];
          ((this.barElement.style.left = `${e[0]}%`),
            (this.barElement.style.right = 100 - e[1] + "%"),
            this.knobElements.forEach((t, n) => {
              t.style.left = `${e[n]}%`;
            }));
        }
        onSliderPropsChange_() {
          this.update_();
        }
        onValueChange_() {
          this.update_();
        }
      }),
      (Oh = class {
        constructor(t, e) {
          ((this.grabbing_ = null),
            (this.grabOffset_ = 0),
            (this.onPointerDown_ = this.onPointerDown_.bind(this)),
            (this.onPointerMove_ = this.onPointerMove_.bind(this)),
            (this.onPointerUp_ = this.onPointerUp_.bind(this)),
            (this.sliderProps = e.sliderProps),
            (this.viewProps = e.viewProps),
            (this.value = e.value),
            (this.view = new Dh(t, {
              sliderProps: this.sliderProps,
              value: this.value,
              viewProps: e.viewProps,
            })));
          const n = new Dc(this.view.trackElement);
          (n.emitter.on("down", this.onPointerDown_),
            n.emitter.on("move", this.onPointerMove_),
            n.emitter.on("up", this.onPointerUp_));
        }
        ofs_() {
          return "min" === this.grabbing_
            ? this.view.knobElements[0].getBoundingClientRect().width / 2
            : "max" === this.grabbing_
              ? -this.view.knobElements[1].getBoundingClientRect().width / 2
              : 0;
        }
        valueFromData_(t) {
          return t.point
            ? yu(
                (t.point.x + this.ofs_()) / t.bounds.width,
                0,
                1,
                this.sliderProps.get("min"),
                this.sliderProps.get("max"),
              )
            : null;
        }
        onPointerDown_(t) {
          if (!t.data.point) return;
          const e = t.data.point.x / t.data.bounds.width,
            n = this.value.rawValue,
            i = this.sliderProps.get("min"),
            r = this.sliderProps.get("max"),
            s = yu(n.min, i, r, 0, 1),
            o = yu(n.max, i, r, 0, 1);
          Math.abs(o - e) <= 0.025
            ? (this.grabbing_ = "max")
            : Math.abs(s - e) <= 0.025
              ? (this.grabbing_ = "min")
              : e >= s && e <= o
                ? ((this.grabbing_ = "length"),
                  (this.grabOffset_ = yu(e - s, 0, 1, 0, r - i)))
                : e < s
                  ? ((this.grabbing_ = "min"), this.onPointerMove_(t))
                  : e > o && ((this.grabbing_ = "max"), this.onPointerMove_(t));
        }
        applyPointToValue_(t, e) {
          const n = this.valueFromData_(t);
          if (null === n) return;
          const i = this.sliderProps.get("min"),
            r = this.sliderProps.get("max");
          if ("min" === this.grabbing_)
            this.value.setRawValue(new Eh(n, this.value.rawValue.max), e);
          else if ("max" === this.grabbing_)
            this.value.setRawValue(new Eh(this.value.rawValue.min, n), e);
          else if ("length" === this.grabbing_) {
            const t = this.value.rawValue.length;
            let s = n - this.grabOffset_,
              o = s + t;
            (s < i ? ((s = i), (o = i + t)) : o > r && ((s = r - t), (o = r)),
              this.value.setRawValue(new Eh(s, o), e));
          }
        }
        onPointerMove_(t) {
          this.applyPointToValue_(t.data, { forceEmit: !1, last: !1 });
        }
        onPointerUp_(t) {
          (this.applyPointToValue_(t.data, { forceEmit: !0, last: !0 }),
            (this.grabbing_ = null));
        }
      }),
      (Th = class {
        constructor(t, e) {
          ((this.value = e.value),
            (this.viewProps = e.viewProps),
            (this.sc_ = new Oh(t, e)));
          const n = { constraint: e.constraint, textProps: e.textProps };
          ((this.tc_ = new Cp(t, {
            assembly: kh,
            axes: [n, n],
            parser: e.parser,
            value: this.value,
            viewProps: e.viewProps,
          })),
            (this.view = new Mh(t, {
              sliderView: this.sc_.view,
              textView: this.tc_.view,
            })));
        }
        get textController() {
          return this.tc_;
        }
      }),
      (Ah = ed({
        id: "input-interval",
        type: "input",
        accept: (t, e) => {
          if (!Eh.isObject(t)) return null;
          const n = ju(e, (t) =>
            Object.assign(Object.assign({}, Du(t)), {
              readonly: t.optional.constant(!1),
            }),
          );
          return n ? { initialValue: new Eh(t.min, t.max), params: n } : null;
        },
        binding: {
          reader: (t) => lm,
          constraint: (t) =>
            (function (t) {
              const e = [],
                n = Mu(t);
              n && e.push(n);
              const i = Vu(t);
              return (i && e.push(i), new Sh(new wc(e)));
            })(t.params),
          equals: Eh.equals,
          writer: (t) => cm,
        },
        controller(t) {
          const e = t.value,
            n = t.constraint;
          if (!(n instanceof Sh)) throw rl.shouldNeverHappen();
          const i = (e.rawValue.min + e.rawValue.max) / 2,
            r = pl.fromObject(Lu(t.params, i)),
            s = n.edge && ld(n.edge, hl);
          if (s)
            return new Th(t.document, {
              constraint: n.edge,
              parser: bu,
              sliderProps: new pl({
                keyScale: r.value("keyScale"),
                max: s.values.value("max"),
                min: s.values.value("min"),
              }),
              textProps: r,
              value: e,
              viewProps: t.viewProps,
            });
          const o = { constraint: n.edge, textProps: r };
          return new Cp(t.document, {
            assembly: kh,
            axes: [o, o],
            parser: bu,
            value: e,
            viewProps: t.viewProps,
          });
        },
      })),
      (jh = class {
        constructor(t) {
          this.controller_ = t;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t) {
          this.controller_.viewProps.set("disabled", t);
        }
        get title() {
          var t;
          return null !== (t = this.controller_.props.get("title")) &&
            void 0 !== t
            ? t
            : "";
        }
        set title(t) {
          this.controller_.props.set("title", t);
        }
      }),
      (Ih = class extends Pl {
        constructor(t, e, n, i, r) {
          (super(t, i, r), (this.cell = e), (this.index = n));
        }
      }),
      (zh = class extends xl {
        constructor(t) {
          (super(t),
            (this.cellToApiMap_ = new Map()),
            this.controller.valueController.cellControllers.forEach((t) => {
              const e = new jh(t);
              this.cellToApiMap_.set(t, e);
            }));
        }
        get value() {
          return this.controller.value;
        }
        cell(t, e) {
          const n = this.controller.valueController,
            i = n.cellControllers[e * n.size[0] + t];
          return this.cellToApiMap_.get(i);
        }
        on(t, e) {
          const n = e.bind(this);
          this.controller.value.emitter.on(t, (t) => {
            const e = this.controller.valueController,
              i = e.findCellByValue(t.rawValue);
            if (!i) return;
            const r = this.cellToApiMap_.get(i);
            if (!r) return;
            const s = e.cellControllers.indexOf(i);
            n(
              new Ih(
                this,
                r,
                [s % e.size[0], Math.floor(s / e.size[0])],
                t.rawValue,
              ),
            );
          });
        }
      }),
      (Bh = Wu("rad")),
      (Uh = class {
        constructor(t, e) {
          ((this.element = t.createElement("div")),
            this.element.classList.add(Bh()),
            e.viewProps.bindClassModifiers(this.element));
          const n = t.createElement("label");
          (n.classList.add(Bh("l")), this.element.appendChild(n));
          const i = t.createElement("input");
          (i.classList.add(Bh("i")),
            (i.name = e.name),
            (i.type = "radio"),
            e.viewProps.bindDisabled(i),
            n.appendChild(i),
            (this.inputElement = i));
          const r = t.createElement("div");
          (r.classList.add(Bh("b")), n.appendChild(r));
          const s = t.createElement("div");
          (s.classList.add(Bh("t")),
            r.appendChild(s),
            Yu(e.props, "title", (t) => {
              s.textContent = t;
            }));
        }
      }),
      (Rh = class {
        constructor(t, e) {
          ((this.props = e.props),
            (this.viewProps = e.viewProps),
            (this.view = new Uh(t, {
              name: e.name,
              props: this.props,
              viewProps: this.viewProps,
            })));
        }
      }),
      (Nh = class {
        constructor(t, e) {
          ((this.cellCs_ = []),
            (this.cellValues_ = []),
            (this.onCellInputChange_ = this.onCellInputChange_.bind(this)),
            (this.size = e.size));
          const [n, i] = this.size;
          for (let r = 0; r < i; r++)
            for (let i = 0; i < n; i++) {
              const n = new Rh(t, {
                name: e.groupName,
                props: pl.fromObject(Object.assign({}, e.cellConfig(i, r))),
                viewProps: ic.create(),
              });
              (this.cellCs_.push(n),
                this.cellValues_.push(e.cellConfig(i, r).value));
            }
          ((this.value = e.value),
            Gu(this.value, (t) => {
              const e = this.findCellByValue(t);
              e && (e.view.inputElement.checked = !0);
            }),
            (this.viewProps = ic.create()),
            (this.view = new Fc(t, {
              viewProps: this.viewProps,
              viewName: "radgrid",
            })),
            (this.view.element.style.gridTemplateColumns = `repeat(${n}, 1fr)`),
            this.cellCs_.forEach((t) => {
              (t.view.inputElement.addEventListener(
                "change",
                this.onCellInputChange_,
              ),
                this.view.element.appendChild(t.view.element));
            }));
        }
        get cellControllers() {
          return this.cellCs_;
        }
        findCellByValue(t) {
          const e = this.cellValues_.findIndex((e) => e === t);
          return e < 0 ? null : this.cellCs_[e];
        }
        onCellInputChange_(t) {
          const e = t.currentTarget,
            n = this.cellCs_.findIndex((t) => t.view.inputElement === e);
          n < 0 || (this.value.rawValue = this.cellValues_[n]);
        }
      }),
      (Fh = ed({
        id: "radiogrid",
        type: "blade",
        accept(t) {
          const e = ju(t, (t) => ({
            cells: t.required.function,
            groupName: t.required.string,
            size: t.required.array(t.required.number),
            value: t.required.raw,
            view: t.required.constant("radiogrid"),
            label: t.optional.string,
          }));
          return e ? { params: e } : null;
        },
        controller(t) {
          const e = nu(t.params.value);
          return new Bl(t.document, {
            blade: t.blade,
            props: pl.fromObject({ label: t.params.label }),
            value: e,
            valueController: new Nh(t.document, {
              groupName: t.params.groupName,
              cellConfig: t.params.cells,
              size: t.params.size,
              value: e,
            }),
          });
        },
        api: (t) =>
          t.controller instanceof Bl &&
          t.controller.valueController instanceof Nh
            ? new zh(t.controller)
            : null,
      })),
      (Kh = pm({
        isType: (t) => "number" == typeof t,
        binding: { reader: (t) => wu, writer: (t) => Vd },
      })),
      ($h = pm({
        isType: (t) => "string" == typeof t,
        binding: { reader: (t) => md, writer: (t) => Vd },
      })),
      (qh = pm({
        isType: (t) => "boolean" == typeof t,
        binding: { reader: (t) => ud, writer: (t) => Vd },
      })),
      (Hh = "essentials"),
      (Gh =
        '.tp-cbzgv,.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{background-color:var(--btn-bg);border-radius:var(--bld-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--cnt-usz);line-height:var(--cnt-usz);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-radv_b:hover,.tp-rslv_k:hover,.tp-cbzv_b:hover{background-color:var(--btn-bg-h)}.tp-radv_b:focus,.tp-rslv_k:focus,.tp-cbzv_b:focus{background-color:var(--btn-bg-f)}.tp-radv_b:active,.tp-rslv_k:active,.tp-cbzv_b:active{background-color:var(--btn-bg-a)}.tp-radv_b:disabled,.tp-rslv_k:disabled,.tp-cbzv_b:disabled{opacity:.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--cnt-usz);line-height:var(--cnt-usz);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:.5}.tp-btngridv{border-radius:var(--bld-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--cnt-usz)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--cnt-usp);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1 * var(--cnt-hp));position:absolute;right:calc(-1 * var(--cnt-hp));top:var(--cnt-usz)}.tp-cbzpv_t{margin-top:var(--cnt-usp)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--cnt-usz) * 5);width:100%}.tp-cbzgv_u{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:rgba(0,0,0,0);stroke:var(--in-fg)}.tp-cbzgv_v{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity .2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:.2em;opacity:.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:.5}.tp-rslv_t{height:calc(var(--cnt-usz));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--cnt-usz) - 8px);margin-top:calc((var(--cnt-usz) - 8px)/-2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:.5}.tp-radgridv{border-radius:var(--bld-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:.5}.tp-radgridv .tp-radv_b{border-radius:0}'),
      (Yh = [Zp, gh, Ph, Ah, Fh, qh, Kh, $h]));
  }),
  fm = l({ UI: () => hm }),
  gm = o(() => {
    (Wh(),
      mm(),
      (hm = new Kr({ title: "minhub" })).registerPlugin(Xh),
      (um = hm.element),
      Object.assign(um.style, {
        position: "fixed",
        willChange: "transform",
        zIndex: "999999999",
      }),
      ((dm = document.createElement("style")).textContent =
        "\n:root {\n  --tp-base-background-color: hsla(0, 0%, 0%, 1);\n  --tp-base-shadow-color: hsla(0, 0%, 0%, 0.2);\n\n  --tp-button-background-color: hsla(0, 0%, 70%, 1);\n  --tp-button-background-color-active: hsla(0, 0%, 85%, 1);\n  --tp-button-background-color-focus: hsla(0, 0%, 80%, 1);\n  --tp-button-background-color-hover: hsla(0, 0%, 75%, 1);\n  --tp-button-foreground-color: hsla(0, 0%, 0%, 1);\n\n  --tp-container-background-color: hsla(0, 0%, 10%, 1);\n  --tp-container-background-color-active: hsla(0, 0%, 25%, 1);\n  --tp-container-background-color-focus: hsla(0, 0%, 20%, 1);\n  --tp-container-background-color-hover: hsla(0, 0%, 15%, 1);\n  --tp-container-foreground-color: hsla(0, 0%, 50%, 1);\n\n  --tp-groove-foreground-color: hsla(0, 0%, 10%, 1);\n\n  --tp-input-background-color: hsla(0, 0%, 10%, 1);\n  --tp-input-background-color-active: hsla(0, 0%, 25%, 1);\n  --tp-input-background-color-focus: hsla(0, 0%, 20%, 1);\n  --tp-input-background-color-hover: hsla(0, 0%, 15%, 1);\n  --tp-input-foreground-color: hsla(0, 0%, 70%, 1);\n\n  --tp-label-foreground-color: hsla(0, 0%, 50%, 1);\n\n  --tp-monitor-background-color: hsla(0, 0%, 8%, 1);\n  --tp-monitor-foreground-color: hsla(0, 0%, 48%, 1);\n}\n"),
      document.head.appendChild(dm),
      ((vm = um.querySelector(".tp-rotv_t")).style.cursor = "grab"),
      vm.addEventListener("click", (t) => {
        (t.preventDefault(), t.stopPropagation());
      }));
  }),
  bm = a((t, e) => {
    var n, i;
    ((n = t),
      (i = function () {
        function t(t, e) {
          var n = Object.keys(t);
          if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(t);
            (e &&
              (i = i.filter(function (e) {
                return Object.getOwnPropertyDescriptor(t, e).enumerable;
              })),
              n.push.apply(n, i));
          }
          return n;
        }
        function n(e) {
          for (var n = 1; n < arguments.length; n++) {
            var i = null != arguments[n] ? arguments[n] : {};
            n % 2
              ? t(Object(i), !0).forEach(function (t) {
                  a(e, t, i[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(i),
                  )
                : t(Object(i)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(i, t),
                    );
                  });
          }
          return e;
        }
        function i(t) {
          return (
            (i =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      "function" == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? "symbol"
                      : typeof t;
                  }),
            i(t)
          );
        }
        function r(t, e) {
          if (!(t instanceof e))
            throw new TypeError("Cannot call a class as a function");
        }
        function s(t, e) {
          for (var n = 0; n < e.length; n++) {
            var i = e[n];
            ((i.enumerable = i.enumerable || !1),
              (i.configurable = !0),
              "value" in i && (i.writable = !0),
              Object.defineProperty(t, v(i.key), i));
          }
        }
        function o(t, e, n) {
          return (
            e && s(t.prototype, e),
            n && s(t, n),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            t
          );
        }
        function a(t, e, n) {
          return (
            (e = v(e)) in t
              ? Object.defineProperty(t, e, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (t[e] = n),
            t
          );
        }
        function l(t, e) {
          if ("function" != typeof e && null !== e)
            throw new TypeError(
              "Super expression must either be null or a function",
            );
          ((t.prototype = Object.create(e && e.prototype, {
            constructor: { value: t, writable: !0, configurable: !0 },
          })),
            Object.defineProperty(t, "prototype", { writable: !1 }),
            e && p(t, e));
        }
        function c(t) {
          return (
            (c = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            c(t)
          );
        }
        function p(t, e) {
          return (
            (p = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, e) {
                  return ((t.__proto__ = e), t);
                }),
            p(t, e)
          );
        }
        function h(t) {
          if (void 0 === t)
            throw new ReferenceError(
              "this hasn't been initialised - super() hasn't been called",
            );
          return t;
        }
        function u(t) {
          var e = (function () {
            if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
            if (Reflect.construct.sham) return !1;
            if ("function" == typeof Proxy) return !0;
            try {
              return (
                Boolean.prototype.valueOf.call(
                  Reflect.construct(Boolean, [], function () {}),
                ),
                !0
              );
            } catch (t) {
              return !1;
            }
          })();
          return function () {
            var n,
              i = c(t);
            if (e) {
              var r = c(this).constructor;
              n = Reflect.construct(i, arguments, r);
            } else n = i.apply(this, arguments);
            return (function (t, e) {
              if (e && ("object" == typeof e || "function" == typeof e))
                return e;
              if (void 0 !== e)
                throw new TypeError(
                  "Derived constructors may only return object or undefined",
                );
              return h(t);
            })(this, n);
          };
        }
        function d() {
          return (
            (d =
              "undefined" != typeof Reflect && Reflect.get
                ? Reflect.get.bind()
                : function (t, e, n) {
                    var i = (function (t, e) {
                      for (
                        ;
                        !Object.prototype.hasOwnProperty.call(t, e) &&
                        null !== (t = c(t));
                      );
                      return t;
                    })(t, e);
                    if (i) {
                      var r = Object.getOwnPropertyDescriptor(i, e);
                      return r.get
                        ? r.get.call(arguments.length < 3 ? t : n)
                        : r.value;
                    }
                  }),
            d.apply(this, arguments)
          );
        }
        function v(t) {
          var e = (function (t) {
            if ("object" != typeof t || null === t) return t;
            var e = t[Symbol.toPrimitive];
            if (void 0 !== e) {
              var n = e.call(t, "string");
              if ("object" != typeof n) return n;
              throw new TypeError(
                "@@toPrimitive must return a primitive value.",
              );
            }
            return String(t);
          })(t);
          return "symbol" == typeof e ? e : e + "";
        }
        var m = function (t) {
            return !(!t || !t.Window) && t instanceof t.Window;
          },
          f = void 0,
          g = void 0;
        function b(t) {
          f = t;
          var e = t.document.createTextNode("");
          (e.ownerDocument !== t.document &&
            "function" == typeof t.wrap &&
            t.wrap(e) === e &&
            (t = t.wrap(t)),
            (g = t));
        }
        function w(t) {
          return m(t) ? t : (t.ownerDocument || t).defaultView || g.window;
        }
        "undefined" != typeof window && window && b(window);
        var _ = function (t) {
            return !!t && "object" === i(t);
          },
          y = function (t) {
            return "function" == typeof t;
          },
          x = function (t) {
            return t === g || m(t);
          },
          C = function (t) {
            return _(t) && 11 === t.nodeType;
          },
          P = _,
          E = y,
          k = function (t) {
            return "number" == typeof t;
          },
          S = function (t) {
            return "boolean" == typeof t;
          },
          V = function (t) {
            return "string" == typeof t;
          },
          M = function (t) {
            if (!t || "object" !== i(t)) return !1;
            var e = w(t) || g;
            return /object|function/.test(
              "undefined" == typeof Element ? "undefined" : i(Element),
            )
              ? t instanceof Element || t instanceof e.Element
              : 1 === t.nodeType && "string" == typeof t.nodeName;
          },
          L = function (t) {
            return (
              _(t) &&
              !!t.constructor &&
              /function Object\b/.test(t.constructor.toString())
            );
          },
          D = function (t) {
            return _(t) && void 0 !== t.length && y(t.splice);
          };
        function O(t) {
          var e = t.interaction;
          if ("drag" === e.prepared.name) {
            var n = e.prepared.axis;
            "x" === n
              ? ((e.coords.cur.page.y = e.coords.start.page.y),
                (e.coords.cur.client.y = e.coords.start.client.y),
                (e.coords.velocity.client.y = 0),
                (e.coords.velocity.page.y = 0))
              : "y" === n &&
                ((e.coords.cur.page.x = e.coords.start.page.x),
                (e.coords.cur.client.x = e.coords.start.client.x),
                (e.coords.velocity.client.x = 0),
                (e.coords.velocity.page.x = 0));
          }
        }
        function T(t) {
          var e = t.iEvent,
            n = t.interaction;
          if ("drag" === n.prepared.name) {
            var i = n.prepared.axis;
            if ("x" === i || "y" === i) {
              var r = "x" === i ? "y" : "x";
              ((e.page[r] = n.coords.start.page[r]),
                (e.client[r] = n.coords.start.client[r]),
                (e.delta[r] = 0));
            }
          }
        }
        var A = {
            id: "actions/drag",
            install: function (t) {
              var e = t.actions,
                n = t.Interactable,
                i = t.defaults;
              ((n.prototype.draggable = A.draggable),
                (e.map.drag = A),
                (e.methodDict.drag = "draggable"),
                (i.actions.drag = A.defaults));
            },
            listeners: {
              "interactions:before-action-move": O,
              "interactions:action-resume": O,
              "interactions:action-move": T,
              "auto-start:check": function (t) {
                var e = t.interaction,
                  n = t.interactable,
                  i = t.buttons,
                  r = n.options.drag;
                if (
                  r &&
                  r.enabled &&
                  (!e.pointerIsDown ||
                    !/mouse|pointer/.test(e.pointerType) ||
                    0 != (i & n.options.drag.mouseButtons))
                )
                  return (
                    (t.action = {
                      name: "drag",
                      axis: "start" === r.lockAxis ? r.startAxis : r.lockAxis,
                    }),
                    !1
                  );
              },
            },
            draggable: function (t) {
              return P(t)
                ? ((this.options.drag.enabled = !1 !== t.enabled),
                  this.setPerAction("drag", t),
                  this.setOnEvents("drag", t),
                  /^(xy|x|y|start)$/.test(t.lockAxis) &&
                    (this.options.drag.lockAxis = t.lockAxis),
                  /^(xy|x|y)$/.test(t.startAxis) &&
                    (this.options.drag.startAxis = t.startAxis),
                  this)
                : S(t)
                  ? ((this.options.drag.enabled = t), this)
                  : this.options.drag;
            },
            beforeMove: O,
            move: T,
            defaults: { startAxis: "xy", lockAxis: "xy" },
            getCursor: function () {
              return "move";
            },
            filterEventType: function (t) {
              return 0 === t.search("drag");
            },
          },
          j = A,
          I = {
            init: function (t) {
              var e = t;
              ((I.document = e.document),
                (I.DocumentFragment = e.DocumentFragment || z),
                (I.SVGElement = e.SVGElement || z),
                (I.SVGSVGElement = e.SVGSVGElement || z),
                (I.SVGElementInstance = e.SVGElementInstance || z),
                (I.Element = e.Element || z),
                (I.HTMLElement = e.HTMLElement || I.Element),
                (I.Event = e.Event),
                (I.Touch = e.Touch || z),
                (I.PointerEvent = e.PointerEvent || e.MSPointerEvent));
            },
            document: null,
            DocumentFragment: null,
            SVGElement: null,
            SVGSVGElement: null,
            SVGElementInstance: null,
            Element: null,
            HTMLElement: null,
            Event: null,
            Touch: null,
            PointerEvent: null,
          };
        function z() {}
        var B = I,
          U = {
            init: function (t) {
              var e = B.Element,
                n = t.navigator || {};
              ((U.supportsTouch =
                "ontouchstart" in t ||
                (E(t.DocumentTouch) && B.document instanceof t.DocumentTouch)),
                (U.supportsPointerEvent =
                  !1 !== n.pointerEnabled && !!B.PointerEvent),
                (U.isIOS = /iP(hone|od|ad)/.test(n.platform)),
                (U.isIOS7 =
                  /iP(hone|od|ad)/.test(n.platform) &&
                  /OS 7[^\d]/.test(n.appVersion)),
                (U.isIe9 = /MSIE 9/.test(n.userAgent)),
                (U.isOperaMobile =
                  "Opera" === n.appName &&
                  U.supportsTouch &&
                  /Presto/.test(n.userAgent)),
                (U.prefixedMatchesSelector =
                  "matches" in e.prototype
                    ? "matches"
                    : "webkitMatchesSelector" in e.prototype
                      ? "webkitMatchesSelector"
                      : "mozMatchesSelector" in e.prototype
                        ? "mozMatchesSelector"
                        : "oMatchesSelector" in e.prototype
                          ? "oMatchesSelector"
                          : "msMatchesSelector"),
                (U.pEventTypes = U.supportsPointerEvent
                  ? B.PointerEvent === t.MSPointerEvent
                    ? {
                        up: "MSPointerUp",
                        down: "MSPointerDown",
                        over: "mouseover",
                        out: "mouseout",
                        move: "MSPointerMove",
                        cancel: "MSPointerCancel",
                      }
                    : {
                        up: "pointerup",
                        down: "pointerdown",
                        over: "pointerover",
                        out: "pointerout",
                        move: "pointermove",
                        cancel: "pointercancel",
                      }
                  : null),
                (U.wheelEvent =
                  B.document && "onmousewheel" in B.document
                    ? "mousewheel"
                    : "wheel"));
            },
            supportsTouch: null,
            supportsPointerEvent: null,
            isIOS7: null,
            isIOS: null,
            isIe9: null,
            isOperaMobile: null,
            prefixedMatchesSelector: null,
            pEventTypes: null,
            wheelEvent: null,
          },
          R = U;
        function N(t, e) {
          if (t.contains) return t.contains(e);
          for (; e;) {
            if (e === t) return !0;
            e = e.parentNode;
          }
          return !1;
        }
        function F(t, e) {
          for (; M(t);) {
            if ($(t, e)) return t;
            t = K(t);
          }
          return null;
        }
        function K(t) {
          var e = t.parentNode;
          if (C(e)) {
            for (; (e = e.host) && C(e););
            return e;
          }
          return e;
        }
        function $(t, e) {
          return (
            g !== f && (e = e.replace(/\/deep\//g, " ")),
            t[R.prefixedMatchesSelector](e)
          );
        }
        var q = function (t) {
          return t.parentNode || t.host;
        };
        function H(t, e) {
          for (
            var n, i = [], r = t;
            (n = q(r)) && r !== e && n !== r.ownerDocument;
          )
            (i.unshift(r), (r = n));
          return i;
        }
        function G(t, e, n) {
          for (; M(t);) {
            if ($(t, e)) return !0;
            if ((t = K(t)) === n) return $(t, e);
          }
          return !1;
        }
        function Y(t) {
          return t.correspondingUseElement || t;
        }
        function W(t) {
          var e =
            t instanceof B.SVGElement
              ? t.getBoundingClientRect()
              : t.getClientRects()[0];
          return (
            e && {
              left: e.left,
              right: e.right,
              top: e.top,
              bottom: e.bottom,
              width: e.width || e.right - e.left,
              height: e.height || e.bottom - e.top,
            }
          );
        }
        function X(t) {
          var e,
            n = W(t);
          if (!R.isIOS7 && n) {
            var i = {
              x:
                (e = (e = w(t)) || g).scrollX ||
                e.document.documentElement.scrollLeft,
              y: e.scrollY || e.document.documentElement.scrollTop,
            };
            ((n.left += i.x),
              (n.right += i.x),
              (n.top += i.y),
              (n.bottom += i.y));
          }
          return n;
        }
        function J(t) {
          for (var e = []; t;) (e.push(t), (t = K(t)));
          return e;
        }
        function Q(t) {
          return !!V(t) && (B.document.querySelector(t), !0);
        }
        function Z(t, e) {
          for (var n in e) t[n] = e[n];
          return t;
        }
        function tt(t, e, n) {
          return "parent" === t ? K(n) : "self" === t ? e.getRect(n) : F(n, t);
        }
        function et(t, e, n, i) {
          var r = t;
          return (
            V(r) ? (r = tt(r, e, n)) : E(r) && (r = r.apply(void 0, i)),
            M(r) && (r = X(r)),
            r
          );
        }
        function nt(t) {
          return t && { x: "x" in t ? t.x : t.left, y: "y" in t ? t.y : t.top };
        }
        function it(t) {
          return (
            !t ||
              ("x" in t && "y" in t) ||
              (((t = Z({}, t)).x = t.left || 0),
              (t.y = t.top || 0),
              (t.width = t.width || (t.right || 0) - t.x),
              (t.height = t.height || (t.bottom || 0) - t.y)),
            t
          );
        }
        function rt(t, e, n) {
          (t.left && (e.left += n.x),
            t.right && (e.right += n.x),
            t.top && (e.top += n.y),
            t.bottom && (e.bottom += n.y),
            (e.width = e.right - e.left),
            (e.height = e.bottom - e.top));
        }
        function st(t, e, n) {
          var i = n && t.options[n];
          return (
            nt(et((i && i.origin) || t.options.origin, t, e, [t && e])) || {
              x: 0,
              y: 0,
            }
          );
        }
        function ot(t, e) {
          var n =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : function (t) {
                    return !0;
                  },
            i = arguments.length > 3 ? arguments[3] : void 0;
          if (
            ((i = i || {}), V(t) && -1 !== t.search(" ") && (t = at(t)), D(t))
          )
            return (
              t.forEach(function (t) {
                return ot(t, e, n, i);
              }),
              i
            );
          if ((P(t) && ((e = t), (t = "")), E(e) && n(t)))
            ((i[t] = i[t] || []), i[t].push(e));
          else if (D(e))
            for (var r = 0, s = e; r < s.length; r++) {
              var o = s[r];
              ot(t, o, n, i);
            }
          else if (P(e))
            for (var a in e)
              ot(
                at(a).map(function (e) {
                  return "".concat(t).concat(e);
                }),
                e[a],
                n,
                i,
              );
          return i;
        }
        function at(t) {
          return t.trim().split(/ +/);
        }
        var lt = function (t, e) {
            return Math.sqrt(t * t + e * e);
          },
          ct = ["webkit", "moz"];
        function pt(t, e) {
          t.__set || (t.__set = {});
          var n = function (n) {
            if (
              ct.some(function (t) {
                return 0 === n.indexOf(t);
              })
            )
              return 1;
            "function" != typeof t[n] &&
              "__set" !== n &&
              Object.defineProperty(t, n, {
                get: function () {
                  return n in t.__set ? t.__set[n] : (t.__set[n] = e[n]);
                },
                set: function (e) {
                  t.__set[n] = e;
                },
                configurable: !0,
              });
          };
          for (var i in e) n(i);
          return t;
        }
        function ht(t, e) {
          ((t.page = t.page || {}),
            (t.page.x = e.page.x),
            (t.page.y = e.page.y),
            (t.client = t.client || {}),
            (t.client.x = e.client.x),
            (t.client.y = e.client.y),
            (t.timeStamp = e.timeStamp));
        }
        function ut(t) {
          ((t.page.x = 0), (t.page.y = 0), (t.client.x = 0), (t.client.y = 0));
        }
        function dt(t) {
          return t instanceof B.Event || t instanceof B.Touch;
        }
        function vt(t, e, n) {
          return (
            (t = t || "page"),
            ((n = n || {}).x = e[t + "X"]),
            (n.y = e[t + "Y"]),
            n
          );
        }
        function mt(t, e) {
          return (
            (e = e || { x: 0, y: 0 }),
            R.isOperaMobile && dt(t)
              ? (vt("screen", t, e),
                (e.x += window.scrollX),
                (e.y += window.scrollY))
              : vt("page", t, e),
            e
          );
        }
        function ft(t) {
          return k(t.pointerId) ? t.pointerId : t.identifier;
        }
        function gt(t) {
          var e = [];
          return (
            D(t)
              ? ((e[0] = t[0]), (e[1] = t[1]))
              : "touchend" === t.type
                ? 1 === t.touches.length
                  ? ((e[0] = t.touches[0]), (e[1] = t.changedTouches[0]))
                  : 0 === t.touches.length &&
                    ((e[0] = t.changedTouches[0]), (e[1] = t.changedTouches[1]))
                : ((e[0] = t.touches[0]), (e[1] = t.touches[1])),
            e
          );
        }
        function bt(t) {
          for (
            var e = {
                pageX: 0,
                pageY: 0,
                clientX: 0,
                clientY: 0,
                screenX: 0,
                screenY: 0,
              },
              n = 0;
            n < t.length;
            n++
          ) {
            var i = t[n];
            for (var r in e) e[r] += i[r];
          }
          for (var s in e) e[s] /= t.length;
          return e;
        }
        function wt(t) {
          if (!t.length) return null;
          var e = gt(t),
            n = Math.min(e[0].pageX, e[1].pageX),
            i = Math.min(e[0].pageY, e[1].pageY),
            r = Math.max(e[0].pageX, e[1].pageX),
            s = Math.max(e[0].pageY, e[1].pageY);
          return {
            x: n,
            y: i,
            left: n,
            top: i,
            right: r,
            bottom: s,
            width: r - n,
            height: s - i,
          };
        }
        function _t(t, e) {
          var n = e + "X",
            i = e + "Y",
            r = gt(t);
          return lt(r[0][n] - r[1][n], r[0][i] - r[1][i]);
        }
        function yt(t, e) {
          var n = e + "X",
            i = e + "Y",
            r = gt(t),
            s = r[1][n] - r[0][n],
            o = r[1][i] - r[0][i];
          return (180 * Math.atan2(o, s)) / Math.PI;
        }
        function xt(t) {
          return V(t.pointerType)
            ? t.pointerType
            : k(t.pointerType)
              ? [void 0, void 0, "touch", "pen", "mouse"][t.pointerType]
              : /touch/.test(t.type || "") || t instanceof B.Touch
                ? "touch"
                : "mouse";
        }
        function Ct(t) {
          var e = E(t.composedPath) ? t.composedPath() : t.path;
          return [Y(e ? e[0] : t.target), Y(t.currentTarget)];
        }
        var Pt = (function () {
          function t(e) {
            (r(this, t),
              (this.immediatePropagationStopped = !1),
              (this.propagationStopped = !1),
              (this._interaction = e));
          }
          return (
            o(t, [
              { key: "preventDefault", value: function () {} },
              {
                key: "stopPropagation",
                value: function () {
                  this.propagationStopped = !0;
                },
              },
              {
                key: "stopImmediatePropagation",
                value: function () {
                  this.immediatePropagationStopped = this.propagationStopped =
                    !0;
                },
              },
            ]),
            t
          );
        })();
        Object.defineProperty(Pt.prototype, "interaction", {
          get: function () {
            return this._interaction._proxy;
          },
          set: function () {},
        });
        var Et = function (t, e) {
            for (var n = 0; n < e.length; n++) {
              var i = e[n];
              t.push(i);
            }
            return t;
          },
          kt = function (t) {
            return Et([], t);
          },
          St = function (t, e) {
            for (var n = 0; n < t.length; n++) if (e(t[n], n, t)) return n;
            return -1;
          },
          Vt = function (t, e) {
            return t[St(t, e)];
          },
          Mt = (function (t) {
            l(n, t);
            var e = u(n);
            function n(t, i, s) {
              var o;
              (r(this, n),
                ((o = e.call(this, i._interaction)).dropzone = void 0),
                (o.dragEvent = void 0),
                (o.relatedTarget = void 0),
                (o.draggable = void 0),
                (o.propagationStopped = !1),
                (o.immediatePropagationStopped = !1));
              var a = "dragleave" === s ? t.prev : t.cur,
                l = a.element,
                c = a.dropzone;
              return (
                (o.type = s),
                (o.target = l),
                (o.currentTarget = l),
                (o.dropzone = c),
                (o.dragEvent = i),
                (o.relatedTarget = i.target),
                (o.draggable = i.interactable),
                (o.timeStamp = i.timeStamp),
                o
              );
            }
            return (
              o(n, [
                {
                  key: "reject",
                  value: function () {
                    var t = this,
                      e = this._interaction.dropState;
                    if (
                      "dropactivate" === this.type ||
                      (this.dropzone &&
                        e.cur.dropzone === this.dropzone &&
                        e.cur.element === this.target)
                    )
                      if (
                        ((e.prev.dropzone = this.dropzone),
                        (e.prev.element = this.target),
                        (e.rejected = !0),
                        (e.events.enter = null),
                        this.stopImmediatePropagation(),
                        "dropactivate" === this.type)
                      ) {
                        var i = e.activeDrops,
                          r = St(i, function (e) {
                            var n = e.dropzone,
                              i = e.element;
                            return n === t.dropzone && i === t.target;
                          });
                        e.activeDrops.splice(r, 1);
                        var s = new n(e, this.dragEvent, "dropdeactivate");
                        ((s.dropzone = this.dropzone),
                          (s.target = this.target),
                          this.dropzone.fire(s));
                      } else
                        this.dropzone.fire(
                          new n(e, this.dragEvent, "dragleave"),
                        );
                  },
                },
                { key: "preventDefault", value: function () {} },
                {
                  key: "stopPropagation",
                  value: function () {
                    this.propagationStopped = !0;
                  },
                },
                {
                  key: "stopImmediatePropagation",
                  value: function () {
                    this.immediatePropagationStopped = this.propagationStopped =
                      !0;
                  },
                },
              ]),
              n
            );
          })(Pt);
        function Lt(t, e) {
          for (var n = 0, i = t.slice(); n < i.length; n++) {
            var r = i[n],
              s = r.dropzone,
              o = r.element;
            ((e.dropzone = s),
              (e.target = o),
              s.fire(e),
              (e.propagationStopped = e.immediatePropagationStopped = !1));
          }
        }
        function Dt(t, e) {
          for (
            var n = (function (t, e) {
                for (
                  var n = [], i = 0, r = t.interactables.list;
                  i < r.length;
                  i++
                ) {
                  var s = r[i];
                  if (s.options.drop.enabled) {
                    var o = s.options.drop.accept;
                    if (!(
                      (M(o) && o !== e) ||
                      (V(o) && !$(e, o)) ||
                      (E(o) && !o({ dropzone: s, draggableElement: e }))
                    ))
                      for (
                        var a = 0, l = s.getAllElements();
                        a < l.length;
                        a++
                      ) {
                        var c = l[a];
                        c !== e &&
                          n.push({
                            dropzone: s,
                            element: c,
                            rect: s.getRect(c),
                          });
                      }
                  }
                }
                return n;
              })(t, e),
              i = 0;
            i < n.length;
            i++
          ) {
            var r = n[i];
            r.rect = r.dropzone.getRect(r.element);
          }
          return n;
        }
        function Ot(t, e, n) {
          for (
            var i = t.dropState,
              r = t.interactable,
              s = t.element,
              o = [],
              a = 0,
              l = i.activeDrops;
            a < l.length;
            a++
          ) {
            var c = l[a],
              p = c.dropzone,
              h = c.element,
              u = c.rect,
              d = p.dropCheck(e, n, r, s, h, u);
            o.push(d ? h : null);
          }
          var v = (function (t) {
            for (var e, n, i, r = [], s = 0; s < t.length; s++) {
              var o = t[s],
                a = t[e];
              if (o && s !== e)
                if (a) {
                  var l = q(o),
                    c = q(a);
                  if (l !== o.ownerDocument)
                    if (c !== o.ownerDocument)
                      if (l !== c) {
                        r = r.length ? r : H(a);
                        var p = void 0;
                        if (
                          a instanceof B.HTMLElement &&
                          o instanceof B.SVGElement &&
                          !(o instanceof B.SVGSVGElement)
                        ) {
                          if (o === c) continue;
                          p = o.ownerSVGElement;
                        } else p = o;
                        for (
                          var h = H(p, a.ownerDocument), u = 0;
                          h[u] && h[u] === r[u];
                        )
                          u++;
                        var d = [h[u - 1], h[u], r[u]];
                        if (d[0])
                          for (var v = d[0].lastChild; v;) {
                            if (v === d[1]) {
                              ((e = s), (r = h));
                              break;
                            }
                            if (v === d[2]) break;
                            v = v.previousSibling;
                          }
                      } else
                        ((i = a),
                          (parseInt(
                            w((n = o)).getComputedStyle(n).zIndex,
                            10,
                          ) || 0) >=
                            (parseInt(w(i).getComputedStyle(i).zIndex, 10) ||
                              0) && (e = s));
                    else e = s;
                } else e = s;
            }
            return e;
          })(o);
          return i.activeDrops[v] || null;
        }
        function Tt(t, e, n) {
          var i = t.dropState,
            r = {
              enter: null,
              leave: null,
              activate: null,
              deactivate: null,
              move: null,
              drop: null,
            };
          return (
            "dragstart" === n.type &&
              ((r.activate = new Mt(i, n, "dropactivate")),
              (r.activate.target = null),
              (r.activate.dropzone = null)),
            "dragend" === n.type &&
              ((r.deactivate = new Mt(i, n, "dropdeactivate")),
              (r.deactivate.target = null),
              (r.deactivate.dropzone = null)),
            i.rejected ||
              (i.cur.element !== i.prev.element &&
                (i.prev.dropzone &&
                  ((r.leave = new Mt(i, n, "dragleave")),
                  (n.dragLeave = r.leave.target = i.prev.element),
                  (n.prevDropzone = r.leave.dropzone = i.prev.dropzone)),
                i.cur.dropzone &&
                  ((r.enter = new Mt(i, n, "dragenter")),
                  (n.dragEnter = i.cur.element),
                  (n.dropzone = i.cur.dropzone))),
              "dragend" === n.type &&
                i.cur.dropzone &&
                ((r.drop = new Mt(i, n, "drop")),
                (n.dropzone = i.cur.dropzone),
                (n.relatedTarget = i.cur.element)),
              "dragmove" === n.type &&
                i.cur.dropzone &&
                ((r.move = new Mt(i, n, "dropmove")),
                (n.dropzone = i.cur.dropzone))),
            r
          );
        }
        function At(t, e) {
          var n = t.dropState,
            i = n.activeDrops,
            r = n.cur,
            s = n.prev;
          (e.leave && s.dropzone.fire(e.leave),
            e.enter && r.dropzone.fire(e.enter),
            e.move && r.dropzone.fire(e.move),
            e.drop && r.dropzone.fire(e.drop),
            e.deactivate && Lt(i, e.deactivate),
            (n.prev.dropzone = r.dropzone),
            (n.prev.element = r.element));
        }
        function jt(t, e) {
          var n = t.interaction,
            i = t.iEvent,
            r = t.event;
          if ("dragmove" === i.type || "dragend" === i.type) {
            var s = n.dropState;
            e.dynamicDrop && (s.activeDrops = Dt(e, n.element));
            var o = i,
              a = Ot(n, o, r);
            ((s.rejected =
              s.rejected &&
              !!a &&
              a.dropzone === s.cur.dropzone &&
              a.element === s.cur.element),
              (s.cur.dropzone = a && a.dropzone),
              (s.cur.element = a && a.element),
              (s.events = Tt(n, 0, o)));
          }
        }
        var It = {
            id: "actions/drop",
            install: function (t) {
              var e = t.actions,
                n = t.interactStatic,
                i = t.Interactable,
                r = t.defaults;
              (t.usePlugin(j),
                (i.prototype.dropzone = function (t) {
                  return (function (t, e) {
                    if (P(e)) {
                      if (
                        ((t.options.drop.enabled = !1 !== e.enabled),
                        e.listeners)
                      ) {
                        var n = ot(e.listeners),
                          i = Object.keys(n).reduce(function (t, e) {
                            return (
                              (t[
                                /^(enter|leave)/.test(e)
                                  ? "drag".concat(e)
                                  : /^(activate|deactivate|move)/.test(e)
                                    ? "drop".concat(e)
                                    : e
                              ] = n[e]),
                              t
                            );
                          }, {}),
                          r = t.options.drop.listeners;
                        (r && t.off(r),
                          t.on(i),
                          (t.options.drop.listeners = i));
                      }
                      return (
                        E(e.ondrop) && t.on("drop", e.ondrop),
                        E(e.ondropactivate) &&
                          t.on("dropactivate", e.ondropactivate),
                        E(e.ondropdeactivate) &&
                          t.on("dropdeactivate", e.ondropdeactivate),
                        E(e.ondragenter) && t.on("dragenter", e.ondragenter),
                        E(e.ondragleave) && t.on("dragleave", e.ondragleave),
                        E(e.ondropmove) && t.on("dropmove", e.ondropmove),
                        /^(pointer|center)$/.test(e.overlap)
                          ? (t.options.drop.overlap = e.overlap)
                          : k(e.overlap) &&
                            (t.options.drop.overlap = Math.max(
                              Math.min(1, e.overlap),
                              0,
                            )),
                        "accept" in e && (t.options.drop.accept = e.accept),
                        "checker" in e && (t.options.drop.checker = e.checker),
                        t
                      );
                    }
                    return S(e)
                      ? ((t.options.drop.enabled = e), t)
                      : t.options.drop;
                  })(this, t);
                }),
                (i.prototype.dropCheck = function (t, e, n, i, r, s) {
                  return (function (t, e, n, i, r, s, o) {
                    var a = !1;
                    if (!(o = o || t.getRect(s)))
                      return (
                        !!t.options.drop.checker &&
                        t.options.drop.checker(e, n, a, t, s, i, r)
                      );
                    var l = t.options.drop.overlap;
                    if ("pointer" === l) {
                      var c = st(i, r, "drag"),
                        p = mt(e);
                      ((p.x += c.x), (p.y += c.y));
                      var h = p.x > o.left && p.x < o.right,
                        u = p.y > o.top && p.y < o.bottom;
                      a = h && u;
                    }
                    var d = i.getRect(r);
                    if (d && "center" === l) {
                      var v = d.left + d.width / 2,
                        m = d.top + d.height / 2;
                      a =
                        v >= o.left &&
                        v <= o.right &&
                        m >= o.top &&
                        m <= o.bottom;
                    }
                    return (
                      d &&
                        k(l) &&
                        (a =
                          (Math.max(
                            0,
                            Math.min(o.right, d.right) -
                              Math.max(o.left, d.left),
                          ) *
                            Math.max(
                              0,
                              Math.min(o.bottom, d.bottom) -
                                Math.max(o.top, d.top),
                            )) /
                            (d.width * d.height) >=
                          l),
                      t.options.drop.checker &&
                        (a = t.options.drop.checker(e, n, a, t, s, i, r)),
                      a
                    );
                  })(this, t, e, n, i, r, s);
                }),
                (n.dynamicDrop = function (e) {
                  return S(e) ? ((t.dynamicDrop = e), n) : t.dynamicDrop;
                }),
                Z(e.phaselessTypes, {
                  dragenter: !0,
                  dragleave: !0,
                  dropactivate: !0,
                  dropdeactivate: !0,
                  dropmove: !0,
                  drop: !0,
                }),
                (e.methodDict.drop = "dropzone"),
                (t.dynamicDrop = !1),
                (r.actions.drop = It.defaults));
            },
            listeners: {
              "interactions:before-action-start": function (t) {
                var e = t.interaction;
                "drag" === e.prepared.name &&
                  (e.dropState = {
                    cur: { dropzone: null, element: null },
                    prev: { dropzone: null, element: null },
                    rejected: null,
                    events: null,
                    activeDrops: [],
                  });
              },
              "interactions:after-action-start": function (t, e) {
                var n = t.interaction,
                  i = (t.event, t.iEvent);
                if ("drag" === n.prepared.name) {
                  var r = n.dropState;
                  ((r.activeDrops = []),
                    (r.events = {}),
                    (r.activeDrops = Dt(e, n.element)),
                    (r.events = Tt(n, 0, i)),
                    r.events.activate &&
                      (Lt(r.activeDrops, r.events.activate),
                      e.fire("actions/drop:start", {
                        interaction: n,
                        dragEvent: i,
                      })));
                }
              },
              "interactions:action-move": jt,
              "interactions:after-action-move": function (t, e) {
                var n = t.interaction,
                  i = t.iEvent;
                if ("drag" === n.prepared.name) {
                  var r = n.dropState;
                  (At(n, r.events),
                    e.fire("actions/drop:move", {
                      interaction: n,
                      dragEvent: i,
                    }),
                    (r.events = {}));
                }
              },
              "interactions:action-end": function (t, e) {
                if ("drag" === t.interaction.prepared.name) {
                  var n = t.interaction,
                    i = t.iEvent;
                  (jt(t, e),
                    At(n, n.dropState.events),
                    e.fire("actions/drop:end", {
                      interaction: n,
                      dragEvent: i,
                    }));
                }
              },
              "interactions:stop": function (t) {
                var e = t.interaction;
                if ("drag" === e.prepared.name) {
                  var n = e.dropState;
                  n &&
                    ((n.activeDrops = null),
                    (n.events = null),
                    (n.cur.dropzone = null),
                    (n.cur.element = null),
                    (n.prev.dropzone = null),
                    (n.prev.element = null),
                    (n.rejected = !1));
                }
              },
            },
            getActiveDrops: Dt,
            getDrop: Ot,
            getDropEvents: Tt,
            fireDropEvents: At,
            filterEventType: function (t) {
              return 0 === t.search("drag") || 0 === t.search("drop");
            },
            defaults: { enabled: !1, accept: null, overlap: "pointer" },
          },
          zt = It;
        function Bt(t) {
          var e = t.interaction,
            n = t.iEvent,
            i = t.phase;
          if ("gesture" === e.prepared.name) {
            var r = e.pointers.map(function (t) {
                return t.pointer;
              }),
              s = "start" === i,
              o = "end" === i,
              a = e.interactable.options.deltaSource;
            if (((n.touches = [r[0], r[1]]), s))
              ((n.distance = _t(r, a)),
                (n.box = wt(r)),
                (n.scale = 1),
                (n.ds = 0),
                (n.angle = yt(r, a)),
                (n.da = 0),
                (e.gesture.startDistance = n.distance),
                (e.gesture.startAngle = n.angle));
            else if (o || e.pointers.length < 2) {
              var l = e.prevEvent;
              ((n.distance = l.distance),
                (n.box = l.box),
                (n.scale = l.scale),
                (n.ds = 0),
                (n.angle = l.angle),
                (n.da = 0));
            } else
              ((n.distance = _t(r, a)),
                (n.box = wt(r)),
                (n.scale = n.distance / e.gesture.startDistance),
                (n.angle = yt(r, a)),
                (n.ds = n.scale - e.gesture.scale),
                (n.da = n.angle - e.gesture.angle));
            ((e.gesture.distance = n.distance),
              (e.gesture.angle = n.angle),
              k(n.scale) &&
                n.scale !== 1 / 0 &&
                !isNaN(n.scale) &&
                (e.gesture.scale = n.scale));
          }
        }
        var Ut = {
            id: "actions/gesture",
            before: ["actions/drag", "actions/resize"],
            install: function (t) {
              var e = t.actions,
                n = t.Interactable,
                i = t.defaults;
              ((n.prototype.gesturable = function (t) {
                return P(t)
                  ? ((this.options.gesture.enabled = !1 !== t.enabled),
                    this.setPerAction("gesture", t),
                    this.setOnEvents("gesture", t),
                    this)
                  : S(t)
                    ? ((this.options.gesture.enabled = t), this)
                    : this.options.gesture;
              }),
                (e.map.gesture = Ut),
                (e.methodDict.gesture = "gesturable"),
                (i.actions.gesture = Ut.defaults));
            },
            listeners: {
              "interactions:action-start": Bt,
              "interactions:action-move": Bt,
              "interactions:action-end": Bt,
              "interactions:new": function (t) {
                t.interaction.gesture = {
                  angle: 0,
                  distance: 0,
                  scale: 1,
                  startAngle: 0,
                  startDistance: 0,
                };
              },
              "auto-start:check": function (t) {
                if (!(t.interaction.pointers.length < 2)) {
                  var e = t.interactable.options.gesture;
                  if (e && e.enabled)
                    return ((t.action = { name: "gesture" }), !1);
                }
              },
            },
            defaults: {},
            getCursor: function () {
              return "";
            },
            filterEventType: function (t) {
              return 0 === t.search("gesture");
            },
          },
          Rt = Ut;
        function Nt(t, e, n, i, r, s, o) {
          if (!e) return !1;
          if (!0 === e) {
            var a = k(s.width) ? s.width : s.right - s.left,
              l = k(s.height) ? s.height : s.bottom - s.top;
            if (
              ((o = Math.min(
                o,
                Math.abs(("left" === t || "right" === t ? a : l) / 2),
              )),
              a < 0 &&
                ("left" === t ? (t = "right") : "right" === t && (t = "left")),
              l < 0 &&
                ("top" === t ? (t = "bottom") : "bottom" === t && (t = "top")),
              "left" === t)
            ) {
              var c = a >= 0 ? s.left : s.right;
              return n.x < c + o;
            }
            if ("top" === t) {
              var p = l >= 0 ? s.top : s.bottom;
              return n.y < p + o;
            }
            if ("right" === t) return n.x > (a >= 0 ? s.right : s.left) - o;
            if ("bottom" === t) return n.y > (l >= 0 ? s.bottom : s.top) - o;
          }
          return !!M(i) && (M(e) ? e === i : G(i, e, r));
        }
        function Ft(t) {
          var e = t.iEvent,
            n = t.interaction;
          if ("resize" === n.prepared.name && n.resizeAxes) {
            var i = e;
            n.interactable.options.resize.square
              ? ("y" === n.resizeAxes
                  ? (i.delta.x = i.delta.y)
                  : (i.delta.y = i.delta.x),
                (i.axes = "xy"))
              : ((i.axes = n.resizeAxes),
                "x" === n.resizeAxes
                  ? (i.delta.y = 0)
                  : "y" === n.resizeAxes && (i.delta.x = 0));
          }
        }
        var Kt,
          $t,
          qt = {
            id: "actions/resize",
            before: ["actions/drag"],
            install: function (t) {
              var e = t.actions,
                n = t.browser,
                i = t.Interactable,
                r = t.defaults;
              ((qt.cursors = (function (t) {
                return t.isIe9
                  ? {
                      x: "e-resize",
                      y: "s-resize",
                      xy: "se-resize",
                      top: "n-resize",
                      left: "w-resize",
                      bottom: "s-resize",
                      right: "e-resize",
                      topleft: "se-resize",
                      bottomright: "se-resize",
                      topright: "ne-resize",
                      bottomleft: "ne-resize",
                    }
                  : {
                      x: "ew-resize",
                      y: "ns-resize",
                      xy: "nwse-resize",
                      top: "ns-resize",
                      left: "ew-resize",
                      bottom: "ns-resize",
                      right: "ew-resize",
                      topleft: "nwse-resize",
                      bottomright: "nwse-resize",
                      topright: "nesw-resize",
                      bottomleft: "nesw-resize",
                    };
              })(n)),
                (qt.defaultMargin =
                  n.supportsTouch || n.supportsPointerEvent ? 20 : 10),
                (i.prototype.resizable = function (e) {
                  return (function (t, e, n) {
                    return P(e)
                      ? ((t.options.resize.enabled = !1 !== e.enabled),
                        t.setPerAction("resize", e),
                        t.setOnEvents("resize", e),
                        V(e.axis) && /^x$|^y$|^xy$/.test(e.axis)
                          ? (t.options.resize.axis = e.axis)
                          : null === e.axis &&
                            (t.options.resize.axis =
                              n.defaults.actions.resize.axis),
                        S(e.preserveAspectRatio)
                          ? (t.options.resize.preserveAspectRatio =
                              e.preserveAspectRatio)
                          : S(e.square) && (t.options.resize.square = e.square),
                        t)
                      : S(e)
                        ? ((t.options.resize.enabled = e), t)
                        : t.options.resize;
                  })(this, e, t);
                }),
                (e.map.resize = qt),
                (e.methodDict.resize = "resizable"),
                (r.actions.resize = qt.defaults));
            },
            listeners: {
              "interactions:new": function (t) {
                t.interaction.resizeAxes = "xy";
              },
              "interactions:action-start": function (t) {
                ((function (t) {
                  var e = t.iEvent,
                    n = t.interaction;
                  if ("resize" === n.prepared.name && n.prepared.edges) {
                    var i = e,
                      r = n.rect;
                    ((n._rects = {
                      start: Z({}, r),
                      corrected: Z({}, r),
                      previous: Z({}, r),
                      delta: {
                        left: 0,
                        right: 0,
                        width: 0,
                        top: 0,
                        bottom: 0,
                        height: 0,
                      },
                    }),
                      (i.edges = n.prepared.edges),
                      (i.rect = n._rects.corrected),
                      (i.deltaRect = n._rects.delta));
                  }
                })(t),
                  Ft(t));
              },
              "interactions:action-move": function (t) {
                ((function (t) {
                  var e = t.iEvent,
                    n = t.interaction;
                  if ("resize" === n.prepared.name && n.prepared.edges) {
                    var i = e,
                      r = n.interactable.options.resize.invert,
                      s = "reposition" === r || "negate" === r,
                      o = n.rect,
                      a = n._rects,
                      l = a.start,
                      c = a.corrected,
                      p = a.delta,
                      h = a.previous;
                    if ((Z(h, c), s)) {
                      if ((Z(c, o), "reposition" === r)) {
                        if (c.top > c.bottom) {
                          var u = c.top;
                          ((c.top = c.bottom), (c.bottom = u));
                        }
                        if (c.left > c.right) {
                          var d = c.left;
                          ((c.left = c.right), (c.right = d));
                        }
                      }
                    } else
                      ((c.top = Math.min(o.top, l.bottom)),
                        (c.bottom = Math.max(o.bottom, l.top)),
                        (c.left = Math.min(o.left, l.right)),
                        (c.right = Math.max(o.right, l.left)));
                    for (var v in ((c.width = c.right - c.left),
                    (c.height = c.bottom - c.top),
                    c))
                      p[v] = c[v] - h[v];
                    ((i.edges = n.prepared.edges),
                      (i.rect = c),
                      (i.deltaRect = p));
                  }
                })(t),
                  Ft(t));
              },
              "interactions:action-end": function (t) {
                var e = t.iEvent,
                  n = t.interaction;
                if ("resize" === n.prepared.name && n.prepared.edges) {
                  var i = e;
                  ((i.edges = n.prepared.edges),
                    (i.rect = n._rects.corrected),
                    (i.deltaRect = n._rects.delta));
                }
              },
              "auto-start:check": function (t) {
                var e = t.interaction,
                  n = t.interactable,
                  i = t.element,
                  r = t.rect,
                  s = t.buttons;
                if (r) {
                  var o = Z({}, e.coords.cur.page),
                    a = n.options.resize;
                  if (
                    a &&
                    a.enabled &&
                    (!e.pointerIsDown ||
                      !/mouse|pointer/.test(e.pointerType) ||
                      0 != (s & a.mouseButtons))
                  ) {
                    if (P(a.edges)) {
                      var l = { left: !1, right: !1, top: !1, bottom: !1 };
                      for (var c in l)
                        l[c] = Nt(
                          c,
                          a.edges[c],
                          o,
                          e._latestPointer.eventTarget,
                          i,
                          r,
                          a.margin || qt.defaultMargin,
                        );
                      ((l.left = l.left && !l.right),
                        (l.top = l.top && !l.bottom),
                        (l.left || l.right || l.top || l.bottom) &&
                          (t.action = { name: "resize", edges: l }));
                    } else {
                      var p =
                          "y" !== a.axis && o.x > r.right - qt.defaultMargin,
                        h = "x" !== a.axis && o.y > r.bottom - qt.defaultMargin;
                      (p || h) &&
                        (t.action = {
                          name: "resize",
                          axes: (p ? "x" : "") + (h ? "y" : ""),
                        });
                    }
                    return !t.action && void 0;
                  }
                }
              },
            },
            defaults: {
              square: !1,
              preserveAspectRatio: !1,
              axis: "xy",
              margin: NaN,
              edges: null,
              invert: "none",
            },
            cursors: null,
            getCursor: function (t) {
              var e = t.edges,
                n = t.axis,
                i = t.name,
                r = qt.cursors,
                s = null;
              if (n) s = r[i + n];
              else if (e) {
                for (
                  var o = "", a = 0, l = ["top", "bottom", "left", "right"];
                  a < l.length;
                  a++
                ) {
                  var c = l[a];
                  e[c] && (o += c);
                }
                s = r[o];
              }
              return s;
            },
            filterEventType: function (t) {
              return 0 === t.search("resize");
            },
            defaultMargin: null,
          },
          Ht = qt,
          Gt = {
            id: "actions",
            install: function (t) {
              (t.usePlugin(Rt),
                t.usePlugin(Ht),
                t.usePlugin(j),
                t.usePlugin(zt));
            },
          },
          Yt = 0,
          Wt = function (t) {
            return Kt(t);
          },
          Xt = function (t) {
            return $t(t);
          },
          Jt = function (t) {
            if (
              ((Kt = t.requestAnimationFrame),
              ($t = t.cancelAnimationFrame),
              !Kt)
            )
              for (
                var e = ["ms", "moz", "webkit", "o"], n = 0;
                n < e.length;
                n++
              ) {
                var i = e[n];
                ((Kt = t["".concat(i, "RequestAnimationFrame")]),
                  ($t =
                    t["".concat(i, "CancelAnimationFrame")] ||
                    t["".concat(i, "CancelRequestAnimationFrame")]));
              }
            ((Kt = Kt && Kt.bind(t)),
              ($t = $t && $t.bind(t)),
              Kt ||
                ((Kt = function (e) {
                  var n = Date.now(),
                    i = Math.max(0, 16 - (n - Yt)),
                    r = t.setTimeout(function () {
                      e(n + i);
                    }, i);
                  return ((Yt = n + i), r);
                }),
                ($t = function (t) {
                  return clearTimeout(t);
                })));
          },
          Qt = {
            defaults: { enabled: !1, margin: 60, container: null, speed: 300 },
            now: Date.now,
            interaction: null,
            i: 0,
            x: 0,
            y: 0,
            isScrolling: !1,
            prevTime: 0,
            margin: 0,
            speed: 0,
            start: function (t) {
              ((Qt.isScrolling = !0),
                Xt(Qt.i),
                (t.autoScroll = Qt),
                (Qt.interaction = t),
                (Qt.prevTime = Qt.now()),
                (Qt.i = Wt(Qt.scroll)));
            },
            stop: function () {
              ((Qt.isScrolling = !1),
                Qt.interaction && (Qt.interaction.autoScroll = null),
                Xt(Qt.i));
            },
            scroll: function () {
              var t = Qt.interaction,
                e = t.interactable,
                n = t.element,
                i = t.prepared.name,
                r = e.options[i].autoScroll,
                s = Zt(r.container, e, n),
                o = Qt.now(),
                a = (o - Qt.prevTime) / 1e3,
                l = r.speed * a;
              if (l >= 1) {
                var c = { x: Qt.x * l, y: Qt.y * l };
                if (c.x || c.y) {
                  var p = te(s);
                  x(s)
                    ? s.scrollBy(c.x, c.y)
                    : s && ((s.scrollLeft += c.x), (s.scrollTop += c.y));
                  var h = te(s),
                    u = { x: h.x - p.x, y: h.y - p.y };
                  (u.x || u.y) &&
                    e.fire({
                      type: "autoscroll",
                      target: n,
                      interactable: e,
                      delta: u,
                      interaction: t,
                      container: s,
                    });
                }
                Qt.prevTime = o;
              }
              Qt.isScrolling && (Xt(Qt.i), (Qt.i = Wt(Qt.scroll)));
            },
            check: function (t, e) {
              var n;
              return null == (n = t.options[e].autoScroll) ? void 0 : n.enabled;
            },
            onInteractionMove: function (t) {
              var e = t.interaction,
                n = t.pointer;
              if (e.interacting() && Qt.check(e.interactable, e.prepared.name))
                if (e.simulation) Qt.x = Qt.y = 0;
                else {
                  var i,
                    r,
                    s,
                    o,
                    a = e.interactable,
                    l = e.element,
                    c = e.prepared.name,
                    p = a.options[c].autoScroll,
                    h = Zt(p.container, a, l);
                  if (x(h))
                    ((o = n.clientX < Qt.margin),
                      (i = n.clientY < Qt.margin),
                      (r = n.clientX > h.innerWidth - Qt.margin),
                      (s = n.clientY > h.innerHeight - Qt.margin));
                  else {
                    var u = W(h);
                    ((o = n.clientX < u.left + Qt.margin),
                      (i = n.clientY < u.top + Qt.margin),
                      (r = n.clientX > u.right - Qt.margin),
                      (s = n.clientY > u.bottom - Qt.margin));
                  }
                  ((Qt.x = r ? 1 : o ? -1 : 0),
                    (Qt.y = s ? 1 : i ? -1 : 0),
                    Qt.isScrolling ||
                      ((Qt.margin = p.margin),
                      (Qt.speed = p.speed),
                      Qt.start(e)));
                }
            },
          };
        function Zt(t, e, n) {
          return (V(t) ? tt(t, e, n) : t) || w(n);
        }
        function te(t) {
          return (
            x(t) && (t = window.document.body),
            { x: t.scrollLeft, y: t.scrollTop }
          );
        }
        var ee = {
          id: "auto-scroll",
          install: function (t) {
            var e = t.defaults,
              n = t.actions;
            ((t.autoScroll = Qt),
              (Qt.now = function () {
                return t.now();
              }),
              (n.phaselessTypes.autoscroll = !0),
              (e.perAction.autoScroll = Qt.defaults));
          },
          listeners: {
            "interactions:new": function (t) {
              t.interaction.autoScroll = null;
            },
            "interactions:destroy": function (t) {
              ((t.interaction.autoScroll = null),
                Qt.stop(),
                Qt.interaction && (Qt.interaction = null));
            },
            "interactions:stop": Qt.stop,
            "interactions:action-move": function (t) {
              return Qt.onInteractionMove(t);
            },
          },
        };
        function ne(t, e) {
          var n = !1;
          return function () {
            return (
              n || (g.console.warn(e), (n = !0)),
              t.apply(this, arguments)
            );
          };
        }
        function ie(t, e) {
          return ((t.name = e.name), (t.axis = e.axis), (t.edges = e.edges), t);
        }
        function re(t) {
          return S(t)
            ? ((this.options.styleCursor = t), this)
            : null === t
              ? (delete this.options.styleCursor, this)
              : this.options.styleCursor;
        }
        function se(t) {
          return E(t)
            ? ((this.options.actionChecker = t), this)
            : null === t
              ? (delete this.options.actionChecker, this)
              : this.options.actionChecker;
        }
        var oe = {
          id: "auto-start/interactableMethods",
          install: function (t) {
            var e = t.Interactable;
            ((e.prototype.getAction = function (e, n, i, r) {
              var s = (function (t, e, n, i, r) {
                var s = {
                  action: null,
                  interactable: t,
                  interaction: n,
                  element: i,
                  rect: t.getRect(i),
                  buttons: e.buttons || { 0: 1, 1: 4, 3: 8, 4: 16 }[e.button],
                };
                return (r.fire("auto-start:check", s), s.action);
              })(this, n, i, r, t);
              return this.options.actionChecker
                ? this.options.actionChecker(e, n, s, this, r, i)
                : s;
            }),
              (e.prototype.ignoreFrom = ne(function (t) {
                return this._backCompatOption("ignoreFrom", t);
              }, "Interactable.ignoreFrom() has been deprecated. Use Interactble.draggable({ignoreFrom: newValue}).")),
              (e.prototype.allowFrom = ne(function (t) {
                return this._backCompatOption("allowFrom", t);
              }, "Interactable.allowFrom() has been deprecated. Use Interactble.draggable({allowFrom: newValue}).")),
              (e.prototype.actionChecker = se),
              (e.prototype.styleCursor = re));
          },
        };
        function ae(t, e, n, i, r) {
          return e.testIgnoreAllow(e.options[t.name], n, i) &&
            e.options[t.name].enabled &&
            he(e, n, t, r)
            ? t
            : null;
        }
        function le(t, e, n, i, r, s, o) {
          for (var a = 0, l = i.length; a < l; a++) {
            var c = i[a],
              p = r[a],
              h = c.getAction(e, n, t, p);
            if (h) {
              var u = ae(h, c, p, s, o);
              if (u) return { action: u, interactable: c, element: p };
            }
          }
          return { action: null, interactable: null, element: null };
        }
        function ce(t, e, n, i, r) {
          var s = [],
            o = [],
            a = i;
          function l(t) {
            (s.push(t), o.push(a));
          }
          for (; M(a);) {
            ((s = []), (o = []), r.interactables.forEachMatch(a, l));
            var c = le(t, e, n, s, o, i, r);
            if (c.action && !c.interactable.options[c.action.name].manualStart)
              return c;
            a = K(a);
          }
          return { action: null, interactable: null, element: null };
        }
        function pe(t, e, n) {
          var i = e.action,
            r = e.interactable,
            s = e.element;
          ((i = i || { name: null }),
            (t.interactable = r),
            (t.element = s),
            ie(t.prepared, i),
            (t.rect = r && i.name ? r.getRect(s) : null),
            ve(t, n),
            n.fire("autoStart:prepared", { interaction: t }));
        }
        function he(t, e, n, i) {
          var r = t.options,
            s = r[n.name].max,
            o = r[n.name].maxPerElement,
            a = i.autoStart.maxInteractions,
            l = 0,
            c = 0,
            p = 0;
          if (!(s && o && a)) return !1;
          for (var h = 0, u = i.interactions.list; h < u.length; h++) {
            var d = u[h],
              v = d.prepared.name;
            if (d.interacting()) {
              if (++l >= a) return !1;
              if (d.interactable === t) {
                if ((c += v === n.name ? 1 : 0) >= s) return !1;
                if (d.element === e && (p++, v === n.name && p >= o)) return !1;
              }
            }
          }
          return a > 0;
        }
        function ue(t, e) {
          return k(t)
            ? ((e.autoStart.maxInteractions = t), this)
            : e.autoStart.maxInteractions;
        }
        function de(t, e, n) {
          var i = n.autoStart.cursorElement;
          (i && i !== t && (i.style.cursor = ""),
            (t.ownerDocument.documentElement.style.cursor = e),
            (t.style.cursor = e),
            (n.autoStart.cursorElement = e ? t : null));
        }
        function ve(t, e) {
          var n = t.interactable,
            i = t.element,
            r = t.prepared;
          if ("mouse" === t.pointerType && n && n.options.styleCursor) {
            var s = "";
            if (r.name) {
              var o = n.options[r.name].cursorChecker;
              s = E(o)
                ? o(r, n, i, t._interacting)
                : e.actions.map[r.name].getCursor(r);
            }
            de(t.element, s || "", e);
          } else
            e.autoStart.cursorElement && de(e.autoStart.cursorElement, "", e);
        }
        var me = {
            id: "auto-start/base",
            before: ["actions"],
            install: function (t) {
              var e = t.interactStatic,
                n = t.defaults;
              (t.usePlugin(oe),
                (n.base.actionChecker = null),
                (n.base.styleCursor = !0),
                Z(n.perAction, {
                  manualStart: !1,
                  max: 1 / 0,
                  maxPerElement: 1,
                  allowFrom: null,
                  ignoreFrom: null,
                  mouseButtons: 1,
                }),
                (e.maxInteractions = function (e) {
                  return ue(e, t);
                }),
                (t.autoStart = {
                  maxInteractions: 1 / 0,
                  withinInteractionLimit: he,
                  cursorElement: null,
                }));
            },
            listeners: {
              "interactions:down": function (t, e) {
                var n = t.interaction,
                  i = t.pointer,
                  r = t.event,
                  s = t.eventTarget;
                n.interacting() || pe(n, ce(n, i, r, s, e), e);
              },
              "interactions:move": function (t, e) {
                ((function (t, e) {
                  var n = t.interaction,
                    i = t.pointer,
                    r = t.event,
                    s = t.eventTarget;
                  "mouse" !== n.pointerType ||
                    n.pointerIsDown ||
                    n.interacting() ||
                    pe(n, ce(n, i, r, s, e), e);
                })(t, e),
                  (function (t, e) {
                    var n = t.interaction;
                    if (
                      n.pointerIsDown &&
                      !n.interacting() &&
                      n.pointerWasMoved &&
                      n.prepared.name
                    ) {
                      e.fire("autoStart:before-start", t);
                      var i = n.interactable,
                        r = n.prepared.name;
                      r &&
                        i &&
                        (i.options[r].manualStart ||
                        !he(i, n.element, n.prepared, e)
                          ? n.stop()
                          : (n.start(n.prepared, i, n.element), ve(n, e)));
                    }
                  })(t, e));
              },
              "interactions:stop": function (t, e) {
                var n = t.interaction,
                  i = n.interactable;
                i && i.options.styleCursor && de(n.element, "", e);
              },
            },
            maxInteractions: ue,
            withinInteractionLimit: he,
            validateAction: ae,
          },
          fe = {
            id: "auto-start/dragAxis",
            listeners: {
              "autoStart:before-start": function (t, e) {
                var n = t.interaction,
                  i = t.eventTarget,
                  r = t.dx,
                  s = t.dy;
                if ("drag" === n.prepared.name) {
                  var o = Math.abs(r),
                    a = Math.abs(s),
                    l = n.interactable.options.drag,
                    c = l.startAxis,
                    p = o > a ? "x" : o < a ? "y" : "xy";
                  if (
                    ((n.prepared.axis =
                      "start" === l.lockAxis ? p[0] : l.lockAxis),
                    "xy" !== p && "xy" !== c && c !== p)
                  ) {
                    n.prepared.name = null;
                    for (
                      var h = i,
                        u = function (t) {
                          if (t !== n.interactable) {
                            var r = n.interactable.options.drag;
                            if (!r.manualStart && t.testIgnoreAllow(r, h, i)) {
                              var s = t.getAction(
                                n.downPointer,
                                n.downEvent,
                                n,
                                h,
                              );
                              if (
                                s &&
                                "drag" === s.name &&
                                (function (t, e) {
                                  if (!e) return !1;
                                  var n = e.options.drag.startAxis;
                                  return "xy" === t || "xy" === n || n === t;
                                })(p, t) &&
                                me.validateAction(s, t, h, i, e)
                              )
                                return t;
                            }
                          }
                        };
                      M(h);
                    ) {
                      var d = e.interactables.forEachMatch(h, u);
                      if (d) {
                        ((n.prepared.name = "drag"),
                          (n.interactable = d),
                          (n.element = h));
                        break;
                      }
                      h = K(h);
                    }
                  }
                }
              },
            },
          };
        function ge(t) {
          var e = t.prepared && t.prepared.name;
          if (!e) return null;
          var n = t.interactable.options;
          return n[e].hold || n[e].delay;
        }
        var be = {
            id: "auto-start/hold",
            install: function (t) {
              var e = t.defaults;
              (t.usePlugin(me),
                (e.perAction.hold = 0),
                (e.perAction.delay = 0));
            },
            listeners: {
              "interactions:new": function (t) {
                t.interaction.autoStartHoldTimer = null;
              },
              "autoStart:prepared": function (t) {
                var e = t.interaction,
                  n = ge(e);
                n > 0 &&
                  (e.autoStartHoldTimer = setTimeout(function () {
                    e.start(e.prepared, e.interactable, e.element);
                  }, n));
              },
              "interactions:move": function (t) {
                var e = t.interaction,
                  n = t.duplicate;
                e.autoStartHoldTimer &&
                  e.pointerWasMoved &&
                  !n &&
                  (clearTimeout(e.autoStartHoldTimer),
                  (e.autoStartHoldTimer = null));
              },
              "autoStart:before-start": function (t) {
                var e = t.interaction;
                ge(e) > 0 && (e.prepared.name = null);
              },
            },
            getHoldDuration: ge,
          },
          we = {
            id: "auto-start",
            install: function (t) {
              (t.usePlugin(me), t.usePlugin(be), t.usePlugin(fe));
            },
          },
          _e = function (t) {
            return /^(always|never|auto)$/.test(t)
              ? ((this.options.preventDefault = t), this)
              : S(t)
                ? ((this.options.preventDefault = t ? "always" : "never"), this)
                : this.options.preventDefault;
          };
        function ye(t) {
          var e = t.interaction,
            n = t.event;
          e.interactable && e.interactable.checkAndPreventDefault(n);
        }
        var xe = {
          id: "core/interactablePreventDefault",
          install: function (t) {
            var e = t.Interactable;
            ((e.prototype.preventDefault = _e),
              (e.prototype.checkAndPreventDefault = function (e) {
                return (function (t, e, n) {
                  var i = t.options.preventDefault;
                  if ("never" !== i)
                    if ("always" !== i) {
                      if (
                        e.events.supportsPassive &&
                        /^touch(start|move)$/.test(n.type)
                      ) {
                        var r = w(n.target).document,
                          s = e.getDocOptions(r);
                        if (!s || !s.events || !1 !== s.events.passive) return;
                      }
                      /^(mouse|pointer|touch)*(down|start)/i.test(n.type) ||
                        (M(n.target) &&
                          $(
                            n.target,
                            "input,select,textarea,[contenteditable=true],[contenteditable=true] *",
                          )) ||
                        n.preventDefault();
                    } else n.preventDefault();
                })(this, t, e);
              }),
              t.interactions.docEvents.push({
                type: "dragstart",
                listener: function (e) {
                  for (var n = 0, i = t.interactions.list; n < i.length; n++) {
                    var r = i[n];
                    if (
                      r.element &&
                      (r.element === e.target || N(r.element, e.target))
                    )
                      return void r.interactable.checkAndPreventDefault(e);
                  }
                },
              }));
          },
          listeners: ["down", "move", "up", "cancel"].reduce(function (t, e) {
            return ((t["interactions:".concat(e)] = ye), t);
          }, {}),
        };
        function Ce(t, e) {
          if (e.phaselessTypes[t]) return !0;
          for (var n in e.map)
            if (0 === t.indexOf(n) && t.substr(n.length) in e.phases) return !0;
          return !1;
        }
        function Pe(t) {
          var e = {};
          for (var n in t) {
            var i = t[n];
            L(i) ? (e[n] = Pe(i)) : D(i) ? (e[n] = kt(i)) : (e[n] = i);
          }
          return e;
        }
        var Ee = (function () {
          function t(e) {
            (r(this, t),
              (this.states = []),
              (this.startOffset = { left: 0, right: 0, top: 0, bottom: 0 }),
              (this.startDelta = void 0),
              (this.result = void 0),
              (this.endResult = void 0),
              (this.startEdges = void 0),
              (this.edges = void 0),
              (this.interaction = void 0),
              (this.interaction = e),
              (this.result = ke()),
              (this.edges = { left: !1, right: !1, top: !1, bottom: !1 }));
          }
          return (
            o(t, [
              {
                key: "start",
                value: function (t, e) {
                  var n,
                    i,
                    r = t.phase,
                    s = this.interaction,
                    o = (function (t) {
                      var e = t.interactable.options[t.prepared.name],
                        n = e.modifiers;
                      return n && n.length
                        ? n
                        : [
                            "snap",
                            "snapSize",
                            "snapEdges",
                            "restrict",
                            "restrictEdges",
                            "restrictSize",
                          ]
                            .map(function (t) {
                              var n = e[t];
                              return (
                                n &&
                                n.enabled && { options: n, methods: n._methods }
                              );
                            })
                            .filter(function (t) {
                              return !!t;
                            });
                    })(s);
                  (this.prepareStates(o),
                    (this.startEdges = Z({}, s.edges)),
                    (this.edges = Z({}, this.startEdges)),
                    (this.startOffset =
                      ((i = e),
                      (n = s.rect)
                        ? {
                            left: i.x - n.left,
                            top: i.y - n.top,
                            right: n.right - i.x,
                            bottom: n.bottom - i.y,
                          }
                        : { left: 0, top: 0, right: 0, bottom: 0 })),
                    (this.startDelta = { x: 0, y: 0 }));
                  var a = this.fillArg({ phase: r, pageCoords: e, preEnd: !1 });
                  return (
                    (this.result = ke()),
                    this.startAll(a),
                    (this.result = this.setAll(a))
                  );
                },
              },
              {
                key: "fillArg",
                value: function (t) {
                  var e = this.interaction;
                  return (
                    (t.interaction = e),
                    (t.interactable = e.interactable),
                    (t.element = e.element),
                    t.rect || (t.rect = e.rect),
                    t.edges || (t.edges = this.startEdges),
                    (t.startOffset = this.startOffset),
                    t
                  );
                },
              },
              {
                key: "startAll",
                value: function (t) {
                  for (var e = 0, n = this.states; e < n.length; e++) {
                    var i = n[e];
                    i.methods.start && ((t.state = i), i.methods.start(t));
                  }
                },
              },
              {
                key: "setAll",
                value: function (t) {
                  var e = t.phase,
                    n = t.preEnd,
                    i = t.skipModifiers,
                    r = t.rect,
                    s = t.edges;
                  ((t.coords = Z({}, t.pageCoords)),
                    (t.rect = Z({}, r)),
                    (t.edges = Z({}, s)));
                  for (
                    var o = i ? this.states.slice(i) : this.states,
                      a = ke(t.coords, t.rect),
                      l = 0;
                    l < o.length;
                    l++
                  ) {
                    var c,
                      p = o[l],
                      h = p.options,
                      u = Z({}, t.coords),
                      d = null;
                    (null != (c = p.methods) &&
                      c.set &&
                      this.shouldDo(h, n, e) &&
                      ((t.state = p),
                      (d = p.methods.set(t)),
                      rt(t.edges, t.rect, {
                        x: t.coords.x - u.x,
                        y: t.coords.y - u.y,
                      })),
                      a.eventProps.push(d));
                  }
                  (Z(this.edges, t.edges),
                    (a.delta.x = t.coords.x - t.pageCoords.x),
                    (a.delta.y = t.coords.y - t.pageCoords.y),
                    (a.rectDelta.left = t.rect.left - r.left),
                    (a.rectDelta.right = t.rect.right - r.right),
                    (a.rectDelta.top = t.rect.top - r.top),
                    (a.rectDelta.bottom = t.rect.bottom - r.bottom));
                  var v = this.result.coords,
                    m = this.result.rect;
                  return (
                    v &&
                      m &&
                      (a.changed =
                        a.rect.left !== m.left ||
                        a.rect.right !== m.right ||
                        a.rect.top !== m.top ||
                        a.rect.bottom !== m.bottom ||
                        v.x !== a.coords.x ||
                        v.y !== a.coords.y),
                    a
                  );
                },
              },
              {
                key: "applyToInteraction",
                value: function (t) {
                  var e = this.interaction,
                    n = t.phase,
                    i = e.coords.cur,
                    r = e.coords.start,
                    s = this.result,
                    o = this.startDelta,
                    a = s.delta;
                  "start" === n && Z(this.startDelta, s.delta);
                  for (
                    var l = 0,
                      c = [
                        [r, o],
                        [i, a],
                      ];
                    l < c.length;
                    l++
                  ) {
                    var p = c[l],
                      h = p[0],
                      u = p[1];
                    ((h.page.x += u.x),
                      (h.page.y += u.y),
                      (h.client.x += u.x),
                      (h.client.y += u.y));
                  }
                  var d = this.result.rectDelta,
                    v = t.rect || e.rect;
                  ((v.left += d.left),
                    (v.right += d.right),
                    (v.top += d.top),
                    (v.bottom += d.bottom),
                    (v.width = v.right - v.left),
                    (v.height = v.bottom - v.top));
                },
              },
              {
                key: "setAndApply",
                value: function (t) {
                  var e = this.interaction,
                    n = t.phase,
                    i = t.preEnd,
                    r = t.skipModifiers,
                    s = this.setAll(
                      this.fillArg({
                        preEnd: i,
                        phase: n,
                        pageCoords: t.modifiedCoords || e.coords.cur.page,
                      }),
                    );
                  if (
                    ((this.result = s),
                    !s.changed &&
                      (!r || r < this.states.length) &&
                      e.interacting())
                  )
                    return !1;
                  if (t.modifiedCoords) {
                    var o = e.coords.cur.page,
                      a = {
                        x: t.modifiedCoords.x - o.x,
                        y: t.modifiedCoords.y - o.y,
                      };
                    ((s.coords.x += a.x),
                      (s.coords.y += a.y),
                      (s.delta.x += a.x),
                      (s.delta.y += a.y));
                  }
                  this.applyToInteraction(t);
                },
              },
              {
                key: "beforeEnd",
                value: function (t) {
                  var e = t.interaction,
                    n = t.event,
                    i = this.states;
                  if (i && i.length) {
                    for (var r = !1, s = 0; s < i.length; s++) {
                      var o = i[s];
                      t.state = o;
                      var a = o.options,
                        l = o.methods,
                        c = l.beforeEnd && l.beforeEnd(t);
                      if (c) return ((this.endResult = c), !1);
                      r = r || (!r && this.shouldDo(a, !0, t.phase, !0));
                    }
                    r && e.move({ event: n, preEnd: !0 });
                  }
                },
              },
              {
                key: "stop",
                value: function (t) {
                  var e = t.interaction;
                  if (this.states && this.states.length) {
                    var n = Z(
                      {
                        states: this.states,
                        interactable: e.interactable,
                        element: e.element,
                        rect: null,
                      },
                      t,
                    );
                    this.fillArg(n);
                    for (var i = 0, r = this.states; i < r.length; i++) {
                      var s = r[i];
                      ((n.state = s), s.methods.stop && s.methods.stop(n));
                    }
                    ((this.states = null), (this.endResult = null));
                  }
                },
              },
              {
                key: "prepareStates",
                value: function (t) {
                  this.states = [];
                  for (var e = 0; e < t.length; e++) {
                    var n = t[e],
                      i = n.options,
                      r = n.methods,
                      s = n.name;
                    this.states.push({
                      options: i,
                      methods: r,
                      index: e,
                      name: s,
                    });
                  }
                  return this.states;
                },
              },
              {
                key: "restoreInteractionCoords",
                value: function (t) {
                  var e = t.interaction,
                    n = e.coords,
                    i = e.rect,
                    r = e.modification;
                  if (r.result) {
                    for (
                      var s = r.startDelta,
                        o = r.result,
                        a = o.delta,
                        l = o.rectDelta,
                        c = 0,
                        p = [
                          [n.start, s],
                          [n.cur, a],
                        ];
                      c < p.length;
                      c++
                    ) {
                      var h = p[c],
                        u = h[0],
                        d = h[1];
                      ((u.page.x -= d.x),
                        (u.page.y -= d.y),
                        (u.client.x -= d.x),
                        (u.client.y -= d.y));
                    }
                    ((i.left -= l.left),
                      (i.right -= l.right),
                      (i.top -= l.top),
                      (i.bottom -= l.bottom));
                  }
                },
              },
              {
                key: "shouldDo",
                value: function (t, e, n, i) {
                  return !(
                    !t ||
                    !1 === t.enabled ||
                    (i && !t.endOnly) ||
                    (t.endOnly && !e) ||
                    ("start" === n && !t.setStart)
                  );
                },
              },
              {
                key: "copyFrom",
                value: function (t) {
                  ((this.startOffset = t.startOffset),
                    (this.startDelta = t.startDelta),
                    (this.startEdges = t.startEdges),
                    (this.edges = t.edges),
                    (this.states = t.states.map(function (t) {
                      return Pe(t);
                    })),
                    (this.result = ke(
                      Z({}, t.result.coords),
                      Z({}, t.result.rect),
                    )));
                },
              },
              {
                key: "destroy",
                value: function () {
                  for (var t in this) this[t] = null;
                },
              },
            ]),
            t
          );
        })();
        function ke(t, e) {
          return {
            rect: e,
            coords: t,
            delta: { x: 0, y: 0 },
            rectDelta: { left: 0, right: 0, top: 0, bottom: 0 },
            eventProps: [],
            changed: !0,
          };
        }
        function Se(t, e) {
          var n = t.defaults,
            i = {
              start: t.start,
              set: t.set,
              beforeEnd: t.beforeEnd,
              stop: t.stop,
            },
            r = function (t) {
              var r = t || {};
              for (var s in ((r.enabled = !1 !== r.enabled), n))
                s in r || (r[s] = n[s]);
              var o = {
                options: r,
                methods: i,
                name: e,
                enable: function () {
                  return ((r.enabled = !0), o);
                },
                disable: function () {
                  return ((r.enabled = !1), o);
                },
              };
              return o;
            };
          return (
            e && "string" == typeof e && ((r._defaults = n), (r._methods = i)),
            r
          );
        }
        function Ve(t) {
          var e = t.iEvent,
            n = t.interaction.modification.result;
          n && (e.modifiers = n.eventProps);
        }
        var Me = {
            id: "modifiers/base",
            before: ["actions"],
            install: function (t) {
              t.defaults.perAction.modifiers = [];
            },
            listeners: {
              "interactions:new": function (t) {
                var e = t.interaction;
                e.modification = new Ee(e);
              },
              "interactions:before-action-start": function (t) {
                var e = t.interaction,
                  n = t.interaction.modification;
                (n.start(t, e.coords.start.page),
                  (e.edges = n.edges),
                  n.applyToInteraction(t));
              },
              "interactions:before-action-move": function (t) {
                var e = t.interaction,
                  n = e.modification,
                  i = n.setAndApply(t);
                return ((e.edges = n.edges), i);
              },
              "interactions:before-action-end": function (t) {
                var e = t.interaction,
                  n = e.modification,
                  i = n.beforeEnd(t);
                return ((e.edges = n.startEdges), i);
              },
              "interactions:action-start": Ve,
              "interactions:action-move": Ve,
              "interactions:action-end": Ve,
              "interactions:after-action-start": function (t) {
                return t.interaction.modification.restoreInteractionCoords(t);
              },
              "interactions:after-action-move": function (t) {
                return t.interaction.modification.restoreInteractionCoords(t);
              },
              "interactions:stop": function (t) {
                return t.interaction.modification.stop(t);
              },
            },
          },
          Le = {
            base: { preventDefault: "auto", deltaSource: "page" },
            perAction: { enabled: !1, origin: { x: 0, y: 0 } },
            actions: {},
          },
          De = (function (t) {
            l(n, t);
            var e = u(n);
            function n(t, i, s, o, a, l, c) {
              var p;
              (r(this, n),
                ((p = e.call(this, t)).relatedTarget = null),
                (p.screenX = void 0),
                (p.screenY = void 0),
                (p.button = void 0),
                (p.buttons = void 0),
                (p.ctrlKey = void 0),
                (p.shiftKey = void 0),
                (p.altKey = void 0),
                (p.metaKey = void 0),
                (p.page = void 0),
                (p.client = void 0),
                (p.delta = void 0),
                (p.rect = void 0),
                (p.x0 = void 0),
                (p.y0 = void 0),
                (p.t0 = void 0),
                (p.dt = void 0),
                (p.duration = void 0),
                (p.clientX0 = void 0),
                (p.clientY0 = void 0),
                (p.velocity = void 0),
                (p.speed = void 0),
                (p.swipe = void 0),
                (p.axes = void 0),
                (p.preEnd = void 0),
                (a = a || t.element));
              var u = t.interactable,
                d = ((u && u.options) || Le).deltaSource,
                v = st(u, a, s),
                m = "start" === o,
                f = "end" === o,
                g = m ? h(p) : t.prevEvent,
                b = m
                  ? t.coords.start
                  : f
                    ? {
                        page: g.page,
                        client: g.client,
                        timeStamp: t.coords.cur.timeStamp,
                      }
                    : t.coords.cur;
              return (
                (p.page = Z({}, b.page)),
                (p.client = Z({}, b.client)),
                (p.rect = Z({}, t.rect)),
                (p.timeStamp = b.timeStamp),
                f ||
                  ((p.page.x -= v.x),
                  (p.page.y -= v.y),
                  (p.client.x -= v.x),
                  (p.client.y -= v.y)),
                (p.ctrlKey = i.ctrlKey),
                (p.altKey = i.altKey),
                (p.shiftKey = i.shiftKey),
                (p.metaKey = i.metaKey),
                (p.button = i.button),
                (p.buttons = i.buttons),
                (p.target = a),
                (p.currentTarget = a),
                (p.preEnd = l),
                (p.type = c || s + (o || "")),
                (p.interactable = u),
                (p.t0 = m ? t.pointers[t.pointers.length - 1].downTime : g.t0),
                (p.x0 = t.coords.start.page.x - v.x),
                (p.y0 = t.coords.start.page.y - v.y),
                (p.clientX0 = t.coords.start.client.x - v.x),
                (p.clientY0 = t.coords.start.client.y - v.y),
                (p.delta =
                  m || f
                    ? { x: 0, y: 0 }
                    : { x: p[d].x - g[d].x, y: p[d].y - g[d].y }),
                (p.dt = t.coords.delta.timeStamp),
                (p.duration = p.timeStamp - p.t0),
                (p.velocity = Z({}, t.coords.velocity[d])),
                (p.speed = lt(p.velocity.x, p.velocity.y)),
                (p.swipe = f || "inertiastart" === o ? p.getSwipe() : null),
                p
              );
            }
            return (
              o(n, [
                {
                  key: "getSwipe",
                  value: function () {
                    var t = this._interaction;
                    if (
                      t.prevEvent.speed < 600 ||
                      this.timeStamp - t.prevEvent.timeStamp > 150
                    )
                      return null;
                    var e =
                      (180 *
                        Math.atan2(
                          t.prevEvent.velocityY,
                          t.prevEvent.velocityX,
                        )) /
                      Math.PI;
                    e < 0 && (e += 360);
                    var n = 112.5 <= e && e < 247.5,
                      i = 202.5 <= e && e < 337.5;
                    return {
                      up: i,
                      down: !i && 22.5 <= e && e < 157.5,
                      left: n,
                      right: !n && (292.5 <= e || e < 67.5),
                      angle: e,
                      speed: t.prevEvent.speed,
                      velocity: {
                        x: t.prevEvent.velocityX,
                        y: t.prevEvent.velocityY,
                      },
                    };
                  },
                },
                { key: "preventDefault", value: function () {} },
                {
                  key: "stopImmediatePropagation",
                  value: function () {
                    this.immediatePropagationStopped = this.propagationStopped =
                      !0;
                  },
                },
                {
                  key: "stopPropagation",
                  value: function () {
                    this.propagationStopped = !0;
                  },
                },
              ]),
              n
            );
          })(Pt);
        Object.defineProperties(De.prototype, {
          pageX: {
            get: function () {
              return this.page.x;
            },
            set: function (t) {
              this.page.x = t;
            },
          },
          pageY: {
            get: function () {
              return this.page.y;
            },
            set: function (t) {
              this.page.y = t;
            },
          },
          clientX: {
            get: function () {
              return this.client.x;
            },
            set: function (t) {
              this.client.x = t;
            },
          },
          clientY: {
            get: function () {
              return this.client.y;
            },
            set: function (t) {
              this.client.y = t;
            },
          },
          dx: {
            get: function () {
              return this.delta.x;
            },
            set: function (t) {
              this.delta.x = t;
            },
          },
          dy: {
            get: function () {
              return this.delta.y;
            },
            set: function (t) {
              this.delta.y = t;
            },
          },
          velocityX: {
            get: function () {
              return this.velocity.x;
            },
            set: function (t) {
              this.velocity.x = t;
            },
          },
          velocityY: {
            get: function () {
              return this.velocity.y;
            },
            set: function (t) {
              this.velocity.y = t;
            },
          },
        });
        var Oe = o(function t(e, n, i, s, o) {
            (r(this, t),
              (this.id = void 0),
              (this.pointer = void 0),
              (this.event = void 0),
              (this.downTime = void 0),
              (this.downTarget = void 0),
              (this.id = e),
              (this.pointer = n),
              (this.event = i),
              (this.downTime = s),
              (this.downTarget = o));
          }),
          Te = (function (t) {
            return (
              (t.interactable = ""),
              (t.element = ""),
              (t.prepared = ""),
              (t.pointerIsDown = ""),
              (t.pointerWasMoved = ""),
              (t._proxy = ""),
              t
            );
          })({}),
          Ae = (function (t) {
            return (
              (t.start = ""),
              (t.move = ""),
              (t.end = ""),
              (t.stop = ""),
              (t.interacting = ""),
              t
            );
          })({}),
          je = 0,
          Ie = (function () {
            function t(e) {
              var n = this,
                i = e.pointerType,
                s = e.scopeFire;
              (r(this, t),
                (this.interactable = null),
                (this.element = null),
                (this.rect = null),
                (this._rects = void 0),
                (this.edges = null),
                (this._scopeFire = void 0),
                (this.prepared = { name: null, axis: null, edges: null }),
                (this.pointerType = void 0),
                (this.pointers = []),
                (this.downEvent = null),
                (this.downPointer = {}),
                (this._latestPointer = {
                  pointer: null,
                  event: null,
                  eventTarget: null,
                }),
                (this.prevEvent = null),
                (this.pointerIsDown = !1),
                (this.pointerWasMoved = !1),
                (this._interacting = !1),
                (this._ending = !1),
                (this._stopped = !0),
                (this._proxy = void 0),
                (this.simulation = null),
                (this.doMove = ne(function (t) {
                  this.move(t);
                }, "The interaction.doMove() method has been renamed to interaction.move()")),
                (this.coords = {
                  start: {
                    page: { x: 0, y: 0 },
                    client: { x: 0, y: 0 },
                    timeStamp: 0,
                  },
                  prev: {
                    page: { x: 0, y: 0 },
                    client: { x: 0, y: 0 },
                    timeStamp: 0,
                  },
                  cur: {
                    page: { x: 0, y: 0 },
                    client: { x: 0, y: 0 },
                    timeStamp: 0,
                  },
                  delta: {
                    page: { x: 0, y: 0 },
                    client: { x: 0, y: 0 },
                    timeStamp: 0,
                  },
                  velocity: {
                    page: { x: 0, y: 0 },
                    client: { x: 0, y: 0 },
                    timeStamp: 0,
                  },
                }),
                (this._id = je++),
                (this._scopeFire = s),
                (this.pointerType = i));
              var o = this;
              this._proxy = {};
              var a = function (t) {
                Object.defineProperty(n._proxy, t, {
                  get: function () {
                    return o[t];
                  },
                });
              };
              for (var l in Te) a(l);
              var c = function (t) {
                Object.defineProperty(n._proxy, t, {
                  value: function () {
                    return o[t].apply(o, arguments);
                  },
                });
              };
              for (var p in Ae) c(p);
              this._scopeFire("interactions:new", { interaction: this });
            }
            return (
              o(t, [
                {
                  key: "pointerMoveTolerance",
                  get: function () {
                    return 1;
                  },
                },
                {
                  key: "pointerDown",
                  value: function (t, e, n) {
                    var i = this.updatePointer(t, e, n, !0),
                      r = this.pointers[i];
                    this._scopeFire("interactions:down", {
                      pointer: t,
                      event: e,
                      eventTarget: n,
                      pointerIndex: i,
                      pointerInfo: r,
                      type: "down",
                      interaction: this,
                    });
                  },
                },
                {
                  key: "start",
                  value: function (t, e, n) {
                    return (
                      !(
                        this.interacting() ||
                        !this.pointerIsDown ||
                        this.pointers.length < ("gesture" === t.name ? 2 : 1) ||
                        !e.options[t.name].enabled
                      ) &&
                      (ie(this.prepared, t),
                      (this.interactable = e),
                      (this.element = n),
                      (this.rect = e.getRect(n)),
                      (this.edges = this.prepared.edges
                        ? Z({}, this.prepared.edges)
                        : { left: !0, right: !0, top: !0, bottom: !0 }),
                      (this._stopped = !1),
                      (this._interacting =
                        this._doPhase({
                          interaction: this,
                          event: this.downEvent,
                          phase: "start",
                        }) && !this._stopped),
                      this._interacting)
                    );
                  },
                },
                {
                  key: "pointerMove",
                  value: function (t, e, n) {
                    this.simulation ||
                      (this.modification && this.modification.endResult) ||
                      this.updatePointer(t, e, n, !1);
                    var i,
                      r,
                      s =
                        this.coords.cur.page.x === this.coords.prev.page.x &&
                        this.coords.cur.page.y === this.coords.prev.page.y &&
                        this.coords.cur.client.x ===
                          this.coords.prev.client.x &&
                        this.coords.cur.client.y === this.coords.prev.client.y;
                    this.pointerIsDown &&
                      !this.pointerWasMoved &&
                      ((i =
                        this.coords.cur.client.x - this.coords.start.client.x),
                      (r =
                        this.coords.cur.client.y - this.coords.start.client.y),
                      (this.pointerWasMoved =
                        lt(i, r) > this.pointerMoveTolerance));
                    var o,
                      a,
                      l,
                      c = this.getPointerIndex(t),
                      p = {
                        pointer: t,
                        pointerIndex: c,
                        pointerInfo: this.pointers[c],
                        event: e,
                        type: "move",
                        eventTarget: n,
                        dx: i,
                        dy: r,
                        duplicate: s,
                        interaction: this,
                      };
                    (s ||
                      ((o = this.coords.velocity),
                      (a = this.coords.delta),
                      (l = Math.max(a.timeStamp / 1e3, 0.001)),
                      (o.page.x = a.page.x / l),
                      (o.page.y = a.page.y / l),
                      (o.client.x = a.client.x / l),
                      (o.client.y = a.client.y / l),
                      (o.timeStamp = l)),
                      this._scopeFire("interactions:move", p),
                      s ||
                        this.simulation ||
                        (this.interacting() && ((p.type = null), this.move(p)),
                        this.pointerWasMoved &&
                          ht(this.coords.prev, this.coords.cur)));
                  },
                },
                {
                  key: "move",
                  value: function (t) {
                    ((t && t.event) || ut(this.coords.delta),
                      ((t = Z(
                        {
                          pointer: this._latestPointer.pointer,
                          event: this._latestPointer.event,
                          eventTarget: this._latestPointer.eventTarget,
                          interaction: this,
                        },
                        t || {},
                      )).phase = "move"),
                      this._doPhase(t));
                  },
                },
                {
                  key: "pointerUp",
                  value: function (t, e, n, i) {
                    var r = this.getPointerIndex(t);
                    -1 === r && (r = this.updatePointer(t, e, n, !1));
                    var s = /cancel$/i.test(e.type) ? "cancel" : "up";
                    (this._scopeFire("interactions:".concat(s), {
                      pointer: t,
                      pointerIndex: r,
                      pointerInfo: this.pointers[r],
                      event: e,
                      eventTarget: n,
                      type: s,
                      curEventTarget: i,
                      interaction: this,
                    }),
                      this.simulation || this.end(e),
                      this.removePointer(t, e));
                  },
                },
                {
                  key: "documentBlur",
                  value: function (t) {
                    (this.end(t),
                      this._scopeFire("interactions:blur", {
                        event: t,
                        type: "blur",
                        interaction: this,
                      }));
                  },
                },
                {
                  key: "end",
                  value: function (t) {
                    var e;
                    ((this._ending = !0),
                      (t = t || this._latestPointer.event),
                      this.interacting() &&
                        (e = this._doPhase({
                          event: t,
                          interaction: this,
                          phase: "end",
                        })),
                      (this._ending = !1),
                      !0 === e && this.stop());
                  },
                },
                {
                  key: "currentAction",
                  value: function () {
                    return this._interacting ? this.prepared.name : null;
                  },
                },
                {
                  key: "interacting",
                  value: function () {
                    return this._interacting;
                  },
                },
                {
                  key: "stop",
                  value: function () {
                    (this._scopeFire("interactions:stop", {
                      interaction: this,
                    }),
                      (this.interactable = this.element = null),
                      (this._interacting = !1),
                      (this._stopped = !0),
                      (this.prepared.name = this.prevEvent = null));
                  },
                },
                {
                  key: "getPointerIndex",
                  value: function (t) {
                    var e = ft(t);
                    return "mouse" === this.pointerType ||
                      "pen" === this.pointerType
                      ? this.pointers.length - 1
                      : St(this.pointers, function (t) {
                          return t.id === e;
                        });
                  },
                },
                {
                  key: "getPointerInfo",
                  value: function (t) {
                    return this.pointers[this.getPointerIndex(t)];
                  },
                },
                {
                  key: "updatePointer",
                  value: function (t, e, n, i) {
                    var r,
                      s,
                      o,
                      a = ft(t),
                      l = this.getPointerIndex(t),
                      c = this.pointers[l];
                    return (
                      (i = !1 !== i && (i || /(down|start)$/i.test(e.type))),
                      c
                        ? (c.pointer = t)
                        : ((c = new Oe(a, t, e, null, null)),
                          (l = this.pointers.length),
                          this.pointers.push(c)),
                      (function (t, e, n) {
                        var i = e.length > 1 ? bt(e) : e[0];
                        (mt(i, t.page),
                          (function (t, e) {
                            ((e = e || {}),
                              R.isOperaMobile && dt(t)
                                ? vt("screen", t, e)
                                : vt("client", t, e));
                          })(i, t.client),
                          (t.timeStamp = n));
                      })(
                        this.coords.cur,
                        this.pointers.map(function (t) {
                          return t.pointer;
                        }),
                        this._now(),
                      ),
                      (r = this.coords.delta),
                      (s = this.coords.prev),
                      (o = this.coords.cur),
                      (r.page.x = o.page.x - s.page.x),
                      (r.page.y = o.page.y - s.page.y),
                      (r.client.x = o.client.x - s.client.x),
                      (r.client.y = o.client.y - s.client.y),
                      (r.timeStamp = o.timeStamp - s.timeStamp),
                      i &&
                        ((this.pointerIsDown = !0),
                        (c.downTime = this.coords.cur.timeStamp),
                        (c.downTarget = n),
                        pt(this.downPointer, t),
                        this.interacting() ||
                          (ht(this.coords.start, this.coords.cur),
                          ht(this.coords.prev, this.coords.cur),
                          (this.downEvent = e),
                          (this.pointerWasMoved = !1))),
                      this._updateLatestPointer(t, e, n),
                      this._scopeFire("interactions:update-pointer", {
                        pointer: t,
                        event: e,
                        eventTarget: n,
                        down: i,
                        pointerInfo: c,
                        pointerIndex: l,
                        interaction: this,
                      }),
                      l
                    );
                  },
                },
                {
                  key: "removePointer",
                  value: function (t, e) {
                    var n = this.getPointerIndex(t);
                    if (-1 !== n) {
                      var i = this.pointers[n];
                      (this._scopeFire("interactions:remove-pointer", {
                        pointer: t,
                        event: e,
                        eventTarget: null,
                        pointerIndex: n,
                        pointerInfo: i,
                        interaction: this,
                      }),
                        this.pointers.splice(n, 1),
                        (this.pointerIsDown = !1));
                    }
                  },
                },
                {
                  key: "_updateLatestPointer",
                  value: function (t, e, n) {
                    ((this._latestPointer.pointer = t),
                      (this._latestPointer.event = e),
                      (this._latestPointer.eventTarget = n));
                  },
                },
                {
                  key: "destroy",
                  value: function () {
                    ((this._latestPointer.pointer = null),
                      (this._latestPointer.event = null),
                      (this._latestPointer.eventTarget = null));
                  },
                },
                {
                  key: "_createPreparedEvent",
                  value: function (t, e, n, i) {
                    return new De(
                      this,
                      t,
                      this.prepared.name,
                      e,
                      this.element,
                      n,
                      i,
                    );
                  },
                },
                {
                  key: "_fireEvent",
                  value: function (t) {
                    var e;
                    (null == (e = this.interactable) || e.fire(t),
                      (!this.prevEvent ||
                        t.timeStamp >= this.prevEvent.timeStamp) &&
                        (this.prevEvent = t));
                  },
                },
                {
                  key: "_doPhase",
                  value: function (t) {
                    var e = t.event,
                      n = t.phase,
                      i = t.preEnd,
                      r = t.type,
                      s = this.rect;
                    if (
                      (s &&
                        "move" === n &&
                        (rt(
                          this.edges,
                          s,
                          this.coords.delta[
                            this.interactable.options.deltaSource
                          ],
                        ),
                        (s.width = s.right - s.left),
                        (s.height = s.bottom - s.top)),
                      !1 ===
                        this._scopeFire(
                          "interactions:before-action-".concat(n),
                          t,
                        ))
                    )
                      return !1;
                    var o = (t.iEvent = this._createPreparedEvent(e, n, i, r));
                    return (
                      this._scopeFire("interactions:action-".concat(n), t),
                      "start" === n && (this.prevEvent = o),
                      this._fireEvent(o),
                      this._scopeFire(
                        "interactions:after-action-".concat(n),
                        t,
                      ),
                      !0
                    );
                  },
                },
                {
                  key: "_now",
                  value: function () {
                    return Date.now();
                  },
                },
              ]),
              t
            );
          })();
        function ze(t) {
          Be(t.interaction);
        }
        function Be(t) {
          if (
            !(function (t) {
              return !(!t.offset.pending.x && !t.offset.pending.y);
            })(t)
          )
            return !1;
          var e = t.offset.pending;
          return (
            Re(t.coords.cur, e),
            Re(t.coords.delta, e),
            rt(t.edges, t.rect, e),
            (e.x = 0),
            (e.y = 0),
            !0
          );
        }
        function Ue(t) {
          var e = t.x,
            n = t.y;
          ((this.offset.pending.x += e),
            (this.offset.pending.y += n),
            (this.offset.total.x += e),
            (this.offset.total.y += n));
        }
        function Re(t, e) {
          var n = t.page,
            i = t.client,
            r = e.x,
            s = e.y;
          ((n.x += r), (n.y += s), (i.x += r), (i.y += s));
        }
        Ae.offsetBy = "";
        var Ne = {
            id: "offset",
            before: ["modifiers", "pointer-events", "actions", "inertia"],
            install: function (t) {
              t.Interaction.prototype.offsetBy = Ue;
            },
            listeners: {
              "interactions:new": function (t) {
                t.interaction.offset = {
                  total: { x: 0, y: 0 },
                  pending: { x: 0, y: 0 },
                };
              },
              "interactions:update-pointer": function (t) {
                return (function (t) {
                  t.pointerIsDown &&
                    (Re(t.coords.cur, t.offset.total),
                    (t.offset.pending.x = 0),
                    (t.offset.pending.y = 0));
                })(t.interaction);
              },
              "interactions:before-action-start": ze,
              "interactions:before-action-move": ze,
              "interactions:before-action-end": function (t) {
                var e = t.interaction;
                if (Be(e)) return (e.move({ offset: !0 }), e.end(), !1);
              },
              "interactions:stop": function (t) {
                var e = t.interaction;
                ((e.offset.total.x = 0),
                  (e.offset.total.y = 0),
                  (e.offset.pending.x = 0),
                  (e.offset.pending.y = 0));
              },
            },
          },
          Fe = (function () {
            function t(e) {
              (r(this, t),
                (this.active = !1),
                (this.isModified = !1),
                (this.smoothEnd = !1),
                (this.allowResume = !1),
                (this.modification = void 0),
                (this.modifierCount = 0),
                (this.modifierArg = void 0),
                (this.startCoords = void 0),
                (this.t0 = 0),
                (this.v0 = 0),
                (this.te = 0),
                (this.targetOffset = void 0),
                (this.modifiedOffset = void 0),
                (this.currentOffset = void 0),
                (this.lambda_v0 = 0),
                (this.one_ve_v0 = 0),
                (this.timeout = void 0),
                (this.interaction = void 0),
                (this.interaction = e));
            }
            return (
              o(t, [
                {
                  key: "start",
                  value: function (t) {
                    var e = this.interaction,
                      n = Ke(e);
                    if (!n || !n.enabled) return !1;
                    var i = e.coords.velocity.client,
                      r = lt(i.x, i.y),
                      s = this.modification || (this.modification = new Ee(e));
                    if (
                      (s.copyFrom(e.modification),
                      (this.t0 = e._now()),
                      (this.allowResume = n.allowResume),
                      (this.v0 = r),
                      (this.currentOffset = { x: 0, y: 0 }),
                      (this.startCoords = e.coords.cur.page),
                      (this.modifierArg = s.fillArg({
                        pageCoords: this.startCoords,
                        preEnd: !0,
                        phase: "inertiastart",
                      })),
                      this.t0 - e.coords.cur.timeStamp < 50 &&
                        r > n.minSpeed &&
                        r > n.endSpeed)
                    )
                      this.startInertia();
                    else {
                      if (
                        ((s.result = s.setAll(this.modifierArg)),
                        !s.result.changed)
                      )
                        return !1;
                      this.startSmoothEnd();
                    }
                    return (
                      (e.modification.result.rect = null),
                      e.offsetBy(this.targetOffset),
                      e._doPhase({
                        interaction: e,
                        event: t,
                        phase: "inertiastart",
                      }),
                      e.offsetBy({
                        x: -this.targetOffset.x,
                        y: -this.targetOffset.y,
                      }),
                      (e.modification.result.rect = null),
                      (this.active = !0),
                      (e.simulation = this),
                      !0
                    );
                  },
                },
                {
                  key: "startInertia",
                  value: function () {
                    var t = this,
                      e = this.interaction.coords.velocity.client,
                      n = Ke(this.interaction),
                      i = n.resistance,
                      r = -Math.log(n.endSpeed / this.v0) / i;
                    ((this.targetOffset = {
                      x: (e.x - r) / i,
                      y: (e.y - r) / i,
                    }),
                      (this.te = r),
                      (this.lambda_v0 = i / this.v0),
                      (this.one_ve_v0 = 1 - n.endSpeed / this.v0));
                    var s = this.modification,
                      o = this.modifierArg;
                    ((o.pageCoords = {
                      x: this.startCoords.x + this.targetOffset.x,
                      y: this.startCoords.y + this.targetOffset.y,
                    }),
                      (s.result = s.setAll(o)),
                      s.result.changed &&
                        ((this.isModified = !0),
                        (this.modifiedOffset = {
                          x: this.targetOffset.x + s.result.delta.x,
                          y: this.targetOffset.y + s.result.delta.y,
                        })),
                      this.onNextFrame(function () {
                        return t.inertiaTick();
                      }));
                  },
                },
                {
                  key: "startSmoothEnd",
                  value: function () {
                    var t = this;
                    ((this.smoothEnd = !0),
                      (this.isModified = !0),
                      (this.targetOffset = {
                        x: this.modification.result.delta.x,
                        y: this.modification.result.delta.y,
                      }),
                      this.onNextFrame(function () {
                        return t.smoothEndTick();
                      }));
                  },
                },
                {
                  key: "onNextFrame",
                  value: function (t) {
                    var e = this;
                    this.timeout = Wt(function () {
                      e.active && t();
                    });
                  },
                },
                {
                  key: "inertiaTick",
                  value: function () {
                    var t,
                      e,
                      n,
                      i,
                      r,
                      s = this,
                      o = this.interaction,
                      a = Ke(o).resistance,
                      l = (o._now() - this.t0) / 1e3;
                    if (l < this.te) {
                      var c,
                        p =
                          1 -
                          (Math.exp(-a * l) - this.lambda_v0) / this.one_ve_v0;
                      this.isModified
                        ? ((t = this.targetOffset.x),
                          (e = this.targetOffset.y),
                          (n = this.modifiedOffset.x),
                          (i = this.modifiedOffset.y),
                          (c = { x: qe((r = p), 0, t, n), y: qe(r, 0, e, i) }))
                        : (c = {
                            x: this.targetOffset.x * p,
                            y: this.targetOffset.y * p,
                          });
                      var h = {
                        x: c.x - this.currentOffset.x,
                        y: c.y - this.currentOffset.y,
                      };
                      ((this.currentOffset.x += h.x),
                        (this.currentOffset.y += h.y),
                        o.offsetBy(h),
                        o.move(),
                        this.onNextFrame(function () {
                          return s.inertiaTick();
                        }));
                    } else
                      (o.offsetBy({
                        x: this.modifiedOffset.x - this.currentOffset.x,
                        y: this.modifiedOffset.y - this.currentOffset.y,
                      }),
                        this.end());
                  },
                },
                {
                  key: "smoothEndTick",
                  value: function () {
                    var t = this,
                      e = this.interaction,
                      n = e._now() - this.t0,
                      i = Ke(e).smoothEndDuration;
                    if (n < i) {
                      var r = {
                          x: He(n, 0, this.targetOffset.x, i),
                          y: He(n, 0, this.targetOffset.y, i),
                        },
                        s = {
                          x: r.x - this.currentOffset.x,
                          y: r.y - this.currentOffset.y,
                        };
                      ((this.currentOffset.x += s.x),
                        (this.currentOffset.y += s.y),
                        e.offsetBy(s),
                        e.move({ skipModifiers: this.modifierCount }),
                        this.onNextFrame(function () {
                          return t.smoothEndTick();
                        }));
                    } else
                      (e.offsetBy({
                        x: this.targetOffset.x - this.currentOffset.x,
                        y: this.targetOffset.y - this.currentOffset.y,
                      }),
                        this.end());
                  },
                },
                {
                  key: "resume",
                  value: function (t) {
                    var e = t.pointer,
                      n = t.event,
                      i = t.eventTarget,
                      r = this.interaction;
                    (r.offsetBy({
                      x: -this.currentOffset.x,
                      y: -this.currentOffset.y,
                    }),
                      r.updatePointer(e, n, i, !0),
                      r._doPhase({ interaction: r, event: n, phase: "resume" }),
                      ht(r.coords.prev, r.coords.cur),
                      this.stop());
                  },
                },
                {
                  key: "end",
                  value: function () {
                    (this.interaction.move(),
                      this.interaction.end(),
                      this.stop());
                  },
                },
                {
                  key: "stop",
                  value: function () {
                    ((this.active = this.smoothEnd = !1),
                      (this.interaction.simulation = null),
                      Xt(this.timeout));
                  },
                },
              ]),
              t
            );
          })();
        function Ke(t) {
          var e = t.interactable,
            n = t.prepared;
          return e && e.options && n.name && e.options[n.name].inertia;
        }
        var $e = {
          id: "inertia",
          before: ["modifiers", "actions"],
          install: function (t) {
            var e = t.defaults;
            (t.usePlugin(Ne),
              t.usePlugin(Me),
              (t.actions.phases.inertiastart = !0),
              (t.actions.phases.resume = !0),
              (e.perAction.inertia = {
                enabled: !1,
                resistance: 10,
                minSpeed: 100,
                endSpeed: 10,
                allowResume: !0,
                smoothEndDuration: 300,
              }));
          },
          listeners: {
            "interactions:new": function (t) {
              var e = t.interaction;
              e.inertia = new Fe(e);
            },
            "interactions:before-action-end": function (t) {
              var e = t.interaction,
                n = t.event;
              return (
                (!e._interacting || e.simulation || !e.inertia.start(n)) && null
              );
            },
            "interactions:down": function (t) {
              var e = t.interaction,
                n = t.eventTarget,
                i = e.inertia;
              if (i.active)
                for (var r = n; M(r);) {
                  if (r === e.element) {
                    i.resume(t);
                    break;
                  }
                  r = K(r);
                }
            },
            "interactions:stop": function (t) {
              var e = t.interaction.inertia;
              e.active && e.stop();
            },
            "interactions:before-action-resume": function (t) {
              var e = t.interaction.modification;
              (e.stop(t),
                e.start(t, t.interaction.coords.cur.page),
                e.applyToInteraction(t));
            },
            "interactions:before-action-inertiastart": function (t) {
              return t.interaction.modification.setAndApply(t);
            },
            "interactions:action-resume": Ve,
            "interactions:action-inertiastart": Ve,
            "interactions:after-action-inertiastart": function (t) {
              return t.interaction.modification.restoreInteractionCoords(t);
            },
            "interactions:after-action-resume": function (t) {
              return t.interaction.modification.restoreInteractionCoords(t);
            },
          },
        };
        function qe(t, e, n, i) {
          var r = 1 - t;
          return r * r * e + 2 * r * t * n + t * t * i;
        }
        function He(t, e, n, i) {
          return -n * (t /= i) * (t - 2) + e;
        }
        var Ge = $e;
        function Ye(t, e) {
          for (var n = 0; n < e.length; n++) {
            var i = e[n];
            if (t.immediatePropagationStopped) break;
            i(t);
          }
        }
        var We = (function () {
            function t(e) {
              (r(this, t),
                (this.options = void 0),
                (this.types = {}),
                (this.propagationStopped = !1),
                (this.immediatePropagationStopped = !1),
                (this.global = void 0),
                (this.options = Z({}, e || {})));
            }
            return (
              o(t, [
                {
                  key: "fire",
                  value: function (t) {
                    var e,
                      n = this.global;
                    ((e = this.types[t.type]) && Ye(t, e),
                      !t.propagationStopped &&
                        n &&
                        (e = n[t.type]) &&
                        Ye(t, e));
                  },
                },
                {
                  key: "on",
                  value: function (t, e) {
                    var n = ot(t, e);
                    for (t in n) this.types[t] = Et(this.types[t] || [], n[t]);
                  },
                },
                {
                  key: "off",
                  value: function (t, e) {
                    var n = ot(t, e);
                    for (t in n) {
                      var i = this.types[t];
                      if (i && i.length)
                        for (var r = 0, s = n[t]; r < s.length; r++) {
                          var o = s[r],
                            a = i.indexOf(o);
                          -1 !== a && i.splice(a, 1);
                        }
                    }
                  },
                },
                {
                  key: "getRect",
                  value: function (t) {
                    return null;
                  },
                },
              ]),
              t
            );
          })(),
          Xe = (function () {
            function t(e) {
              (r(this, t),
                (this.currentTarget = void 0),
                (this.originalEvent = void 0),
                (this.type = void 0),
                (this.originalEvent = e),
                pt(this, e));
            }
            return (
              o(t, [
                {
                  key: "preventOriginalDefault",
                  value: function () {
                    this.originalEvent.preventDefault();
                  },
                },
                {
                  key: "stopPropagation",
                  value: function () {
                    this.originalEvent.stopPropagation();
                  },
                },
                {
                  key: "stopImmediatePropagation",
                  value: function () {
                    this.originalEvent.stopImmediatePropagation();
                  },
                },
              ]),
              t
            );
          })();
        function Je(t) {
          return P(t)
            ? { capture: !!t.capture, passive: !!t.passive }
            : { capture: !!t, passive: !1 };
        }
        function Qe(t, e) {
          return (
            t === e ||
            ("boolean" == typeof t
              ? !!e.capture === t && 0 == !!e.passive
              : !!t.capture == !!e.capture && !!t.passive == !!e.passive)
          );
        }
        var Ze = {
            id: "events",
            install: function (t) {
              var e,
                n = [],
                i = {},
                r = [],
                s = {
                  add: o,
                  remove: a,
                  addDelegate: function (t, e, n, s, a) {
                    var p = Je(a);
                    if (!i[n]) {
                      i[n] = [];
                      for (var h = 0; h < r.length; h++) {
                        var u = r[h];
                        (o(u, n, l), o(u, n, c, !0));
                      }
                    }
                    var d = i[n],
                      v = Vt(d, function (n) {
                        return n.selector === t && n.context === e;
                      });
                    (v ||
                      ((v = { selector: t, context: e, listeners: [] }),
                      d.push(v)),
                      v.listeners.push({ func: s, options: p }));
                  },
                  removeDelegate: function (t, e, n, r, s) {
                    var o,
                      p = Je(s),
                      h = i[n],
                      u = !1;
                    if (h)
                      for (o = h.length - 1; o >= 0; o--) {
                        var d = h[o];
                        if (d.selector === t && d.context === e) {
                          for (
                            var v = d.listeners, m = v.length - 1;
                            m >= 0;
                            m--
                          ) {
                            var f = v[m];
                            if (f.func === r && Qe(f.options, p)) {
                              (v.splice(m, 1),
                                v.length ||
                                  (h.splice(o, 1), a(e, n, l), a(e, n, c, !0)),
                                (u = !0));
                              break;
                            }
                          }
                          if (u) break;
                        }
                      }
                  },
                  delegateListener: l,
                  delegateUseCapture: c,
                  delegatedEvents: i,
                  documents: r,
                  targets: n,
                  supportsOptions: !1,
                  supportsPassive: !1,
                };
              function o(t, e, i, r) {
                if (t.addEventListener) {
                  var o = Je(r),
                    a = Vt(n, function (e) {
                      return e.eventTarget === t;
                    });
                  (a || ((a = { eventTarget: t, events: {} }), n.push(a)),
                    a.events[e] || (a.events[e] = []),
                    Vt(a.events[e], function (t) {
                      return t.func === i && Qe(t.options, o);
                    }) ||
                      (t.addEventListener(
                        e,
                        i,
                        s.supportsOptions ? o : o.capture,
                      ),
                      a.events[e].push({ func: i, options: o })));
                }
              }
              function a(t, e, i, r) {
                if (t.addEventListener && t.removeEventListener) {
                  var o = St(n, function (e) {
                      return e.eventTarget === t;
                    }),
                    l = n[o];
                  if (l && l.events)
                    if ("all" !== e) {
                      var c = !1,
                        p = l.events[e];
                      if (p) {
                        if ("all" === i) {
                          for (var h = p.length - 1; h >= 0; h--) {
                            var u = p[h];
                            a(t, e, u.func, u.options);
                          }
                          return;
                        }
                        for (var d = Je(r), v = 0; v < p.length; v++) {
                          var m = p[v];
                          if (m.func === i && Qe(m.options, d)) {
                            (t.removeEventListener(
                              e,
                              i,
                              s.supportsOptions ? d : d.capture,
                            ),
                              p.splice(v, 1),
                              0 === p.length && (delete l.events[e], (c = !0)));
                            break;
                          }
                        }
                      }
                      c && !Object.keys(l.events).length && n.splice(o, 1);
                    } else
                      for (e in l.events)
                        l.events.hasOwnProperty(e) && a(t, e, "all");
                }
              }
              function l(t, e) {
                for (
                  var n = Je(e),
                    r = new Xe(t),
                    s = i[t.type],
                    o = Ct(t)[0],
                    a = o;
                  M(a);
                ) {
                  for (var l = 0; l < s.length; l++) {
                    var c = s[l],
                      p = c.selector,
                      h = c.context;
                    if ($(a, p) && N(h, o) && N(h, a)) {
                      var u = c.listeners;
                      r.currentTarget = a;
                      for (var d = 0; d < u.length; d++) {
                        var v = u[d];
                        Qe(v.options, n) && v.func(r);
                      }
                    }
                  }
                  a = K(a);
                }
              }
              function c(t) {
                return l(t, !0);
              }
              return (
                null == (e = t.document) ||
                  e.createElement("div").addEventListener("test", null, {
                    get capture() {
                      return (s.supportsOptions = !0);
                    },
                    get passive() {
                      return (s.supportsPassive = !0);
                    },
                  }),
                (t.events = s),
                s
              );
            },
          },
          tn = {
            methodOrder: [
              "simulationResume",
              "mouseOrPen",
              "hasPointer",
              "idle",
            ],
            search: function (t) {
              for (var e = 0, n = tn.methodOrder; e < n.length; e++) {
                var i = tn[n[e]](t);
                if (i) return i;
              }
              return null;
            },
            simulationResume: function (t) {
              var e = t.pointerType,
                n = t.eventType,
                i = t.eventTarget,
                r = t.scope;
              if (!/down|start/i.test(n)) return null;
              for (var s = 0, o = r.interactions.list; s < o.length; s++) {
                var a = o[s],
                  l = i;
                if (
                  a.simulation &&
                  a.simulation.allowResume &&
                  a.pointerType === e
                )
                  for (; l;) {
                    if (l === a.element) return a;
                    l = K(l);
                  }
              }
              return null;
            },
            mouseOrPen: function (t) {
              var e,
                n = t.pointerId,
                i = t.pointerType,
                r = t.eventType,
                s = t.scope;
              if ("mouse" !== i && "pen" !== i) return null;
              for (var o = 0, a = s.interactions.list; o < a.length; o++) {
                var l = a[o];
                if (l.pointerType === i) {
                  if (l.simulation && !en(l, n)) continue;
                  if (l.interacting()) return l;
                  e || (e = l);
                }
              }
              if (e) return e;
              for (var c = 0, p = s.interactions.list; c < p.length; c++) {
                var h = p[c];
                if (!(h.pointerType !== i || (/down/i.test(r) && h.simulation)))
                  return h;
              }
              return null;
            },
            hasPointer: function (t) {
              for (
                var e = t.pointerId, n = 0, i = t.scope.interactions.list;
                n < i.length;
                n++
              ) {
                var r = i[n];
                if (en(r, e)) return r;
              }
              return null;
            },
            idle: function (t) {
              for (
                var e = t.pointerType, n = 0, i = t.scope.interactions.list;
                n < i.length;
                n++
              ) {
                var r = i[n];
                if (1 === r.pointers.length) {
                  var s = r.interactable;
                  if (s && (!s.options.gesture || !s.options.gesture.enabled))
                    continue;
                } else if (r.pointers.length >= 2) continue;
                if (!r.interacting() && e === r.pointerType) return r;
              }
              return null;
            },
          };
        function en(t, e) {
          return t.pointers.some(function (t) {
            return t.id === e;
          });
        }
        var nn = tn,
          rn = [
            "pointerDown",
            "pointerMove",
            "pointerUp",
            "updatePointer",
            "removePointer",
            "windowBlur",
          ];
        function sn(t, e) {
          return function (n) {
            var i = e.interactions.list,
              r = xt(n),
              s = Ct(n),
              o = s[0],
              a = s[1],
              l = [];
            if (/^touch/.test(n.type)) {
              e.prevTouchTime = e.now();
              for (var c = 0, p = n.changedTouches; c < p.length; c++) {
                var h = p[c],
                  u = {
                    pointer: h,
                    pointerId: ft(h),
                    pointerType: r,
                    eventType: n.type,
                    eventTarget: o,
                    curEventTarget: a,
                    scope: e,
                  },
                  d = on(u);
                l.push([u.pointer, u.eventTarget, u.curEventTarget, d]);
              }
            } else {
              var v = !1;
              if (!R.supportsPointerEvent && /mouse/.test(n.type)) {
                for (var m = 0; m < i.length && !v; m++)
                  v = "mouse" !== i[m].pointerType && i[m].pointerIsDown;
                v = v || e.now() - e.prevTouchTime < 500 || 0 === n.timeStamp;
              }
              if (!v) {
                var f = {
                    pointer: n,
                    pointerId: ft(n),
                    pointerType: r,
                    eventType: n.type,
                    curEventTarget: a,
                    eventTarget: o,
                    scope: e,
                  },
                  g = on(f);
                l.push([f.pointer, f.eventTarget, f.curEventTarget, g]);
              }
            }
            for (var b = 0; b < l.length; b++) {
              var w = l[b],
                _ = w[0],
                y = w[1],
                x = w[2];
              w[3][t](_, n, y, x);
            }
          };
        }
        function on(t) {
          var e = t.pointerType,
            n = t.scope,
            i = { interaction: nn.search(t), searchDetails: t };
          return (
            n.fire("interactions:find", i),
            i.interaction || n.interactions.new({ pointerType: e })
          );
        }
        function an(t, e) {
          var n = t.doc,
            i = t.scope,
            r = t.options,
            s = i.interactions.docEvents,
            o = i.events,
            a = o[e];
          for (var l in (i.browser.isIOS &&
            !r.events &&
            (r.events = { passive: !1 }),
          o.delegatedEvents))
            (a(n, l, o.delegateListener), a(n, l, o.delegateUseCapture, !0));
          for (var c = r && r.events, p = 0; p < s.length; p++) {
            var h = s[p];
            a(n, h.type, h.listener, c);
          }
        }
        var ln = {
            id: "core/interactions",
            install: function (t) {
              for (var e = {}, n = 0; n < rn.length; n++) {
                var i = rn[n];
                e[i] = sn(i, t);
              }
              var s,
                a = R.pEventTypes;
              function c() {
                for (var e = 0, n = t.interactions.list; e < n.length; e++) {
                  var i = n[e];
                  if (
                    i.pointerIsDown &&
                    "touch" === i.pointerType &&
                    !i._interacting
                  )
                    for (
                      var r = function () {
                          var e = o[s];
                          t.documents.some(function (t) {
                            return N(t.doc, e.downTarget);
                          }) || i.removePointer(e.pointer, e.event);
                        },
                        s = 0,
                        o = i.pointers;
                      s < o.length;
                      s++
                    )
                      r();
                }
              }
              ((s = B.PointerEvent
                ? [
                    { type: a.down, listener: c },
                    { type: a.down, listener: e.pointerDown },
                    { type: a.move, listener: e.pointerMove },
                    { type: a.up, listener: e.pointerUp },
                    { type: a.cancel, listener: e.pointerUp },
                  ]
                : [
                    { type: "mousedown", listener: e.pointerDown },
                    { type: "mousemove", listener: e.pointerMove },
                    { type: "mouseup", listener: e.pointerUp },
                    { type: "touchstart", listener: c },
                    { type: "touchstart", listener: e.pointerDown },
                    { type: "touchmove", listener: e.pointerMove },
                    { type: "touchend", listener: e.pointerUp },
                    { type: "touchcancel", listener: e.pointerUp },
                  ]).push({
                type: "blur",
                listener: function (e) {
                  for (var n = 0, i = t.interactions.list; n < i.length; n++)
                    i[n].documentBlur(e);
                },
              }),
                (t.prevTouchTime = 0),
                (t.Interaction = (function (e) {
                  l(i, e);
                  var n = u(i);
                  function i() {
                    return (r(this, i), n.apply(this, arguments));
                  }
                  return (
                    o(i, [
                      {
                        key: "pointerMoveTolerance",
                        get: function () {
                          return t.interactions.pointerMoveTolerance;
                        },
                        set: function (e) {
                          t.interactions.pointerMoveTolerance = e;
                        },
                      },
                      {
                        key: "_now",
                        value: function () {
                          return t.now();
                        },
                      },
                    ]),
                    i
                  );
                })(Ie)),
                (t.interactions = {
                  list: [],
                  new: function (e) {
                    e.scopeFire = function (e, n) {
                      return t.fire(e, n);
                    };
                    var n = new t.Interaction(e);
                    return (t.interactions.list.push(n), n);
                  },
                  listeners: e,
                  docEvents: s,
                  pointerMoveTolerance: 1,
                }),
                t.usePlugin(xe));
            },
            listeners: {
              "scope:add-document": function (t) {
                return an(t, "add");
              },
              "scope:remove-document": function (t) {
                return an(t, "remove");
              },
              "interactable:unset": function (t, e) {
                for (
                  var n = t.interactable, i = e.interactions.list.length - 1;
                  i >= 0;
                  i--
                ) {
                  var r = e.interactions.list[i];
                  r.interactable === n &&
                    (r.stop(),
                    e.fire("interactions:destroy", { interaction: r }),
                    r.destroy(),
                    e.interactions.list.length > 2 &&
                      e.interactions.list.splice(i, 1));
                }
              },
            },
            onDocSignal: an,
            doOnInteractions: sn,
            methodNames: rn,
          },
          cn = (function (t) {
            return ((t[(t.On = 0)] = "On"), (t[(t.Off = 1)] = "Off"), t);
          })(cn || {}),
          pn = (function () {
            function t(e, n, i, s) {
              (r(this, t),
                (this.target = void 0),
                (this.options = void 0),
                (this._actions = void 0),
                (this.events = new We()),
                (this._context = void 0),
                (this._win = void 0),
                (this._doc = void 0),
                (this._scopeEvents = void 0),
                (this._actions = n.actions),
                (this.target = e),
                (this._context = n.context || i),
                (this._win = w(Q(e) ? this._context : e)),
                (this._doc = this._win.document),
                (this._scopeEvents = s),
                this.set(n));
            }
            return (
              o(t, [
                {
                  key: "_defaults",
                  get: function () {
                    return { base: {}, perAction: {}, actions: {} };
                  },
                },
                {
                  key: "setOnEvents",
                  value: function (t, e) {
                    return (
                      E(e.onstart) && this.on("".concat(t, "start"), e.onstart),
                      E(e.onmove) && this.on("".concat(t, "move"), e.onmove),
                      E(e.onend) && this.on("".concat(t, "end"), e.onend),
                      E(e.oninertiastart) &&
                        this.on("".concat(t, "inertiastart"), e.oninertiastart),
                      this
                    );
                  },
                },
                {
                  key: "updatePerActionListeners",
                  value: function (t, e, n) {
                    var i,
                      r = this,
                      s =
                        null == (i = this._actions.map[t])
                          ? void 0
                          : i.filterEventType,
                      o = function (t) {
                        return (null == s || s(t)) && Ce(t, r._actions);
                      };
                    ((D(e) || P(e)) && this._onOff(cn.Off, t, e, void 0, o),
                      (D(n) || P(n)) && this._onOff(cn.On, t, n, void 0, o));
                  },
                },
                {
                  key: "setPerAction",
                  value: function (t, e) {
                    var n = this._defaults;
                    for (var i in e) {
                      var r = i,
                        s = this.options[t],
                        o = e[r];
                      ("listeners" === r &&
                        this.updatePerActionListeners(t, s.listeners, o),
                        D(o)
                          ? (s[r] = kt(o))
                          : L(o)
                            ? ((s[r] = Z(s[r] || {}, Pe(o))),
                              P(n.perAction[r]) &&
                                "enabled" in n.perAction[r] &&
                                (s[r].enabled = !1 !== o.enabled))
                            : S(o) && P(n.perAction[r])
                              ? (s[r].enabled = o)
                              : (s[r] = o));
                    }
                  },
                },
                {
                  key: "getRect",
                  value: function (t) {
                    return (
                      (t = t || (M(this.target) ? this.target : null)),
                      V(this.target) &&
                        (t = t || this._context.querySelector(this.target)),
                      X(t)
                    );
                  },
                },
                {
                  key: "rectChecker",
                  value: function (t) {
                    var e = this;
                    return E(t)
                      ? ((this.getRect = function (n) {
                          var i = Z({}, t.call(e, n));
                          return (
                            "width" in i ||
                              ((i.width = i.right - i.left),
                              (i.height = i.bottom - i.top)),
                            i
                          );
                        }),
                        this)
                      : null === t
                        ? (delete this.getRect, this)
                        : this.getRect;
                  },
                },
                {
                  key: "_backCompatOption",
                  value: function (t, e) {
                    if (Q(e) || P(e)) {
                      for (var n in ((this.options[t] = e), this._actions.map))
                        this.options[n][t] = e;
                      return this;
                    }
                    return this.options[t];
                  },
                },
                {
                  key: "origin",
                  value: function (t) {
                    return this._backCompatOption("origin", t);
                  },
                },
                {
                  key: "deltaSource",
                  value: function (t) {
                    return "page" === t || "client" === t
                      ? ((this.options.deltaSource = t), this)
                      : this.options.deltaSource;
                  },
                },
                {
                  key: "getAllElements",
                  value: function () {
                    var t = this.target;
                    return V(t)
                      ? Array.from(this._context.querySelectorAll(t))
                      : E(t) && t.getAllElements
                        ? t.getAllElements()
                        : M(t)
                          ? [t]
                          : [];
                  },
                },
                {
                  key: "context",
                  value: function () {
                    return this._context;
                  },
                },
                {
                  key: "inContext",
                  value: function (t) {
                    return (
                      this._context === t.ownerDocument || N(this._context, t)
                    );
                  },
                },
                {
                  key: "testIgnoreAllow",
                  value: function (t, e, n) {
                    return (
                      !this.testIgnore(t.ignoreFrom, e, n) &&
                      this.testAllow(t.allowFrom, e, n)
                    );
                  },
                },
                {
                  key: "testAllow",
                  value: function (t, e, n) {
                    return (
                      !t || (!!M(n) && (V(t) ? G(n, t, e) : !!M(t) && N(t, n)))
                    );
                  },
                },
                {
                  key: "testIgnore",
                  value: function (t, e, n) {
                    return (
                      !(!t || !M(n)) && (V(t) ? G(n, t, e) : !!M(t) && N(t, n))
                    );
                  },
                },
                {
                  key: "fire",
                  value: function (t) {
                    return (this.events.fire(t), this);
                  },
                },
                {
                  key: "_onOff",
                  value: function (t, e, n, i, r) {
                    P(e) && !D(e) && ((i = n), (n = null));
                    var s = ot(e, n, r);
                    for (var o in s) {
                      "wheel" === o && (o = R.wheelEvent);
                      for (var a = 0, l = s[o]; a < l.length; a++) {
                        var c = l[a];
                        Ce(o, this._actions)
                          ? this.events[t === cn.On ? "on" : "off"](o, c)
                          : V(this.target)
                            ? this._scopeEvents[
                                t === cn.On ? "addDelegate" : "removeDelegate"
                              ](this.target, this._context, o, c, i)
                            : this._scopeEvents[t === cn.On ? "add" : "remove"](
                                this.target,
                                o,
                                c,
                                i,
                              );
                      }
                    }
                    return this;
                  },
                },
                {
                  key: "on",
                  value: function (t, e, n) {
                    return this._onOff(cn.On, t, e, n);
                  },
                },
                {
                  key: "off",
                  value: function (t, e, n) {
                    return this._onOff(cn.Off, t, e, n);
                  },
                },
                {
                  key: "set",
                  value: function (t) {
                    var e = this._defaults;
                    for (var n in (P(t) || (t = {}),
                    (this.options = Pe(e.base)),
                    this._actions.methodDict)) {
                      var i = n,
                        r = this._actions.methodDict[i];
                      ((this.options[i] = {}),
                        this.setPerAction(
                          i,
                          Z(Z({}, e.perAction), e.actions[i]),
                        ),
                        this[r](t[i]));
                    }
                    for (var s in t)
                      "getRect" !== s
                        ? E(this[s]) && this[s](t[s])
                        : this.rectChecker(t.getRect);
                    return this;
                  },
                },
                {
                  key: "unset",
                  value: function () {
                    if (V(this.target))
                      for (var t in this._scopeEvents.delegatedEvents)
                        for (
                          var e = this._scopeEvents.delegatedEvents[t],
                            n = e.length - 1;
                          n >= 0;
                          n--
                        ) {
                          var i = e[n],
                            r = i.selector,
                            s = i.context,
                            o = i.listeners;
                          r === this.target &&
                            s === this._context &&
                            e.splice(n, 1);
                          for (var a = o.length - 1; a >= 0; a--)
                            this._scopeEvents.removeDelegate(
                              this.target,
                              this._context,
                              t,
                              o[a][0],
                              o[a][1],
                            );
                        }
                    else this._scopeEvents.remove(this.target, "all");
                  },
                },
              ]),
              t
            );
          })(),
          hn = (function () {
            function t(e) {
              var n = this;
              (r(this, t),
                (this.list = []),
                (this.selectorMap = {}),
                (this.scope = void 0),
                (this.scope = e),
                e.addListeners({
                  "interactable:unset": function (t) {
                    var e = t.interactable,
                      i = e.target,
                      r = V(i) ? n.selectorMap[i] : i[n.scope.id],
                      s = St(r, function (t) {
                        return t === e;
                      });
                    r.splice(s, 1);
                  },
                }));
            }
            return (
              o(t, [
                {
                  key: "new",
                  value: function (t, e) {
                    e = Z(e || {}, { actions: this.scope.actions });
                    var n = new this.scope.Interactable(
                      t,
                      e,
                      this.scope.document,
                      this.scope.events,
                    );
                    return (
                      this.scope.addDocument(n._doc),
                      this.list.push(n),
                      V(t)
                        ? (this.selectorMap[t] || (this.selectorMap[t] = []),
                          this.selectorMap[t].push(n))
                        : (n.target[this.scope.id] ||
                            Object.defineProperty(t, this.scope.id, {
                              value: [],
                              configurable: !0,
                            }),
                          t[this.scope.id].push(n)),
                      this.scope.fire("interactable:new", {
                        target: t,
                        options: e,
                        interactable: n,
                        win: this.scope._win,
                      }),
                      n
                    );
                  },
                },
                {
                  key: "getExisting",
                  value: function (t, e) {
                    var n = (e && e.context) || this.scope.document,
                      i = V(t),
                      r = i ? this.selectorMap[t] : t[this.scope.id];
                    if (r)
                      return Vt(r, function (e) {
                        return e._context === n && (i || e.inContext(t));
                      });
                  },
                },
                {
                  key: "forEachMatch",
                  value: function (t, e) {
                    for (var n = 0, i = this.list; n < i.length; n++) {
                      var r = i[n],
                        s = void 0;
                      if (
                        ((V(r.target)
                          ? M(t) && $(t, r.target)
                          : t === r.target) &&
                          r.inContext(t) &&
                          (s = e(r)),
                        void 0 !== s)
                      )
                        return s;
                    }
                  },
                },
              ]),
              t
            );
          })(),
          un = (function () {
            function t() {
              var e = this;
              (r(this, t),
                (this.id = "__interact_scope_".concat(
                  Math.floor(100 * Math.random()),
                )),
                (this.isInitialized = !1),
                (this.listenerMaps = []),
                (this.browser = R),
                (this.defaults = Pe(Le)),
                (this.Eventable = We),
                (this.actions = {
                  map: {},
                  phases: { start: !0, move: !0, end: !0 },
                  methodDict: {},
                  phaselessTypes: {},
                }),
                (this.interactStatic = (function (t) {
                  var e = function e(n, i) {
                    var r = t.interactables.getExisting(n, i);
                    return (
                      r ||
                        ((r = t.interactables.new(n, i)).events.global =
                          e.globalEvents),
                      r
                    );
                  };
                  return (
                    (e.getPointerAverage = bt),
                    (e.getTouchBBox = wt),
                    (e.getTouchDistance = _t),
                    (e.getTouchAngle = yt),
                    (e.getElementRect = X),
                    (e.getElementClientRect = W),
                    (e.matchesSelector = $),
                    (e.closest = F),
                    (e.globalEvents = {}),
                    (e.version = "1.10.28"),
                    (e.scope = t),
                    (e.use = function (t, e) {
                      return (this.scope.usePlugin(t, e), this);
                    }),
                    (e.isSet = function (t, e) {
                      return !!this.scope.interactables.get(t, e && e.context);
                    }),
                    (e.on = ne(function (t, e, n) {
                      if (
                        (V(t) &&
                          -1 !== t.search(" ") &&
                          (t = t.trim().split(/ +/)),
                        D(t))
                      ) {
                        for (var i = 0, r = t; i < r.length; i++) {
                          var s = r[i];
                          this.on(s, e, n);
                        }
                        return this;
                      }
                      if (P(t)) {
                        for (var o in t) this.on(o, t[o], e);
                        return this;
                      }
                      return (
                        Ce(t, this.scope.actions)
                          ? this.globalEvents[t]
                            ? this.globalEvents[t].push(e)
                            : (this.globalEvents[t] = [e])
                          : this.scope.events.add(this.scope.document, t, e, {
                              options: n,
                            }),
                        this
                      );
                    }, "The interact.on() method is being deprecated")),
                    (e.off = ne(function (t, e, n) {
                      if (
                        (V(t) &&
                          -1 !== t.search(" ") &&
                          (t = t.trim().split(/ +/)),
                        D(t))
                      ) {
                        for (var i = 0, r = t; i < r.length; i++) {
                          var s = r[i];
                          this.off(s, e, n);
                        }
                        return this;
                      }
                      if (P(t)) {
                        for (var o in t) this.off(o, t[o], e);
                        return this;
                      }
                      var a;
                      return (
                        Ce(t, this.scope.actions)
                          ? t in this.globalEvents &&
                            -1 !== (a = this.globalEvents[t].indexOf(e)) &&
                            this.globalEvents[t].splice(a, 1)
                          : this.scope.events.remove(
                              this.scope.document,
                              t,
                              e,
                              n,
                            ),
                        this
                      );
                    }, "The interact.off() method is being deprecated")),
                    (e.debug = function () {
                      return this.scope;
                    }),
                    (e.supportsTouch = function () {
                      return R.supportsTouch;
                    }),
                    (e.supportsPointerEvent = function () {
                      return R.supportsPointerEvent;
                    }),
                    (e.stop = function () {
                      for (
                        var t = 0, e = this.scope.interactions.list;
                        t < e.length;
                        t++
                      )
                        e[t].stop();
                      return this;
                    }),
                    (e.pointerMoveTolerance = function (t) {
                      return k(t)
                        ? ((this.scope.interactions.pointerMoveTolerance = t),
                          this)
                        : this.scope.interactions.pointerMoveTolerance;
                    }),
                    (e.addDocument = function (t, e) {
                      this.scope.addDocument(t, e);
                    }),
                    (e.removeDocument = function (t) {
                      this.scope.removeDocument(t);
                    }),
                    e
                  );
                })(this)),
                (this.InteractEvent = De),
                (this.Interactable = void 0),
                (this.interactables = new hn(this)),
                (this._win = void 0),
                (this.document = void 0),
                (this.window = void 0),
                (this.documents = []),
                (this._plugins = { list: [], map: {} }),
                (this.onWindowUnload = function (t) {
                  return e.removeDocument(t.target);
                }));
              var n = this;
              this.Interactable = (function (t) {
                l(i, t);
                var e = u(i);
                function i() {
                  return (r(this, i), e.apply(this, arguments));
                }
                return (
                  o(i, [
                    {
                      key: "_defaults",
                      get: function () {
                        return n.defaults;
                      },
                    },
                    {
                      key: "set",
                      value: function (t) {
                        return (
                          d(c(i.prototype), "set", this).call(this, t),
                          n.fire("interactable:set", {
                            options: t,
                            interactable: this,
                          }),
                          this
                        );
                      },
                    },
                    {
                      key: "unset",
                      value: function () {
                        d(c(i.prototype), "unset", this).call(this);
                        var t = n.interactables.list.indexOf(this);
                        t < 0 ||
                          (n.interactables.list.splice(t, 1),
                          n.fire("interactable:unset", { interactable: this }));
                      },
                    },
                  ]),
                  i
                );
              })(pn);
            }
            return (
              o(t, [
                {
                  key: "addListeners",
                  value: function (t, e) {
                    this.listenerMaps.push({ id: e, map: t });
                  },
                },
                {
                  key: "fire",
                  value: function (t, e) {
                    for (var n = 0, i = this.listenerMaps; n < i.length; n++) {
                      var r = i[n].map[t];
                      if (r && !1 === r(e, this, t)) return !1;
                    }
                  },
                },
                {
                  key: "init",
                  value: function (t) {
                    return this.isInitialized
                      ? this
                      : (function (t, e) {
                          return (
                            (t.isInitialized = !0),
                            x(e) && b(e),
                            B.init(e),
                            R.init(e),
                            Jt(e),
                            (t.window = e),
                            (t.document = e.document),
                            t.usePlugin(ln),
                            t.usePlugin(Ze),
                            t
                          );
                        })(this, t);
                  },
                },
                {
                  key: "pluginIsInstalled",
                  value: function (t) {
                    var e = t.id;
                    return e
                      ? !!this._plugins.map[e]
                      : -1 !== this._plugins.list.indexOf(t);
                  },
                },
                {
                  key: "usePlugin",
                  value: function (t, e) {
                    if (!this.isInitialized) return this;
                    if (this.pluginIsInstalled(t)) return this;
                    if (
                      (t.id && (this._plugins.map[t.id] = t),
                      this._plugins.list.push(t),
                      t.install && t.install(this, e),
                      t.listeners && t.before)
                    ) {
                      for (
                        var n = 0,
                          i = this.listenerMaps.length,
                          r = t.before.reduce(function (t, e) {
                            return ((t[e] = !0), (t[dn(e)] = !0), t);
                          }, {});
                        n < i;
                        n++
                      ) {
                        var s = this.listenerMaps[n].id;
                        if (s && (r[s] || r[dn(s)])) break;
                      }
                      this.listenerMaps.splice(n, 0, {
                        id: t.id,
                        map: t.listeners,
                      });
                    } else
                      t.listeners &&
                        this.listenerMaps.push({ id: t.id, map: t.listeners });
                    return this;
                  },
                },
                {
                  key: "addDocument",
                  value: function (t, e) {
                    if (-1 !== this.getDocIndex(t)) return !1;
                    var n = w(t);
                    ((e = e ? Z({}, e) : {}),
                      this.documents.push({ doc: t, options: e }),
                      this.events.documents.push(t),
                      t !== this.document &&
                        this.events.add(n, "unload", this.onWindowUnload),
                      this.fire("scope:add-document", {
                        doc: t,
                        window: n,
                        scope: this,
                        options: e,
                      }));
                  },
                },
                {
                  key: "removeDocument",
                  value: function (t) {
                    var e = this.getDocIndex(t),
                      n = w(t),
                      i = this.documents[e].options;
                    (this.events.remove(n, "unload", this.onWindowUnload),
                      this.documents.splice(e, 1),
                      this.events.documents.splice(e, 1),
                      this.fire("scope:remove-document", {
                        doc: t,
                        window: n,
                        scope: this,
                        options: i,
                      }));
                  },
                },
                {
                  key: "getDocIndex",
                  value: function (t) {
                    for (var e = 0; e < this.documents.length; e++)
                      if (this.documents[e].doc === t) return e;
                    return -1;
                  },
                },
                {
                  key: "getDocOptions",
                  value: function (t) {
                    var e = this.getDocIndex(t);
                    return -1 === e ? null : this.documents[e].options;
                  },
                },
                {
                  key: "now",
                  value: function () {
                    return (this.window.Date || Date).now();
                  },
                },
              ]),
              t
            );
          })();
        function dn(t) {
          return t && t.replace(/\/.*$/, "");
        }
        var vn = new un(),
          mn = vn.interactStatic,
          fn = "undefined" != typeof globalThis ? globalThis : window;
        vn.init(fn);
        var gn = Object.freeze({
            __proto__: null,
            edgeTarget: function () {},
            elements: function () {},
            grid: function (t) {
              var e = [
                  ["x", "y"],
                  ["left", "top"],
                  ["right", "bottom"],
                  ["width", "height"],
                ].filter(function (e) {
                  var n = e[0],
                    i = e[1];
                  return n in t || i in t;
                }),
                n = function (n, i) {
                  for (
                    var r = t.range,
                      s = t.limits,
                      o =
                        void 0 === s
                          ? {
                              left: -1 / 0,
                              right: 1 / 0,
                              top: -1 / 0,
                              bottom: 1 / 0,
                            }
                          : s,
                      a = t.offset,
                      l = void 0 === a ? { x: 0, y: 0 } : a,
                      c = { range: r, grid: t, x: null, y: null },
                      p = 0;
                    p < e.length;
                    p++
                  ) {
                    var h = e[p],
                      u = h[0],
                      d = h[1],
                      v = Math.round((n - l.x) / t[u]),
                      m = Math.round((i - l.y) / t[d]);
                    ((c[u] = Math.max(
                      o.left,
                      Math.min(o.right, v * t[u] + l.x),
                    )),
                      (c[d] = Math.max(
                        o.top,
                        Math.min(o.bottom, m * t[d] + l.y),
                      )));
                  }
                  return c;
                };
              return ((n.grid = t), (n.coordFields = e), n);
            },
          }),
          bn = {
            id: "snappers",
            install: function (t) {
              var e = t.interactStatic;
              ((e.snappers = Z(e.snappers || {}, gn)),
                (e.createSnapGrid = e.snappers.grid));
            },
          },
          wn = {
            start: function (t) {
              var e = t.state,
                i = t.rect,
                r = t.edges,
                s = t.pageCoords,
                o = e.options,
                a = o.ratio,
                l = o.enabled,
                c = e.options,
                p = c.equalDelta,
                h = c.modifiers;
              ("preserve" === a && (a = i.width / i.height),
                (e.startCoords = Z({}, s)),
                (e.startRect = Z({}, i)),
                (e.ratio = a),
                (e.equalDelta = p));
              var u = (e.linkedEdges = {
                top: r.top || (r.left && !r.bottom),
                left: r.left || (r.top && !r.right),
                bottom: r.bottom || (r.right && !r.top),
                right: r.right || (r.bottom && !r.left),
              });
              if (((e.xIsPrimaryAxis = !(!r.left && !r.right)), e.equalDelta)) {
                var d = (u.left ? 1 : -1) * (u.top ? 1 : -1);
                e.edgeSign = { x: d, y: d };
              } else e.edgeSign = { x: u.left ? -1 : 1, y: u.top ? -1 : 1 };
              if ((!1 !== l && Z(r, u), null != h && h.length)) {
                var v = new Ee(t.interaction);
                (v.copyFrom(t.interaction.modification),
                  v.prepareStates(h),
                  (e.subModification = v),
                  v.startAll(n({}, t)));
              }
            },
            set: function (t) {
              var e = t.state,
                i = t.rect,
                r = t.coords,
                s = e.linkedEdges,
                o = Z({}, r),
                a = e.equalDelta ? _n : yn;
              if (
                (Z(t.edges, s),
                a(e, e.xIsPrimaryAxis, r, i),
                !e.subModification)
              )
                return null;
              var l = Z({}, i);
              rt(s, l, { x: r.x - o.x, y: r.y - o.y });
              var c = e.subModification.setAll(
                  n(
                    n({}, t),
                    {},
                    {
                      rect: l,
                      edges: s,
                      pageCoords: r,
                      prevCoords: r,
                      prevRect: l,
                    },
                  ),
                ),
                p = c.delta;
              return (
                c.changed &&
                  (a(e, Math.abs(p.x) > Math.abs(p.y), c.coords, c.rect),
                  Z(r, c.coords)),
                c.eventProps
              );
            },
            defaults: {
              ratio: "preserve",
              equalDelta: !1,
              modifiers: [],
              enabled: !1,
            },
          };
        function _n(t, e, n) {
          var i = t.startCoords,
            r = t.edgeSign;
          e ? (n.y = i.y + (n.x - i.x) * r.y) : (n.x = i.x + (n.y - i.y) * r.x);
        }
        function yn(t, e, n, i) {
          var r = t.startRect,
            s = t.startCoords,
            o = t.ratio,
            a = t.edgeSign;
          if (e) {
            var l = i.width / o;
            n.y = s.y + (l - r.height) * a.y;
          } else {
            var c = i.height * o;
            n.x = s.x + (c - r.width) * a.x;
          }
        }
        var xn = Se(wn, "aspectRatio"),
          Cn = function () {};
        Cn._defaults = {};
        var Pn = Cn;
        function En(t, e, n) {
          return E(t)
            ? et(t, e.interactable, e.element, [n.x, n.y, e])
            : et(t, e.interactable, e.element);
        }
        var kn = {
            start: function (t) {
              var e = t.rect,
                n = t.startOffset,
                i = t.state,
                r = t.interaction,
                s = t.pageCoords,
                o = i.options,
                a = o.elementRect,
                l = Z({ left: 0, top: 0, right: 0, bottom: 0 }, o.offset || {});
              if (e && a) {
                var c = En(o.restriction, r, s);
                if (c) {
                  var p = c.right - c.left - e.width,
                    h = c.bottom - c.top - e.height;
                  (p < 0 && ((l.left += p), (l.right += p)),
                    h < 0 && ((l.top += h), (l.bottom += h)));
                }
                ((l.left += n.left - e.width * a.left),
                  (l.top += n.top - e.height * a.top),
                  (l.right += n.right - e.width * (1 - a.right)),
                  (l.bottom += n.bottom - e.height * (1 - a.bottom)));
              }
              i.offset = l;
            },
            set: function (t) {
              var e = t.coords,
                n = t.interaction,
                i = t.state,
                r = i.options,
                s = i.offset,
                o = En(r.restriction, n, e);
              if (o) {
                var a = (function (t) {
                  return (
                    !t ||
                      ("left" in t && "top" in t) ||
                      (((t = Z({}, t)).left = t.x || 0),
                      (t.top = t.y || 0),
                      (t.right = t.right || t.left + t.width),
                      (t.bottom = t.bottom || t.top + t.height)),
                    t
                  );
                })(o);
                ((e.x = Math.max(
                  Math.min(a.right - s.right, e.x),
                  a.left + s.left,
                )),
                  (e.y = Math.max(
                    Math.min(a.bottom - s.bottom, e.y),
                    a.top + s.top,
                  )));
              }
            },
            defaults: {
              restriction: null,
              elementRect: null,
              offset: null,
              endOnly: !1,
              enabled: !1,
            },
          },
          Sn = Se(kn, "restrict"),
          Vn = { top: 1 / 0, left: 1 / 0, bottom: -1 / 0, right: -1 / 0 },
          Mn = { top: -1 / 0, left: -1 / 0, bottom: 1 / 0, right: 1 / 0 };
        function Ln(t, e) {
          for (
            var n = 0, i = ["top", "left", "bottom", "right"];
            n < i.length;
            n++
          ) {
            var r = i[n];
            r in t || (t[r] = e[r]);
          }
          return t;
        }
        var Dn = {
            noInner: Vn,
            noOuter: Mn,
            start: function (t) {
              var e,
                n = t.interaction,
                i = t.startOffset,
                r = t.state,
                s = r.options;
              (s && (e = nt(En(s.offset, n, n.coords.start.page))),
                (e = e || { x: 0, y: 0 }),
                (r.offset = {
                  top: e.y + i.top,
                  left: e.x + i.left,
                  bottom: e.y - i.bottom,
                  right: e.x - i.right,
                }));
            },
            set: function (t) {
              var e = t.coords,
                n = t.edges,
                i = t.interaction,
                r = t.state,
                s = r.offset,
                o = r.options;
              if (n) {
                var a = Z({}, e),
                  l = En(o.inner, i, a) || {},
                  c = En(o.outer, i, a) || {};
                (Ln(l, Vn),
                  Ln(c, Mn),
                  n.top
                    ? (e.y = Math.min(
                        Math.max(c.top + s.top, a.y),
                        l.top + s.top,
                      ))
                    : n.bottom &&
                      (e.y = Math.max(
                        Math.min(c.bottom + s.bottom, a.y),
                        l.bottom + s.bottom,
                      )),
                  n.left
                    ? (e.x = Math.min(
                        Math.max(c.left + s.left, a.x),
                        l.left + s.left,
                      ))
                    : n.right &&
                      (e.x = Math.max(
                        Math.min(c.right + s.right, a.x),
                        l.right + s.right,
                      )));
              }
            },
            defaults: {
              inner: null,
              outer: null,
              offset: null,
              endOnly: !1,
              enabled: !1,
            },
          },
          On = Se(Dn, "restrictEdges"),
          Tn = Z(
            {
              get elementRect() {
                return { top: 0, left: 0, bottom: 1, right: 1 };
              },
              set elementRect(t) {},
            },
            kn.defaults,
          ),
          An = Se(
            { start: kn.start, set: kn.set, defaults: Tn },
            "restrictRect",
          ),
          jn = { width: -1 / 0, height: -1 / 0 },
          In = { width: 1 / 0, height: 1 / 0 },
          zn = Se(
            {
              start: function (t) {
                return Dn.start(t);
              },
              set: function (t) {
                var e = t.interaction,
                  n = t.state,
                  i = t.rect,
                  r = t.edges,
                  s = n.options;
                if (r) {
                  var o = it(En(s.min, e, t.coords)) || jn,
                    a = it(En(s.max, e, t.coords)) || In;
                  ((n.options = {
                    endOnly: s.endOnly,
                    inner: Z({}, Dn.noInner),
                    outer: Z({}, Dn.noOuter),
                  }),
                    r.top
                      ? ((n.options.inner.top = i.bottom - o.height),
                        (n.options.outer.top = i.bottom - a.height))
                      : r.bottom &&
                        ((n.options.inner.bottom = i.top + o.height),
                        (n.options.outer.bottom = i.top + a.height)),
                    r.left
                      ? ((n.options.inner.left = i.right - o.width),
                        (n.options.outer.left = i.right - a.width))
                      : r.right &&
                        ((n.options.inner.right = i.left + o.width),
                        (n.options.outer.right = i.left + a.width)),
                    Dn.set(t),
                    (n.options = s));
                }
              },
              defaults: { min: null, max: null, endOnly: !1, enabled: !1 },
            },
            "restrictSize",
          ),
          Bn = {
            start: function (t) {
              var e,
                n = t.interaction,
                i = t.interactable,
                r = t.element,
                s = t.rect,
                o = t.state,
                a = t.startOffset,
                l = o.options,
                c = l.offsetWithOrigin
                  ? (function (t) {
                      var e = t.interaction.element;
                      return (
                        nt(et(t.state.options.origin, null, null, [e])) ||
                        st(t.interactable, e, t.interaction.prepared.name)
                      );
                    })(t)
                  : { x: 0, y: 0 };
              if ("startCoords" === l.offset)
                e = { x: n.coords.start.page.x, y: n.coords.start.page.y };
              else {
                var p = et(l.offset, i, r, [n]);
                (((e = nt(p) || { x: 0, y: 0 }).x += c.x), (e.y += c.y));
              }
              var h = l.relativePoints;
              o.offsets =
                s && h && h.length
                  ? h.map(function (t, n) {
                      return {
                        index: n,
                        relativePoint: t,
                        x: a.left - s.width * t.x + e.x,
                        y: a.top - s.height * t.y + e.y,
                      };
                    })
                  : [{ index: 0, relativePoint: null, x: e.x, y: e.y }];
            },
            set: function (t) {
              var e = t.interaction,
                n = t.coords,
                i = t.state,
                r = i.options,
                s = i.offsets,
                o = st(e.interactable, e.element, e.prepared.name),
                a = Z({}, n),
                l = [];
              r.offsetWithOrigin || ((a.x -= o.x), (a.y -= o.y));
              for (var c = 0, p = s; c < p.length; c++)
                for (
                  var h = p[c],
                    u = a.x - h.x,
                    d = a.y - h.y,
                    v = 0,
                    m = r.targets.length;
                  v < m;
                  v++
                ) {
                  var f,
                    g = r.targets[v];
                  (f = E(g) ? g(u, d, e._proxy, h, v) : g) &&
                    l.push({
                      x: (k(f.x) ? f.x : u) + h.x,
                      y: (k(f.y) ? f.y : d) + h.y,
                      range: k(f.range) ? f.range : r.range,
                      source: g,
                      index: v,
                      offset: h,
                    });
                }
              for (
                var b = {
                    target: null,
                    inRange: !1,
                    distance: 0,
                    range: 0,
                    delta: { x: 0, y: 0 },
                  },
                  w = 0;
                w < l.length;
                w++
              ) {
                var _ = l[w],
                  y = _.range,
                  x = _.x - a.x,
                  C = _.y - a.y,
                  P = lt(x, C),
                  S = P <= y;
                (y === 1 / 0 && b.inRange && b.range !== 1 / 0 && (S = !1),
                  (b.target &&
                    !(S
                      ? b.inRange && y !== 1 / 0
                        ? P / y < b.distance / b.range
                        : (y === 1 / 0 && b.range !== 1 / 0) || P < b.distance
                      : !b.inRange && P < b.distance)) ||
                    ((b.target = _),
                    (b.distance = P),
                    (b.range = y),
                    (b.inRange = S),
                    (b.delta.x = x),
                    (b.delta.y = C)));
              }
              return (
                b.inRange && ((n.x = b.target.x), (n.y = b.target.y)),
                (i.closest = b),
                b
              );
            },
            defaults: {
              range: 1 / 0,
              targets: null,
              offset: null,
              offsetWithOrigin: !0,
              origin: null,
              relativePoints: null,
              endOnly: !1,
              enabled: !1,
            },
          },
          Un = Se(Bn, "snap"),
          Rn = {
            start: function (t) {
              var e = t.state,
                n = t.edges,
                i = e.options;
              if (!n) return null;
              ((t.state = {
                options: {
                  targets: null,
                  relativePoints: [{ x: n.left ? 0 : 1, y: n.top ? 0 : 1 }],
                  offset: i.offset || "self",
                  origin: { x: 0, y: 0 },
                  range: i.range,
                },
              }),
                (e.targetFields = e.targetFields || [
                  ["width", "height"],
                  ["x", "y"],
                ]),
                Bn.start(t),
                (e.offsets = t.state.offsets),
                (t.state = e));
            },
            set: function (t) {
              var e = t.interaction,
                n = t.state,
                i = t.coords,
                r = n.options,
                s = n.offsets,
                o = { x: i.x - s[0].x, y: i.y - s[0].y };
              ((n.options = Z({}, r)), (n.options.targets = []));
              for (var a = 0, l = r.targets || []; a < l.length; a++) {
                var c = l[a],
                  p = void 0;
                if ((p = E(c) ? c(o.x, o.y, e) : c)) {
                  for (var h = 0, u = n.targetFields; h < u.length; h++) {
                    var d = u[h],
                      v = d[0],
                      m = d[1];
                    if (v in p || m in p) {
                      ((p.x = p[v]), (p.y = p[m]));
                      break;
                    }
                  }
                  n.options.targets.push(p);
                }
              }
              var f = Bn.set(t);
              return ((n.options = r), f);
            },
            defaults: {
              range: 1 / 0,
              targets: null,
              offset: null,
              endOnly: !1,
              enabled: !1,
            },
          },
          Nn = Se(Rn, "snapSize"),
          Fn = {
            aspectRatio: xn,
            restrictEdges: On,
            restrict: Sn,
            restrictRect: An,
            restrictSize: zn,
            snapEdges: Se(
              {
                start: function (t) {
                  var e = t.edges;
                  return e
                    ? ((t.state.targetFields = t.state.targetFields || [
                        [e.left ? "left" : "right", e.top ? "top" : "bottom"],
                      ]),
                      Rn.start(t))
                    : null;
                },
                set: Rn.set,
                defaults: Z(Pe(Rn.defaults), {
                  targets: void 0,
                  range: void 0,
                  offset: { x: 0, y: 0 },
                }),
              },
              "snapEdges",
            ),
            snap: Un,
            snapSize: Nn,
            spring: Pn,
            avoid: Pn,
            transform: Pn,
            rubberband: Pn,
          },
          Kn = {
            id: "modifiers",
            install: function (t) {
              var e = t.interactStatic;
              for (var n in (t.usePlugin(Me),
              t.usePlugin(bn),
              (e.modifiers = Fn),
              Fn)) {
                var i = Fn[n],
                  r = i._defaults;
                ((r._methods = i._methods), (t.defaults.perAction[n] = r));
              }
            },
          },
          $n = (function (t) {
            l(n, t);
            var e = u(n);
            function n(t, i, s, o, a, l) {
              var c;
              if (
                (r(this, n),
                pt(h((c = e.call(this, a))), s),
                s !== i && pt(h(c), i),
                (c.timeStamp = l),
                (c.originalEvent = s),
                (c.type = t),
                (c.pointerId = ft(i)),
                (c.pointerType = xt(i)),
                (c.target = o),
                (c.currentTarget = null),
                "tap" === t)
              ) {
                var p = a.getPointerIndex(i);
                c.dt = c.timeStamp - a.pointers[p].downTime;
                var u = c.timeStamp - a.tapTime;
                c.double =
                  !!a.prevTap &&
                  "doubletap" !== a.prevTap.type &&
                  a.prevTap.target === c.target &&
                  u < 500;
              } else
                "doubletap" === t &&
                  ((c.dt = i.timeStamp - a.tapTime), (c.double = !0));
              return c;
            }
            return (
              o(n, [
                {
                  key: "_subtractOrigin",
                  value: function (t) {
                    var e = t.x,
                      n = t.y;
                    return (
                      (this.pageX -= e),
                      (this.pageY -= n),
                      (this.clientX -= e),
                      (this.clientY -= n),
                      this
                    );
                  },
                },
                {
                  key: "_addOrigin",
                  value: function (t) {
                    var e = t.x,
                      n = t.y;
                    return (
                      (this.pageX += e),
                      (this.pageY += n),
                      (this.clientX += e),
                      (this.clientY += n),
                      this
                    );
                  },
                },
                {
                  key: "preventDefault",
                  value: function () {
                    this.originalEvent.preventDefault();
                  },
                },
              ]),
              n
            );
          })(Pt),
          qn = {
            id: "pointer-events/base",
            before: ["inertia", "modifiers", "auto-start", "actions"],
            install: function (t) {
              ((t.pointerEvents = qn),
                (t.defaults.actions.pointerEvents = qn.defaults),
                Z(t.actions.phaselessTypes, qn.types));
            },
            listeners: {
              "interactions:new": function (t) {
                var e = t.interaction;
                ((e.prevTap = null), (e.tapTime = 0));
              },
              "interactions:update-pointer": function (t) {
                var e = t.down,
                  n = t.pointerInfo;
                (!e && n.hold) || (n.hold = { duration: 1 / 0, timeout: null });
              },
              "interactions:move": function (t, e) {
                var n = t.interaction,
                  i = t.pointer,
                  r = t.event,
                  s = t.eventTarget;
                t.duplicate ||
                  (n.pointerIsDown && !n.pointerWasMoved) ||
                  (n.pointerIsDown && Yn(t),
                  Hn(
                    {
                      interaction: n,
                      pointer: i,
                      event: r,
                      eventTarget: s,
                      type: "move",
                    },
                    e,
                  ));
              },
              "interactions:down": function (t, e) {
                ((function (t, e) {
                  for (
                    var n = t.interaction,
                      i = t.pointer,
                      r = t.event,
                      s = t.eventTarget,
                      o = t.pointerIndex,
                      a = n.pointers[o].hold,
                      l = J(s),
                      c = {
                        interaction: n,
                        pointer: i,
                        event: r,
                        eventTarget: s,
                        type: "hold",
                        targets: [],
                        path: l,
                        node: null,
                      },
                      p = 0;
                    p < l.length;
                    p++
                  )
                    ((c.node = l[p]),
                      e.fire("pointerEvents:collect-targets", c));
                  if (c.targets.length) {
                    for (
                      var h = 1 / 0, u = 0, d = c.targets;
                      u < d.length;
                      u++
                    ) {
                      var v = d[u].eventable.options.holdDuration;
                      v < h && (h = v);
                    }
                    ((a.duration = h),
                      (a.timeout = setTimeout(function () {
                        Hn(
                          {
                            interaction: n,
                            eventTarget: s,
                            pointer: i,
                            event: r,
                            type: "hold",
                          },
                          e,
                        );
                      }, h)));
                  }
                })(t, e),
                  Hn(t, e));
              },
              "interactions:up": function (t, e) {
                (Yn(t),
                  Hn(t, e),
                  (function (t, e) {
                    var n = t.interaction,
                      i = t.pointer,
                      r = t.event,
                      s = t.eventTarget;
                    n.pointerWasMoved ||
                      Hn(
                        {
                          interaction: n,
                          eventTarget: s,
                          pointer: i,
                          event: r,
                          type: "tap",
                        },
                        e,
                      );
                  })(t, e));
              },
              "interactions:cancel": function (t, e) {
                (Yn(t), Hn(t, e));
              },
            },
            PointerEvent: $n,
            fire: Hn,
            collectEventTargets: Gn,
            defaults: {
              holdDuration: 600,
              ignoreFrom: null,
              allowFrom: null,
              origin: { x: 0, y: 0 },
            },
            types: {
              down: !0,
              move: !0,
              up: !0,
              cancel: !0,
              tap: !0,
              doubletap: !0,
              hold: !0,
            },
          };
        function Hn(t, e) {
          var n = t.interaction,
            i = t.pointer,
            r = t.event,
            s = t.eventTarget,
            o = t.type,
            a = t.targets,
            l = void 0 === a ? Gn(t, e) : a,
            c = new $n(o, i, r, s, n, e.now());
          e.fire("pointerEvents:new", { pointerEvent: c });
          for (
            var p = {
                interaction: n,
                pointer: i,
                event: r,
                eventTarget: s,
                targets: l,
                type: o,
                pointerEvent: c,
              },
              h = 0;
            h < l.length;
            h++
          ) {
            var u = l[h];
            for (var d in u.props || {}) c[d] = u.props[d];
            var v = st(u.eventable, u.node);
            if (
              (c._subtractOrigin(v),
              (c.eventable = u.eventable),
              (c.currentTarget = u.node),
              u.eventable.fire(c),
              c._addOrigin(v),
              c.immediatePropagationStopped ||
                (c.propagationStopped &&
                  h + 1 < l.length &&
                  l[h + 1].node !== c.currentTarget))
            )
              break;
          }
          if ((e.fire("pointerEvents:fired", p), "tap" === o)) {
            var m = c.double
              ? Hn(
                  {
                    interaction: n,
                    pointer: i,
                    event: r,
                    eventTarget: s,
                    type: "doubletap",
                  },
                  e,
                )
              : c;
            ((n.prevTap = m), (n.tapTime = m.timeStamp));
          }
          return c;
        }
        function Gn(t, e) {
          var n = t.interaction,
            i = t.pointer,
            r = t.event,
            s = t.eventTarget,
            o = t.type,
            a = n.getPointerIndex(i),
            l = n.pointers[a];
          if ("tap" === o && (n.pointerWasMoved || !l || l.downTarget !== s))
            return [];
          for (
            var c = J(s),
              p = {
                interaction: n,
                pointer: i,
                event: r,
                eventTarget: s,
                type: o,
                path: c,
                targets: [],
                node: null,
              },
              h = 0;
            h < c.length;
            h++
          )
            ((p.node = c[h]), e.fire("pointerEvents:collect-targets", p));
          return (
            "hold" === o &&
              (p.targets = p.targets.filter(function (t) {
                var e, i;
                return (
                  t.eventable.options.holdDuration ===
                  (null == (e = n.pointers[a]) || null == (i = e.hold)
                    ? void 0
                    : i.duration)
                );
              })),
            p.targets
          );
        }
        function Yn(t) {
          var e = t.interaction,
            n = t.pointerIndex,
            i = e.pointers[n].hold;
          i && i.timeout && (clearTimeout(i.timeout), (i.timeout = null));
        }
        var Wn = Object.freeze({ __proto__: null, default: qn });
        function Xn(t) {
          var e = t.interaction;
          e.holdIntervalHandle &&
            (clearInterval(e.holdIntervalHandle),
            (e.holdIntervalHandle = null));
        }
        var Jn = {
            id: "pointer-events/holdRepeat",
            install: function (t) {
              t.usePlugin(qn);
              var e = t.pointerEvents;
              ((e.defaults.holdRepeatInterval = 0),
                (e.types.holdrepeat = t.actions.phaselessTypes.holdrepeat =
                  !0));
            },
            listeners: ["move", "up", "cancel", "endall"].reduce(
              function (t, e) {
                return ((t["pointerEvents:".concat(e)] = Xn), t);
              },
              {
                "pointerEvents:new": function (t) {
                  var e = t.pointerEvent;
                  "hold" === e.type && (e.count = (e.count || 0) + 1);
                },
                "pointerEvents:fired": function (t, e) {
                  var n = t.interaction,
                    i = t.pointerEvent,
                    r = t.eventTarget,
                    s = t.targets;
                  if ("hold" === i.type && s.length) {
                    var o = s[0].eventable.options.holdRepeatInterval;
                    o <= 0 ||
                      (n.holdIntervalHandle = setTimeout(function () {
                        e.pointerEvents.fire(
                          {
                            interaction: n,
                            eventTarget: r,
                            type: "hold",
                            pointer: i,
                            event: i,
                          },
                          e,
                        );
                      }, o));
                  }
                },
              },
            ),
          },
          Qn = {
            id: "pointer-events/interactableTargets",
            install: function (t) {
              var e = t.Interactable;
              e.prototype.pointerEvents = function (t) {
                return (Z(this.events.options, t), this);
              };
              var n = e.prototype._backCompatOption;
              e.prototype._backCompatOption = function (t, e) {
                var i = n.call(this, t, e);
                return (i === this && (this.events.options[t] = e), i);
              };
            },
            listeners: {
              "pointerEvents:collect-targets": function (t, e) {
                var n = t.targets,
                  i = t.node,
                  r = t.type,
                  s = t.eventTarget;
                e.interactables.forEachMatch(i, function (t) {
                  var e = t.events,
                    o = e.options;
                  e.types[r] &&
                    e.types[r].length &&
                    t.testIgnoreAllow(o, i, s) &&
                    n.push({
                      node: i,
                      eventable: e,
                      props: { interactable: t },
                    });
                });
              },
              "interactable:new": function (t) {
                var e = t.interactable;
                e.events.getRect = function (t) {
                  return e.getRect(t);
                };
              },
              "interactable:set": function (t, e) {
                var n = t.interactable,
                  i = t.options;
                (Z(n.events.options, e.pointerEvents.defaults),
                  Z(n.events.options, i.pointerEvents || {}));
              },
            },
          };
        if (
          (mn.use(xe),
          mn.use(Ne),
          mn.use({
            id: "pointer-events",
            install: function (t) {
              (t.usePlugin(Wn), t.usePlugin(Jn), t.usePlugin(Qn));
            },
          }),
          mn.use(Ge),
          mn.use(Kn),
          mn.use(we),
          mn.use(Gt),
          mn.use(ee),
          mn.use({
            id: "reflow",
            install: function (t) {
              var e = t.Interactable;
              ((t.actions.phases.reflow = !0),
                (e.prototype.reflow = function (e) {
                  return (function (t, e, n) {
                    for (
                      var i = t.getAllElements(),
                        r = n.window.Promise,
                        s = r ? [] : null,
                        o = function () {
                          var o = i[a],
                            l = t.getRect(o);
                          if (!l) return 1;
                          var c,
                            p = Vt(n.interactions.list, function (n) {
                              return (
                                n.interacting() &&
                                n.interactable === t &&
                                n.element === o &&
                                n.prepared.name === e.name
                              );
                            });
                          if (p)
                            (p.move(),
                              s &&
                                (c =
                                  p._reflowPromise ||
                                  new r(function (t) {
                                    p._reflowResolve = t;
                                  })));
                          else {
                            var h = it(l);
                            c = (function (t, e, n, i, r) {
                              var s = t.interactions.new({
                                  pointerType: "reflow",
                                }),
                                o = {
                                  interaction: s,
                                  event: r,
                                  pointer: r,
                                  eventTarget: n,
                                  phase: "reflow",
                                };
                              ((s.interactable = e),
                                (s.element = n),
                                (s.prevEvent = r),
                                s.updatePointer(r, r, n, !0),
                                ut(s.coords.delta),
                                ie(s.prepared, i),
                                s._doPhase(o));
                              var a = t.window.Promise,
                                l = a
                                  ? new a(function (t) {
                                      s._reflowResolve = t;
                                    })
                                  : void 0;
                              return (
                                (s._reflowPromise = l),
                                s.start(i, e, n),
                                s._interacting
                                  ? (s.move(o), s.end(r))
                                  : (s.stop(), s._reflowResolve()),
                                s.removePointer(r, r),
                                l
                              );
                            })(
                              n,
                              t,
                              o,
                              e,
                              (function (t) {
                                return {
                                  coords: t,
                                  get page() {
                                    return this.coords.page;
                                  },
                                  get client() {
                                    return this.coords.client;
                                  },
                                  get timeStamp() {
                                    return this.coords.timeStamp;
                                  },
                                  get pageX() {
                                    return this.coords.page.x;
                                  },
                                  get pageY() {
                                    return this.coords.page.y;
                                  },
                                  get clientX() {
                                    return this.coords.client.x;
                                  },
                                  get clientY() {
                                    return this.coords.client.y;
                                  },
                                  get pointerId() {
                                    return this.coords.pointerId;
                                  },
                                  get target() {
                                    return this.coords.target;
                                  },
                                  get type() {
                                    return this.coords.type;
                                  },
                                  get pointerType() {
                                    return this.coords.pointerType;
                                  },
                                  get buttons() {
                                    return this.coords.buttons;
                                  },
                                  preventDefault: function () {},
                                };
                              })({
                                page: { x: h.x, y: h.y },
                                client: { x: h.x, y: h.y },
                                timeStamp: n.now(),
                              }),
                            );
                          }
                          s && s.push(c);
                        },
                        a = 0;
                      a < i.length && !o();
                      a++
                    );
                    return (
                      s &&
                      r.all(s).then(function () {
                        return t;
                      })
                    );
                  })(this, e, t);
                }));
            },
            listeners: {
              "interactions:stop": function (t, e) {
                var n = t.interaction;
                "reflow" === n.pointerType &&
                  (n._reflowResolve && n._reflowResolve(),
                  (function (t, e) {
                    t.splice(t.indexOf(e), 1);
                  })(e.interactions.list, n));
              },
            },
          }),
          (mn.default = mn),
          "object" === (void 0 === e ? "undefined" : i(e)) && e)
        )
          try {
            e.exports = mn;
          } catch (t) {}
        return ((mn.default = mn), mn);
      }),
      "object" == typeof t && void 0 !== e
        ? (e.exports = i())
        : "function" == typeof define && define.amd
          ? define(i)
          : ((n =
              "undefined" != typeof globalThis
                ? globalThis
                : n || self).interact = i()));
  });
gm();
var wm = c(bm(), 1);
(Zt.system(
  class extends Yt {
    static title = "FPS Cap";
    frameCallbacks = [];
    isTaskScheduled = !1;
    lastFrameTime = 0;
    schedulerChannel = new MessageChannel();
    constructor(t) {
      (super(t, { enabled: !1, fpsCap: 60 }),
        t.addBinding(this.settings, "enabled", { label: "Enable" }),
        t.addBinding(this.settings, "fpsCap", {
          label: "FPS cap",
          min: 30,
          max: 1e3,
          step: 1,
        }));
    }
    coreLoop = (t = performance.now()) => {
      this.isTaskScheduled = !1;
      const e = 1e3 / this.settings.fpsCap;
      if (t - this.lastFrameTime < e)
        return void (
          this.isTaskScheduled ||
          ((this.isTaskScheduled = !0),
          this.schedulerChannel.port2.postMessage(0))
        );
      this.lastFrameTime = t;
      const n = this.frameCallbacks;
      this.frameCallbacks = [];
      for (let r = 0; r < n.length; r++)
        try {
          n[r](t);
        } catch (i) {
          $r.error("Frame callback execution failed:", i);
        }
      this.isTaskScheduled ||
        ((this.isTaskScheduled = !0),
        this.schedulerChannel.port2.postMessage(0));
    };
    start() {
      (re(window, "requestAnimationFrame", {
        replace: (t, e) =>
          this.settings.enabled
            ? (this.frameCallbacks.push(e),
              this.isTaskScheduled ||
                ((this.isTaskScheduled = !0),
                this.schedulerChannel.port2.postMessage(0)),
              0)
            : t(e),
      }),
        (this.schedulerChannel.port1.onmessage = () => {
          this.coreLoop();
        }),
        (this.isTaskScheduled = !0),
        this.schedulerChannel.port2.postMessage(0));
    }
  },
),
  Zt.system(
    class extends Yt {
      static title = "UI Settings";
      constructor(t) {
        super(t, { keyBind: "Insert", width: 300 });
        let e = !0;
        new ce(this.settings, "keyBind", () => {
          ((e = !e), (hm.element.style.display = e ? "" : "none"));
        }).attachToTab(t);
      }
      start() {
        const t = hm.element,
          e = t.querySelector(".tp-rotv_t");
        ((t.style.position = "fixed"),
          (t.style.left = "0"),
          (t.style.top = "0"),
          this.settings.width > 0 &&
            (t.style.width = `${this.settings.width}px`));
        const n = t.getBoundingClientRect(),
          i = (window.innerWidth - n.width) / 2,
          r = (window.innerHeight - n.height) / 2;
        ((t.dataset.x = String(i)),
          (t.dataset.y = String(r)),
          (t.style.transform = `translate3d(${i}px, ${r}px, 0)`));
        const s = this;
        (0, wm.default)(t)
          .draggable({
            allowFrom: e ?? void 0,
            listeners: {
              start() {
                e && (e.style.cursor = "grabbing");
              },
              move(e) {
                const n = (Number(t.dataset.x) || 0) + e.dx,
                  i = (Number(t.dataset.y) || 0) + e.dy;
                ((t.dataset.x = String(n)),
                  (t.dataset.y = String(i)),
                  (t.style.transform = `translate3d(${n}px, ${i}px, 0)`));
              },
              end() {
                e && (e.style.cursor = "grab");
              },
            },
          })
          .resizable({
            edges: { top: !1, bottom: !1, left: !0, right: !0 },
            listeners: {
              move(e) {
                const n = (Number(t.dataset.x) || 0) + e.deltaRect.left,
                  i = Number(t.dataset.y) || 0;
                ((s.settings.width = e.rect.width),
                  (t.style.width = `${e.rect.width}px`),
                  (t.dataset.x = String(n)),
                  (t.style.transform = `translate3d(${n}px, ${i}px, 0)`));
              },
            },
            modifiers: [
              wm.default.modifiers.restrictSize({
                min: { width: 250, height: 0 },
              }),
            ],
          });
      }
    },
  ),
  Zt.system(
    class extends Yt {
      static title = "Nicknames";
      constructor(t) {
        super(t, {});
      }
      start() {
        const t = new Set(),
          e = { nicknames: "" },
          n = this.tab.addBinding(e, "nicknames", {
            multiline: !0,
            readonly: !0,
            rows: 3,
          });
        (this.tab
          .addButton({ title: "Copy nicknames", label: "copy" })
          .on("click", async () => {
            await navigator.clipboard.writeText(e.nicknames);
          }),
          this.tab
            .addButton({ title: "Clear nicknames", label: "clear" })
            .on("click", () => {
              (t.clear(), (e.nicknames = ""), n.refresh());
            }));
        re(Xt.Bt.global.animal.prototype, "init", {
          after() {
            this !== Xt.Ay &&
              this.Ji &&
              (t.has(this.Ji) ||
                (t.add(this.Ji),
                (e.nicknames = [...t].join("\n")),
                n.refresh()));
          },
        });
      }
    },
  ));
var _m = class {
    systems;
    constructor(t) {
      this.systems = (function (t) {
        const e = [],
          n = new Map();
        for (const i of p) {
          let t = n.get(i.category);
          (t || ((t = []), n.set(i.category, t)), t.push(i));
        }
        for (const [i, r] of n) {
          const n = t
            .addFolder({ title: i })
            .addTab({ pages: r.map((t) => ({ title: t.ctor.title })) });
          r.forEach((t, i) => {
            e.push(new t.ctor(n.pages[i]));
          });
        }
        return e;
      })(t);
    }
    async start() {
      for (const t of this.systems) (t.refresh(), await t.start?.());
    }
    async stop() {
      for (const t of this.systems) await t.stop?.();
    }
    get(t) {
      return this.systems.find((e) => e instanceof t);
    }
  },
  ym = class {
    static sleep(t = 10) {
      return new Promise((e) => setTimeout(e, t));
    }
    static async waitFor(t, e = 50) {
      for (;;) {
        const n = t();
        if (null != n) return n;
        await this.sleep(e);
      }
    }
    static waitForElement(t, e = 100, n = 1e4) {
      return new Promise((i, r) => {
        const s = Date.now(),
          o = setInterval(() => {
            const e = document.querySelector(t);
            (e && (clearInterval(o), i(e)),
              Date.now() - s > n &&
                (clearInterval(o), r(new Error(`Element not found: ${t}`))));
          }, e);
      });
    }
    static timeout(t, e) {
      return Promise.race([
        t,
        new Promise((t, n) => setTimeout(() => n(new Error("Timeout")), e)),
      ]);
    }
    static nextFrame() {
      return new Promise((t) => requestAnimationFrame(t));
    }
  },
  xm = {};
!(async function () {
  try {
    for (
      $r.info("waiting for document head..."),
        await ym.waitFor(() => document.head),
        $r.info("document head ready"),
        $r.info("waiting for client...");
      !te();
    )
      ($r.debug("still waiting for client..."), await ym.sleep(10));
    ($r.info("client found"), Gt.init());
    const { UI: t } = await (function (t, e) {
        let n = Promise.resolve();
        if (e && e.length > 0) {
          let t;
          const r = document.querySelector("meta[property=csp-nonce]"),
            s = r?.nonce || r?.getAttribute("nonce");
          ((i = e
            .map((e) => {
              e = (function (t) {
                return "/" + t;
              })(e);
              const n =
                ((i = e),
                import.meta.resolve
                  ? new URL(import.meta.resolve(i))
                  : new URL(i, import.meta.url));
              var i;
              if (n.href in xm) return;
              xm[n.href] = !0;
              const r = n.pathname.endsWith(".css");
              if (void 0 === t) {
                t = { all: new Set(), styles: new Set() };
                const e = document.getElementsByTagName("link");
                for (let n = e.length - 1; n >= 0; n--) {
                  const i = e[n];
                  (t.all.add(i.href),
                    "stylesheet" === i.rel && t.styles.add(i.href));
                }
              }
              if ((r ? t.styles : t.all).has(n.href)) return;
              const o = document.createElement("link");
              return (
                (o.rel = r ? "stylesheet" : "modulepreload"),
                r || (o.as = "script"),
                (o.crossOrigin = ""),
                (o.href = n.href),
                s && o.setAttribute("nonce", s),
                document.head.appendChild(o),
                r
                  ? new Promise((t, e) => {
                      (o.addEventListener("load", t),
                        o.addEventListener("error", () =>
                          e(new Error(`Unable to preload CSS for ${n}`)),
                        ));
                    })
                  : void 0
              );
            })
            .filter((t) => void 0 !== t)),
            (n = Promise.all(
              i.map((t) =>
                Promise.resolve(t).then(
                  (t) => ({ status: "fulfilled", value: t }),
                  (t) => ({ status: "rejected", reason: t }),
                ),
              ),
            )));
        }
        var i;
        function r(t) {
          const e = new Event("vite:preloadError", { cancelable: !0 });
          if (((e.payload = t), window.dispatchEvent(e), !e.defaultPrevented))
            throw t;
        }
        return n.then((e) => {
          for (const t of e || []) "rejected" === t.status && r(t.reason);
          return t().catch(r);
        });
      })(
        async () => {
          const { UI: t } = await Promise.resolve().then(() => (gm(), fm));
          return { UI: t };
        },
        void 0,
      ),
      e = new _m(t);
    await e.start();
    for (const n of e.systems) n.refresh();
    $r.success("minhub loaded");
  } catch (t) {
    $r.error("failed to load minhub", t);
  }
})();
