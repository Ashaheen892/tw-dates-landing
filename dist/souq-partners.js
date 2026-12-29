var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function linkHref(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value.trim();
  if (Array.isArray(value)) return linkHref(value[0]);
  if (typeof value == "object") {
    const obj = value;
    if (obj.url) return linkHref(obj.url);
    if ("value" in obj) return linkHref(obj.value);
    if (obj.href) return linkHref(obj.href);
  }
  return "";
}
__name(linkHref, "linkHref");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "nk-dark" : scheme === "light" ? "nk-light" : "nk-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function lazyMode() {
  return document.documentElement.dataset.lpEditing === "0" ? "lazy" : "eager";
}
__name(lazyMode, "lazyMode");
function markOnPrimary() {
  const root = document.documentElement, css2 = getComputedStyle(root);
  if (css2.getPropertyValue("--color-primary-reverse").trim() || !css2.getPropertyValue("--color-primary").trim()) return;
  const probe = document.createElement("i");
  probe.style.cssText = "display:none;color:var(--color-primary)", root.appendChild(probe);
  const [r, g, b] = (getComputedStyle(probe).color.match(/[\d.]+/g) || ["0", "0", "0"]).map(Number);
  probe.remove(), root.style.setProperty("--nk-on-primary", (r * 299 + g * 587 + b * 114) / 1e3 > 150 ? "#1a1a1a" : "#ffffff");
}
__name(markOnPrimary, "markOnPrimary");
function injectStyles(id, css2) {
  markEditing(), markOnPrimary();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;700&family=Almarai:wght@300;400;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("nk-kit-font", on), document.getElementById("nk-fonts")) return;
  const link = document.createElement("link");
  link.id = "nk-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("nk-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--nk-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".nk-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".nk-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#3a2414; --ink-soft:#5c3c24; --muted:#8a7360; --line:#e3d3bd; --page:#f7efe2; --card:#fffaf2; --soft:#efe0c8; --soft-2:#e2cba8; --accent:#c4802f; --accent-2:#6f7f5c; --dot:rgba(196,128,47,.28);", DARK = "--ink:#f6e9d6; --ink-soft:#e5d2b6; --muted:#c0a888; --line:rgba(246,233,214,.15); --page:#1a120b; --card:#241910; --soft:#2f2215; --soft-2:#3b2b1b; --accent:#e0a253; --accent-2:#a2b38c; --dot:rgba(224,162,83,.25);", baseCss = `
