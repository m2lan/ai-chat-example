import { provide as te, inject as se, ref as I, computed as z, watch as V, defineComponent as X, openBlock as g, createElementBlock as p, normalizeClass as P, createElementVNode as e, renderSlot as Z, toDisplayString as N, unref as M, Fragment as L, renderList as R, createCommentVNode as F, onMounted as U, withDirectives as J, vModelText as ne, nextTick as W, onUnmounted as ae, vShow as q, createVNode as K, Transition as G, withCtx as Q, normalizeStyle as oe, withModifiers as ie, createBlock as le } from "vue";
const ee = Symbol("agentx-chat-config");
function ce(t) {
  te(ee, t);
}
function re() {
  const t = se(ee);
  if (!t)
    throw new Error(
      "[@agentx/ai-chat-widget] 未找到配置。请确保在组件树上层使用了 provideConfig() 或 <AiChatWidget> 组件。"
    );
  return t;
}
function Y() {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
function ue(t = "agentx_sessions") {
  const c = I([]), f = I(null), s = z(() => f.value && c.value.find((n) => n.id === f.value) || null);
  if (t) {
    try {
      const n = localStorage.getItem(t);
      if (n) {
        const l = JSON.parse(n);
        c.value = l.sessions || [], f.value = l.activeSessionId || null;
      }
    } catch {
    }
    V(
      [c, f],
      () => {
        try {
          localStorage.setItem(t, JSON.stringify({
            sessions: c.value,
            activeSessionId: f.value
          }));
        } catch {
        }
      },
      { deep: !0 }
    );
  }
  function w(n) {
    const l = (/* @__PURE__ */ new Date()).toISOString(), r = {
      id: Y(),
      title: n || `对话 ${c.value.length + 1}`,
      messages: [],
      createdAt: l,
      updatedAt: l
    };
    return c.value.unshift(r), f.value = r.id, r;
  }
  function u(n) {
    var r;
    const l = c.value.findIndex((v) => v.id === n);
    l !== -1 && (c.value.splice(l, 1), f.value === n && (f.value = ((r = c.value[0]) == null ? void 0 : r.id) || null));
  }
  function m(n) {
    c.value.some((l) => l.id === n) && (f.value = n);
  }
  function d(n) {
    const l = s.value;
    if (!l) return null;
    const r = {
      ...n,
      id: Y(),
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    return l.messages.push(r), l.updatedAt = r.timestamp, n.role === "user" && l.messages.filter((v) => v.role === "user").length === 1 && (l.title = n.content.substring(0, 20) + (n.content.length > 20 ? "..." : "")), r;
  }
  function o(n) {
    const l = s.value;
    if (!l) return;
    const r = l.messages, v = r[r.length - 1];
    v && v.role === "assistant" && (v.content = n);
  }
  function a() {
    c.value = [], f.value = null;
  }
  return {
    sessions: c,
    activeSessionId: f,
    activeSession: s,
    createSession: w,
    deleteSession: u,
    switchSession: m,
    addMessage: d,
    updateLastAssistantMessage: o,
    clearAll: a
  };
}
function de() {
  const t = I(!1), c = I(null), f = I(""), s = I([]);
  async function w(o, a, n, l) {
    var C;
    t.value = !0, c.value = null, f.value = "", s.value = [];
    let r = !1;
    const v = () => {
      r || (r = !0, l == null || l());
    };
    let $;
    try {
      if (!o.ok) throw new Error(`HTTP ${o.status}`);
      if ($ = (C = o.body) == null ? void 0 : C.getReader(), !$) throw new Error("No response body");
      const T = new TextDecoder();
      let x = "";
      for (; ; ) {
        const { done: _, value: O } = await $.read();
        if (_) {
          x.trim() && u(x, a, n, v), v();
          break;
        }
        x += T.decode(O, { stream: !0 });
        const j = x.split(`
`);
        x = j.pop() || "";
        for (const D of j) {
          const b = D.trim();
          b && u(b, a, n, v);
        }
      }
    } catch (T) {
      c.value = T.message || "流式请求失败";
    } finally {
      t.value = !1, await ($ == null ? void 0 : $.cancel());
    }
  }
  function u(o, a, n, l) {
    var v, $;
    let r = o;
    if (r.startsWith("data:") && (r = r.slice(5).trim()), !(!r || r === "[DONE]"))
      try {
        const C = JSON.parse(r);
        if (C.type) {
          m(C, a, n, l);
          return;
        }
        if (C.delta !== void 0) {
          if (C.delta && d(C.delta, a), C.done) {
            l == null || l();
            return;
          }
          return;
        }
        if (($ = (v = C.result) == null ? void 0 : v.output) != null && $.content) {
          d(C.result.output.content, a);
          return;
        }
        const T = C.content || C.message || C.text;
        if (T) {
          d(T, a);
          return;
        }
      } catch {
        r && r !== "event:message" && d(r, a);
      }
  }
  function m(o, a, n, l) {
    o.type === "content" && o.content ? d(o.content, a) : o.type === "tool_call" && o.toolCall ? (s.value.push(o.toolCall), n == null || n(o.toolCall)) : o.type === "done" ? l == null || l() : o.type === "error" && (c.value = o.error || "未知错误");
  }
  function d(o, a) {
    f.value += o, a(o);
  }
  return { streaming: t, error: c, currentContent: f, toolCalls: s, processStream: w };
}
function fe(t, c) {
  const { api: f, streaming: s = !0 } = t, { activeSession: w, activeSessionId: u, addMessage: m, updateLastAssistantMessage: d, createSession: o } = c, a = I("idle"), n = I(null), l = de();
  async function r(T, x, _) {
    if (!T.trim() && !(x != null && x.length) && !(_ != null && _.length)) return !1;
    w.value || o(), m({
      role: "user",
      content: T.trim() || "(附件)",
      imageUrls: x != null && x.length ? x : void 0,
      fileUrls: _ != null && _.length ? _ : void 0
    }), n.value = null;
    const O = {
      message: T.trim(),
      sessionId: u.value || void 0,
      imageUrls: x != null && x.length ? x : void 0,
      fileUrls: _ != null && _.length ? _ : void 0
    };
    return s && typeof f.sendMessageStream == "function" ? await $(f, O) : await v(f, O);
  }
  async function v(T, x) {
    a.value = "loading";
    try {
      const _ = await T.sendMessage(x);
      return m({ role: "assistant", content: _.message || "", toolCalls: _.toolCalls }), a.value = "idle", !0;
    } catch (_) {
      return n.value = _.message || "发送失败", a.value = "error", !1;
    }
  }
  async function $(T, x) {
    a.value = "streaming", m({ role: "assistant", content: "" });
    try {
      const _ = await T.sendMessageStream(x);
      return await l.processStream(
        _,
        () => d(l.currentContent.value),
        void 0,
        () => {
          a.value = "idle";
        }
      ), l.error.value ? (n.value = l.error.value, a.value = "error", !1) : !0;
    } catch (_) {
      return n.value = _.message || "流式请求失败", a.value = "error", !1;
    }
  }
  function C() {
    n.value = null, a.value === "error" && (a.value = "idle");
  }
  return {
    status: a,
    loading: l.streaming,
    error: n,
    send: r,
    clearError: C
  };
}
function ve(t) {
  let c = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return c = c.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>'), c = c.replace(/`([^`]+)`/g, '<code class="acw-inline-code">$1</code>'), c = c.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"), c = c.replace(/\*([^*]+)\*/g, "<em>$1</em>"), c = c.replace(/\n/g, "<br>"), c;
}
function me(t) {
  if (!t) return "";
  const c = new DOMParser().parseFromString(`<body>${t}</body>`, "text/html");
  let f = "";
  return c.body.childNodes.forEach((s) => {
    if (s.nodeType === Node.ELEMENT_NODE && s.tagName === "A" && s.dataset.id && s.dataset.type) {
      const w = s;
      f += `<a class="acw-entity-link" data-id="${w.dataset.id}" data-type="${w.dataset.type}">${w.textContent || ""}</a>`;
    } else {
      const w = s.nodeType === Node.TEXT_NODE ? s.textContent || "" : s.outerHTML;
      f += ve(w);
    }
  }), f;
}
function ge(t, c, f) {
  return (s) => {
    const w = s.target;
    if (w.tagName !== "A" || !w.dataset.id || !w.dataset.type) return;
    s.preventDefault();
    const { id: u, type: m } = w.dataset;
    if (!(!u || !m)) {
      if (c) {
        c(u, m);
        return;
      }
      if (t && f) {
        const d = t[m];
        d ? f(d, { id: u }) : console.warn(`[@agentx/ai-chat-widget] Unknown entity type: ${m}`);
      }
    }
  };
}
const pe = { class: "acw-message__avatar" }, we = { class: "acw-message__body" }, he = { class: "acw-message__meta" }, ye = { class: "acw-message__role" }, _e = { class: "acw-message__time" }, be = ["innerHTML"], xe = {
  key: 0,
  class: "acw-message__images"
}, ke = ["src"], Se = {
  key: 1,
  class: "acw-message__files"
}, $e = ["href"], Ce = { class: "acw-message__file-name" }, Ie = {
  key: 2,
  class: "acw-message__tools"
}, Te = { class: "acw-tool-card__name" }, Ee = {
  key: 0,
  class: "acw-tool-card__time"
}, Me = /* @__PURE__ */ X({
  __name: "MessageBubble",
  props: {
    message: {},
    isUser: { type: Boolean }
  },
  setup(t) {
    const c = t, f = re(), s = f.assistantName, w = z(() => me(c.message.content)), u = ge(
      f.entityRoutes,
      f.onEntityClick
    );
    function m(o) {
      return o ? new Date(o).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }) : "";
    }
    function d(o) {
      try {
        const a = new URL(o).pathname;
        return decodeURIComponent(a.split("/").pop() || "附件");
      } catch {
        return o.split("/").pop() || "附件";
      }
    }
    return (o, a) => {
      var n, l, r;
      return g(), p("div", {
        class: P(["acw-message", [t.isUser ? "acw-message--user" : "acw-message--assistant"]])
      }, [
        e("div", pe, [
          Z(o.$slots, "avatar", {}, () => {
            var v;
            return [
              e("div", {
                class: P(["acw-avatar", t.isUser ? "acw-avatar--user" : "acw-avatar--assistant"])
              }, N(t.isUser ? "我" : ((v = M(s)) == null ? void 0 : v[0]) || "AI"), 3)
            ];
          })
        ]),
        e("div", we, [
          e("div", he, [
            e("span", ye, N(t.isUser ? "我" : M(s) || "AI 助手"), 1),
            e("span", _e, N(m(t.message.timestamp)), 1)
          ]),
          e("div", {
            class: "acw-message__content",
            innerHTML: w.value,
            onClick: a[0] || (a[0] = //@ts-ignore
            (...v) => M(u) && M(u)(...v))
          }, null, 8, be),
          (n = t.message.imageUrls) != null && n.length ? (g(), p("div", xe, [
            (g(!0), p(L, null, R(t.message.imageUrls, (v, $) => (g(), p("img", {
              key: $,
              src: v,
              class: "acw-message__image"
            }, null, 8, ke))), 128))
          ])) : F("", !0),
          (l = t.message.fileUrls) != null && l.length ? (g(), p("div", Se, [
            (g(!0), p(L, null, R(t.message.fileUrls, (v, $) => (g(), p("a", {
              key: $,
              href: v,
              target: "_blank",
              class: "acw-message__file"
            }, [
              a[1] || (a[1] = e("span", { class: "acw-message__file-icon" }, "📎", -1)),
              e("span", Ce, N(d(v)), 1)
            ], 8, $e))), 128))
          ])) : F("", !0),
          (r = t.message.toolCalls) != null && r.length ? (g(), p("div", Ie, [
            (g(!0), p(L, null, R(t.message.toolCalls, (v, $) => (g(), p("div", {
              key: $,
              class: "acw-tool-card"
            }, [
              e("div", {
                class: P(["acw-tool-card__header", v.success !== !1 ? "acw-tool-card--ok" : "acw-tool-card--err"])
              }, [
                a[2] || (a[2] = e("span", { class: "acw-tool-card__icon" }, "🔧", -1)),
                e("span", Te, N(v.name), 1),
                v.executionTime ? (g(), p("span", Ee, N(v.executionTime) + "ms", 1)) : F("", !0)
              ], 2)
            ]))), 128))
          ])) : F("", !0)
        ])
      ], 2);
    };
  }
}), Ne = { class: "acw-input-wrapper" }, Fe = {
  key: 0,
  class: "acw-input-attachments"
}, Le = ["src"], Oe = ["onClick"], Ae = { class: "acw-input-doc__icon" }, Be = { class: "acw-input-doc__info" }, ze = { class: "acw-input-doc__name" }, Re = { class: "acw-input-doc__size" }, je = ["onClick"], Pe = ["placeholder", "disabled"], De = { class: "acw-input-toolbar" }, Ve = { class: "acw-input-toolbar__left" }, He = ["disabled"], Je = ["disabled"], We = { class: "acw-input-toolbar__right" }, qe = ["disabled"], Ke = {
  key: 0,
  class: "acw-spinner"
}, Xe = { key: 1 }, Ge = ["accept"], Qe = /* @__PURE__ */ X({
  __name: "ChatInput",
  props: {
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    placeholder: { default: "给 AI 发消息..." },
    enableImages: { type: Boolean, default: !0 },
    enableFiles: { type: Boolean, default: !0 },
    maxImages: { default: 5 },
    maxFiles: { default: 5 },
    maxFileSize: { default: 50 * 1024 * 1024 },
    acceptFileTypes: { default: ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv" }
  },
  emits: ["send"],
  setup(t, { expose: c, emit: f }) {
    const s = t, w = f, u = I(), m = I(), d = I(), o = I(""), a = I([]), n = I([]), l = I(!1), r = z(() => o.value.trim().length > 0 || a.value.length > 0 || n.value.length > 0), v = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".csv"];
    function $() {
      const i = u.value;
      i && (i.style.height = "auto", i.style.height = Math.min(i.scrollHeight, 150) + "px");
    }
    function C(i) {
      i.key === "Enter" && !i.shiftKey && (i.preventDefault(), S());
    }
    function T(i) {
      var k;
      if (!s.enableImages) return;
      const y = (k = i.clipboardData) == null ? void 0 : k.items;
      if (y) {
        for (const E of y)
          if (E.type.startsWith("image/")) {
            i.preventDefault();
            const H = E.getAsFile();
            H && _(H);
          }
      }
    }
    function x(i) {
      const y = i.target;
      if (y.files) {
        for (const k of y.files)
          k.type.startsWith("image/") && _(k);
        y.value = "";
      }
    }
    function _(i) {
      a.value.length >= s.maxImages || i.size > 10 * 1024 * 1024 || a.value.push({ file: i, preview: URL.createObjectURL(i) });
    }
    function O(i) {
      a.value.splice(i, 1).forEach((k) => URL.revokeObjectURL(k.preview));
    }
    function j(i) {
      const y = i.target;
      if (y.files) {
        for (const k of y.files) D(k);
        y.value = "";
      }
    }
    function D(i) {
      var k;
      if (n.value.length >= s.maxFiles) return;
      const y = "." + (((k = i.name.split(".").pop()) == null ? void 0 : k.toLowerCase()) || "");
      v.includes(y) && (i.size > s.maxFileSize || n.value.push({ file: i }));
    }
    function b(i) {
      n.value.splice(i, 1);
    }
    function h(i) {
      var E;
      const y = ((E = i.split(".").pop()) == null ? void 0 : E.toLowerCase()) || "";
      return {
        pdf: "📄",
        doc: "📝",
        docx: "📝",
        xls: "📊",
        xlsx: "📊",
        ppt: "📑",
        pptx: "📑",
        txt: "📃",
        csv: "📊"
      }[y] || "📎";
    }
    function A(i) {
      return i < 1024 ? i + " B" : i < 1024 * 1024 ? (i / 1024).toFixed(1) + " KB" : (i / (1024 * 1024)).toFixed(1) + " MB";
    }
    function S() {
      s.disabled || s.loading || !r.value || (w(
        "send",
        o.value.trim(),
        a.value.map((i) => i.file),
        n.value.map((i) => i.file)
      ), o.value = "", a.value.forEach((i) => URL.revokeObjectURL(i.preview)), a.value = [], n.value = [], W(() => {
        var i;
        u.value && (u.value.style.height = "auto"), (i = u.value) == null || i.focus();
      }));
    }
    function B() {
      var i;
      (i = u.value) == null || i.focus();
    }
    return U(() => {
      var i;
      return (i = u.value) == null ? void 0 : i.focus();
    }), c({ focus: B }), (i, y) => (g(), p("div", Ne, [
      e("div", {
        class: P(["acw-input-box", { "acw-input-box--focused": l.value, "acw-input-box--disabled": t.disabled }])
      }, [
        a.value.length > 0 || n.value.length > 0 ? (g(), p("div", Fe, [
          (g(!0), p(L, null, R(a.value, (k, E) => (g(), p("div", {
            key: "img-" + E,
            class: "acw-input-thumb"
          }, [
            e("img", {
              src: k.preview,
              class: "acw-input-thumb__img"
            }, null, 8, Le),
            e("button", {
              class: "acw-input-thumb__remove",
              onClick: (H) => O(E),
              type: "button"
            }, "×", 8, Oe)
          ]))), 128)),
          (g(!0), p(L, null, R(n.value, (k, E) => (g(), p("div", {
            key: "doc-" + E,
            class: "acw-input-doc"
          }, [
            e("span", Ae, N(h(k.file.name)), 1),
            e("div", Be, [
              e("span", ze, N(k.file.name), 1),
              e("span", Re, N(A(k.file.size)), 1)
            ]),
            e("button", {
              class: "acw-input-doc__remove",
              onClick: (H) => b(E),
              type: "button"
            }, "×", 8, je)
          ]))), 128))
        ])) : F("", !0),
        J(e("textarea", {
          ref_key: "textareaRef",
          ref: u,
          "onUpdate:modelValue": y[0] || (y[0] = (k) => o.value = k),
          class: "acw-input-textarea",
          placeholder: t.placeholder,
          disabled: t.disabled,
          rows: "1",
          onInput: $,
          onKeydown: C,
          onPaste: T,
          onFocus: y[1] || (y[1] = (k) => l.value = !0),
          onBlur: y[2] || (y[2] = (k) => l.value = !1)
        }, null, 40, Pe), [
          [ne, o.value]
        ]),
        e("div", De, [
          e("div", Ve, [
            t.enableFiles ? (g(), p("button", {
              key: 0,
              class: "acw-input-toolbar__btn",
              disabled: t.disabled,
              title: "上传文件（pdf、doc、xlsx）",
              type: "button",
              onClick: y[3] || (y[3] = (k) => {
                var E;
                return (E = d.value) == null ? void 0 : E.click();
              })
            }, [...y[5] || (y[5] = [
              e("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 1024 1024",
                width: "18",
                height: "18",
                fill: "currentColor"
              }, [
                e("path", { d: "M779.3 196.6c-94.2-94.2-247.6-94.2-341.7 0l-261 260.8c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0 0 12.7 0l261-260.8c32.4-32.4 75.5-50.2 121.3-50.2s88.9 17.8 121.2 50.2c32.4 32.4 50.2 75.5 50.2 121.2 0 45.8-17.8 88.8-50.2 121.2l-266 265.9-43.1 43.1c-40.3 40.3-105.8 40.3-146.1 0-19.5-19.5-30.2-45.4-30.2-73s10.7-53.5 30.2-73l263.9-263.8c6.7-6.6 15.5-10.3 24.9-10.3h.1c9.4 0 18.1 3.7 24.7 10.3 6.7 6.7 10.3 15.5 10.3 24.9 0 9.3-3.6 18.1-10.3 24.7L372.4 653c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0 0 12.7 0l215.6-215.6c19.9-19.9 30.8-46.3 30.8-74.4s-11-54.6-30.8-74.4c-41.1-41.1-107.9-41-149 0L463 364 224.8 602.1C192.8 634.1 175 677 175 722.5s17.8 88.4 50.2 120.8c33.4 33.4 77.4 50.1 121.4 50.1 44 0 88-16.7 121.4-50.1l43.1-43.1 266.1-265.9c45.4-45.4 70.4-105.8 70.4-170.1 0-64.3-25-124.7-70.3-170z" })
              ], -1)
            ])], 8, He)) : F("", !0),
            t.enableImages ? (g(), p("button", {
              key: 1,
              class: "acw-input-toolbar__btn",
              disabled: t.disabled,
              title: "上传图片",
              type: "button",
              onClick: y[4] || (y[4] = (k) => {
                var E;
                return (E = m.value) == null ? void 0 : E.click();
              })
            }, [...y[6] || (y[6] = [
              e("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 1024 1024",
                width: "18",
                height: "18",
                fill: "currentColor"
              }, [
                e("path", { d: "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2zM304 456a88 88 0 1 0 0-176 88 88 0 0 0 0 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z" })
              ], -1)
            ])], 8, Je)) : F("", !0)
          ]),
          e("div", We, [
            y[7] || (y[7] = e("span", { class: "acw-input-hint" }, "Enter 发送 · Shift+Enter 换行", -1)),
            e("button", {
              class: P(["acw-input-send", { "acw-input-send--active": r.value }]),
              disabled: t.disabled || !r.value || t.loading,
              type: "button",
              onClick: S
            }, [
              t.loading ? (g(), p("span", Ke)) : (g(), p("span", Xe, "➤"))
            ], 10, qe)
          ])
        ])
      ], 2),
      e("input", {
        ref_key: "imageInput",
        ref: m,
        type: "file",
        accept: "image/*",
        multiple: "",
        style: { display: "none" },
        onChange: x
      }, null, 544),
      e("input", {
        ref_key: "docInput",
        ref: d,
        type: "file",
        accept: t.acceptFileTypes,
        multiple: "",
        style: { display: "none" },
        onChange: j
      }, null, 40, Ge)
    ]));
  }
}), Ye = { class: "acw-drawer__header" }, Ze = { class: "acw-drawer__title" }, Ue = { class: "acw-drawer__actions" }, et = ["title"], tt = {
  key: 0,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, st = {
  key: 1,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, nt = { class: "acw-drawer__body" }, at = { class: "acw-sidebar" }, ot = { class: "acw-sidebar__list" }, it = ["onClick"], lt = { class: "acw-sidebar__item-text" }, ct = ["onClick"], rt = {
  key: 0,
  class: "acw-sidebar__empty"
}, ut = { class: "acw-chat" }, dt = {
  key: 0,
  class: "acw-chat__loading"
}, ft = {
  key: 1,
  class: "acw-chat__welcome"
}, vt = { class: "acw-chat__welcome-title" }, mt = {
  key: 0,
  class: "acw-chat__error"
}, gt = {
  key: 1,
  class: "acw-quick-actions"
}, pt = ["onClick"], ht = /* @__PURE__ */ X({
  __name: "AiChatWidget",
  props: {
    config: {},
    modelValue: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t, { expose: c, emit: f }) {
    const s = t, w = f;
    ce(s.config);
    const u = ue(s.config.storageKey ?? "agentx_sessions"), m = fe(s.config, u), d = I(s.modelValue ?? !1);
    V(() => s.modelValue, (b) => {
      b !== void 0 && (d.value = b);
    }), V(d, (b) => w("update:modelValue", b));
    const o = I(!1), a = I(!1), n = I(), l = I(), r = z(() => u.activeSession.value), v = z(() => !!s.config.api.uploadFile), $ = z(() => s.config.enableImages ?? v.value), C = z(() => s.config.enableFiles ?? v.value), T = z(() => ({
      "--acw-drawer-height": s.config.height ?? "600px"
    }));
    function x() {
      u.createSession(), W(() => {
        var b;
        return (b = l.value) == null ? void 0 : b.focus();
      });
    }
    async function _(b, h = [], A = []) {
      r.value || u.createSession();
      let S, B;
      if (h.length > 0 && s.config.api.uploadFile)
        try {
          S = await Promise.all(h.map((i) => s.config.api.uploadFile(i)));
        } catch {
          return;
        }
      if (A.length > 0 && s.config.api.uploadFile)
        try {
          B = await Promise.all(A.map((i) => s.config.api.uploadFile(i)));
        } catch {
          return;
        }
      await m.send(b, S, B), j();
    }
    function O(b) {
      r.value || u.createSession(), _(b);
    }
    function j() {
      W(() => {
        n.value && (n.value.scrollTop = n.value.scrollHeight);
      });
    }
    V(() => {
      var b;
      return (b = r.value) == null ? void 0 : b.messages.length;
    }, () => j());
    function D(b) {
      b.key === "Escape" && d.value && (d.value = !1);
    }
    return U(() => document.addEventListener("keydown", D)), ae(() => document.removeEventListener("keydown", D)), V(d, (b) => {
      b && u.sessions.value.length === 0 && u.createSession(), b && W(() => {
        var h;
        return (h = l.value) == null ? void 0 : h.focus();
      });
    }), c({
      open: () => {
        d.value = !0;
      },
      close: () => {
        d.value = !1;
      }
    }), (b, h) => (g(), p(L, null, [
      t.config.hideFab ? F("", !0) : J((g(), p("div", {
        key: 0,
        class: "acw-fab",
        onClick: h[0] || (h[0] = (A) => d.value = !0)
      }, [
        Z(b.$slots, "fab", {}, () => [
          h[5] || (h[5] = e("div", { class: "acw-fab__btn" }, [
            e("span", { class: "acw-fab__icon" }, "💬"),
            e("span", { class: "acw-fab__label" }, "AI")
          ], -1))
        ])
      ], 512)), [
        [q, !d.value]
      ]),
      K(G, { name: "acw-slide" }, {
        default: Q(() => {
          var A;
          return [
            J(e("div", {
              class: P(["acw-drawer", { "acw-drawer--expanded": o.value }]),
              style: oe(T.value)
            }, [
              e("div", Ye, [
                e("div", Ze, [
                  e("span", null, N(t.config.assistantName || "AI 助手"), 1)
                ]),
                e("div", Ue, [
                  e("button", {
                    class: "acw-header-btn",
                    title: "历史记录",
                    onClick: h[1] || (h[1] = (S) => a.value = !a.value)
                  }, [...h[6] || (h[6] = [
                    e("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      viewBox: "0 0 24 24",
                      width: "16",
                      height: "16",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    }, [
                      e("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                      }),
                      e("polyline", { points: "12 6 12 12 16 14" })
                    ], -1)
                  ])]),
                  e("button", {
                    class: "acw-header-btn",
                    title: o.value ? "缩小" : "放大",
                    onClick: h[2] || (h[2] = (S) => o.value = !o.value)
                  }, [
                    o.value ? (g(), p("svg", st, [...h[8] || (h[8] = [
                      e("polyline", { points: "4 14 10 14 10 20" }, null, -1),
                      e("polyline", { points: "20 10 14 10 14 4" }, null, -1),
                      e("line", {
                        x1: "10",
                        y1: "14",
                        x2: "3",
                        y2: "21"
                      }, null, -1),
                      e("line", {
                        x1: "21",
                        y1: "3",
                        x2: "14",
                        y2: "10"
                      }, null, -1)
                    ])])) : (g(), p("svg", tt, [...h[7] || (h[7] = [
                      e("polyline", { points: "15 3 21 3 21 9" }, null, -1),
                      e("polyline", { points: "9 21 3 21 3 15" }, null, -1),
                      e("line", {
                        x1: "21",
                        y1: "3",
                        x2: "14",
                        y2: "10"
                      }, null, -1),
                      e("line", {
                        x1: "3",
                        y1: "21",
                        x2: "10",
                        y2: "14"
                      }, null, -1)
                    ])]))
                  ], 8, et),
                  e("button", {
                    class: "acw-header-btn",
                    title: "新对话",
                    onClick: x
                  }, [...h[9] || (h[9] = [
                    e("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      viewBox: "0 0 24 24",
                      width: "16",
                      height: "16",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    }, [
                      e("line", {
                        x1: "12",
                        y1: "5",
                        x2: "12",
                        y2: "19"
                      }),
                      e("line", {
                        x1: "5",
                        y1: "12",
                        x2: "19",
                        y2: "12"
                      })
                    ], -1)
                  ])]),
                  e("button", {
                    class: "acw-header-btn acw-header-btn--close",
                    title: "关闭",
                    onClick: h[3] || (h[3] = (S) => d.value = !1)
                  }, [...h[10] || (h[10] = [
                    e("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      viewBox: "0 0 24 24",
                      width: "16",
                      height: "16",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    }, [
                      e("line", {
                        x1: "18",
                        y1: "6",
                        x2: "6",
                        y2: "18"
                      }),
                      e("line", {
                        x1: "6",
                        y1: "6",
                        x2: "18",
                        y2: "18"
                      })
                    ], -1)
                  ])])
                ])
              ]),
              e("div", nt, [
                K(G, { name: "acw-sidebar" }, {
                  default: Q(() => [
                    J(e("div", at, [
                      h[11] || (h[11] = e("div", { class: "acw-sidebar__title" }, "历史对话", -1)),
                      e("div", ot, [
                        (g(!0), p(L, null, R(M(u).sessions.value, (S) => (g(), p("div", {
                          key: S.id,
                          class: P(["acw-sidebar__item", { "acw-sidebar__item--active": S.id === M(u).activeSessionId.value }]),
                          onClick: (B) => M(u).switchSession(S.id)
                        }, [
                          e("span", lt, N(S.title), 1),
                          e("button", {
                            class: "acw-sidebar__item-del",
                            onClick: ie((B) => M(u).deleteSession(S.id), ["stop"])
                          }, "✕", 8, ct)
                        ], 10, it))), 128)),
                        M(u).sessions.value.length === 0 ? (g(), p("div", rt, "暂无对话")) : F("", !0)
                      ])
                    ], 512), [
                      [q, a.value]
                    ])
                  ]),
                  _: 1
                }),
                e("div", ut, [
                  e("div", {
                    ref_key: "messageListRef",
                    ref: n,
                    class: "acw-chat__messages"
                  }, [
                    r.value && r.value.messages.length > 0 ? (g(), p(L, { key: 0 }, [
                      (g(!0), p(L, null, R(r.value.messages, (S) => (g(), le(Me, {
                        key: S.id,
                        message: S,
                        "is-user": S.role === "user"
                      }, null, 8, ["message", "is-user"]))), 128)),
                      M(m).status.value === "streaming" || M(m).status.value === "loading" ? (g(), p("div", dt, [...h[12] || (h[12] = [
                        e("span", { class: "acw-spinner" }, null, -1),
                        e("span", null, "AI 正在思考...", -1)
                      ])])) : F("", !0)
                    ], 64)) : (g(), p("div", ft, [
                      e("p", vt, N(t.config.welcomeMessage || "有什么可以帮忙的？"), 1)
                    ]))
                  ], 512),
                  M(m).error.value ? (g(), p("div", mt, [
                    e("span", null, N(M(m).error.value), 1),
                    e("button", {
                      onClick: h[4] || (h[4] = (S) => M(m).clearError())
                    }, "✕")
                  ])) : F("", !0),
                  (A = t.config.quickActions) != null && A.length ? (g(), p("div", gt, [
                    (g(!0), p(L, null, R(t.config.quickActions, (S, B) => (g(), p("button", {
                      key: B,
                      class: "acw-quick-btn",
                      onClick: (i) => O(S.prompt)
                    }, N(S.icon ? S.icon + " " : "") + N(S.label), 9, pt))), 128))
                  ])) : F("", !0),
                  K(Qe, {
                    ref_key: "chatInputRef",
                    ref: l,
                    disabled: !r.value && M(u).sessions.value.length === 0,
                    loading: M(m).status.value === "streaming" || M(m).status.value === "loading",
                    "enable-images": $.value,
                    "enable-files": C.value,
                    "max-images": t.config.maxImages,
                    "max-files": t.config.maxFiles,
                    "max-file-size": t.config.maxFileSize,
                    "accept-file-types": t.config.acceptFileTypes,
                    onSend: _
                  }, null, 8, ["disabled", "loading", "enable-images", "enable-files", "max-images", "max-files", "max-file-size", "accept-file-types"])
                ])
              ])
            ], 6), [
              [q, d.value]
            ])
          ];
        }),
        _: 1
      })
    ], 64));
  }
});
function yt(t) {
  const { baseUrl: c, basePath: f = "/agentx", getHeaders: s } = t, w = `${c}${f}`;
  function u() {
    return {
      "Content-Type": "application/json",
      ...(s == null ? void 0 : s()) || {}
    };
  }
  return {
    async sendMessage(m) {
      const d = await fetch(`${w}/chat/send`, {
        method: "POST",
        headers: u(),
        body: JSON.stringify(m)
      });
      if (!d.ok) throw new Error(`HTTP ${d.status}`);
      const o = await d.json(), a = o.data || o;
      return {
        sessionId: a.sessionId || "",
        message: a.message || a.content || "",
        toolCalls: a.toolCalls,
        timestamp: a.timestamp || Date.now()
      };
    },
    async sendMessageStream(m) {
      return fetch(`${w}/chat/stream`, {
        method: "POST",
        headers: u(),
        body: JSON.stringify(m)
      });
    },
    async uploadFile(m) {
      const d = new FormData();
      d.append("file", m);
      const o = (s == null ? void 0 : s()) || {};
      delete o["Content-Type"];
      const n = await (await fetch(`${c}/resource/oss/upload`, {
        method: "POST",
        headers: o,
        body: d
      })).json(), l = n.data || n;
      if (l.url) return l.url;
      throw new Error(n.msg || "上传失败");
    }
  };
}
function _t(t) {
  const { baseUrl: c, getHeaders: f, modelId: s, knowledgeBaseId: w } = t, u = c.replace(/\/$/, "");
  function m() {
    return {
      "Content-Type": "application/json",
      ...(f == null ? void 0 : f()) || {}
    };
  }
  return {
    async sendMessage(d) {
      var r;
      const o = {
        message: d.message,
        stream: !1
      };
      s && (o.model_id = s), w && (o.knowledge_base_id = w);
      const a = await fetch(`${u}/api/v1/chat`, {
        method: "POST",
        headers: m(),
        body: JSON.stringify(o)
      });
      if (!a.ok) {
        const v = await a.json().catch(() => ({ error: { message: `HTTP ${a.status}` } }));
        throw new Error(((r = v.error) == null ? void 0 : r.message) || `HTTP ${a.status}`);
      }
      const n = await a.json();
      return {
        sessionId: "",
        message: (n.data || n).content || "",
        timestamp: Date.now()
      };
    },
    async sendMessageStream(d) {
      const o = {
        message: d.message,
        stream: !0
      };
      return s && (o.model_id = s), w && (o.knowledge_base_id = w), fetch(`${u}/api/v1/chat`, {
        method: "POST",
        headers: m(),
        body: JSON.stringify(o)
      });
    }
  };
}
function bt(t) {
  const c = t.body.getReader(), f = new TextDecoder();
  return new ReadableStream({
    async pull(s) {
      let w = "";
      for (; ; ) {
        const { done: u, value: m } = await c.read();
        if (u) {
          s.close();
          return;
        }
        w += f.decode(m, { stream: !0 });
        const d = w.split(`
`);
        w = d.pop() || "";
        for (const o of d) {
          if (!o.startsWith("data: ")) continue;
          const a = o.slice(6);
          if (a === "[DONE]") {
            s.enqueue({ type: "done" }), s.close();
            return;
          }
          try {
            const n = JSON.parse(a);
            if (n.error) {
              s.enqueue({ type: "error", error: n.error });
              continue;
            }
            if (n.delta && s.enqueue({ type: "content", content: n.delta }), n.done) {
              s.enqueue({ type: "done" }), s.close();
              return;
            }
          } catch {
          }
        }
      }
    }
  });
}
export {
  ht as AiChatWidget,
  Qe as ChatInput,
  Me as MessageBubble,
  yt as createAgentxAdapter,
  _t as createChatServiceAdapter,
  ge as createEntityClickHandler,
  ue as createSessionManager,
  bt as parseChatServiceStream,
  ce as provideConfig,
  me as renderMessageContent,
  fe as useChat,
  re as useConfig,
  de as useStream
};