html[data-lp-editing="0"] .nk-empty, html[data-lp-editing="0"] .nk-hint { display: none !important; }
.nk-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.nk-host) { background: #f7efe2; }
.component-card:has(> .nk-host:not(:empty)) { min-height: 0; }
.nk-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--nk-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.nk-root.nk-light { ${LIGHT} }
.nk-root.nk-dark { ${DARK} }
.nk-root *, .nk-root *::before, .nk-root *::after { box-sizing: border-box; }
.nk-root img { max-width: 100%; display: block; }
.nk-root a { color: inherit; text-decoration: none; }
.nk-root h1, .nk-root h2, .nk-root h3, .nk-root h4, .nk-root p, .nk-root ul, .nk-root ol, .nk-root figure { margin: 0; }
.nk-root ul, .nk-root ol { padding: 0; list-style: none; }
.nk-root button, .nk-root a, .nk-root input, .nk-root select { font: inherit; }
.nk-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.nk-sec { padding-block: clamp(56px, 8vw, 112px); }
.nk-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.nk-head.is-start { margin-inline: 0; text-align: start; }
.nk-lead { color: var(--muted); margin-top: 10px; }
.nk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, var(--nk-on-primary, #fff)); }
.nk-root a.nk-btn, .nk-root button.nk-btn { color: var(--color-primary-reverse, var(--nk-on-primary, #fff)); }
.nk-root a.nk-btn.ghost, .nk-root button.nk-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.nk-root a.nk-btn.ghost:hover, .nk-root button.nk-btn.ghost:hover { border-color: var(--ink); }
.nk-root a.nk-btn.light, .nk-root button.nk-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.nk-btn:focus-visible, .nk-root a:focus-visible, .nk-root button:focus-visible, .nk-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.nk-rev { transform: translateY(14px); transition: transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.nk-rev.in { transform: none; }
.nk-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.nk-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.nk-hint { font-size: .72rem; color: var(--muted); }
.nk-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 12px; font-size: .82rem; font-weight: 700; color: var(--accent); }
.nk-kicker::before { content: ""; width: 12px; height: 12px; border: 2px solid currentColor; border-radius: 50%; box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 22%, transparent); }
.nk-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(1.8rem, 4vw, 3rem); line-height: 1.25; padding-bottom: 14px; background: radial-gradient(circle, var(--accent) 1.2px, transparent 1.6px) bottom center / 10px 6px repeat-x; background-size: 10px 6px; }
.nk-head:not(.is-start) .nk-h2 { background-size: 10px 6px; background-position: bottom center; }
.nk-btn { border-radius: 22px 22px 8px 8px; }
.nk-btn:hover { background: var(--ink); border-color: var(--ink); color: var(--page); }
.nk-root a.nk-btn:hover, .nk-root button.nk-btn:hover { color: var(--page); }
.nk-arch { border-radius: 50% 50% 14px 14px / 34% 34% 14px 14px; overflow: hidden; }
.nk-dots { background-image: radial-gradient(var(--dot) 1.2px, transparent 1.4px); background-size: 14px 14px; }
.nk-ph { background: linear-gradient(160deg, var(--soft), var(--soft-2)); }
@media (prefers-reduced-motion: reduce) {
  .nk-rev { opacity: 1; transform: none; transition: none; }
  .nk-root *, .nk-root *::before, .nk-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function mount(host, id, css2) {
  host.classList.add("nk-host"), injectFonts(), injectStyles("nk-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
function emptyCopy() {
  return html`<p class="nk-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="nk-head ${extra}">
    ${kicker ? html`<p class="nk-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="nk-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="nk-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `
.nk-sq { max-width: 880px; margin-inline: auto; padding: clamp(20px, 4vw, 40px); border-radius: 40px 40px 14px 14px; background: var(--card); }
.nk-sq-list { display: grid; gap: 4px; }
@container (min-width: 760px) { .nk-sq-list { grid-template-columns: 1fr 1fr; column-gap: 36px; } }
.nk-sq-row { display: flex; align-items: center; gap: 12px; padding: 12px 0; }
.nk-sq-row img { width: 46px; height: 46px; object-fit: contain; border-radius: 12px; background: var(--page); }
.nk-sq-row b { white-space: nowrap; }
.nk-sq-row i { flex: 1; min-width: 20px; border-bottom: 2px dotted color-mix(in srgb, var(--accent) 55%, transparent); transform: translateY(-4px); }
.nk-sq-row small { color: var(--accent-2); font-weight: 700; white-space: nowrap; }
.nk-sq-text { margin-top: 18px; color: var(--muted); text-align: center; }
`, _SouqPartners = class _SouqPartners extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "nk-souq-partners", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) })).filter((row) => row.name), inner = /* @__PURE__ */ __name((row) => html`${row.logo ? html`<img src=${row.logo} alt="" loading=${lazyMode()} />` : nothing}<b>${row.name}</b><i aria-hidden="true"></i>${row.role ? html`<small>${row.role}</small>` : nothing}`, "inner");
    return html`<section id="partners" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading({ kicker: cfg.kicker, title: cfg.title })}
        ${items.length ? html`<div class="nk-sq nk-rev">
          <div class="nk-sq-list">${items.map((row) => row.url ? html`<a class="nk-sq-row" href=${row.url}>${inner(row)}</a>` : html`<div class="nk-sq-row">${inner(row)}</div>`)}</div>
          ${localizedString(cfg.text) ? html`<p class="nk-sq-text">${localizedString(cfg.text)}</p>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SouqPartners, "SouqPartners");
let SouqPartners = _SouqPartners;
__decorateClass([
  property({ type: Object })
], SouqPartners.prototype, "config");
typeof SouqPartners < "u" && SouqPartners.registerSallaComponent("salla-souq-partners");
export {
  SouqPartners as default
};
