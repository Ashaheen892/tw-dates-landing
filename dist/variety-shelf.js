var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "nk-btn ghost" : tone === "light" ? "nk-btn light" : "nk-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="nk-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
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
.nk-vs-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 30px; }
.nk-vs-tabs button { min-height: 46px; padding: 8px 22px; border: 1px solid var(--line); border-radius: 22px 22px 8px 8px; background: var(--card); color: var(--ink-soft); font-weight: 700; cursor: pointer; }
.nk-vs-tabs button[aria-selected="true"] { background: var(--ink); border-color: var(--ink); color: var(--page); }
.nk-vs-card { display: grid; gap: clamp(24px, 4vw, 48px); align-items: center; padding: clamp(18px, 3vw, 32px); border-radius: 28px; background: var(--card); }
@container (min-width: 820px) { .nk-vs-card { grid-template-columns: .85fr 1.15fr; } }
.nk-vs-photo { aspect-ratio: 1; }
.nk-vs-photo img, .nk-vs-photo .nk-ph { width: 100%; height: 100%; object-fit: cover; }
.nk-vs-card h3 { font-family: var(--display); font-size: clamp(1.7rem, 3.4vw, 2.4rem); line-height: 1.2; }
.nk-vs-origin { color: var(--accent-2); font-weight: 700; margin: 4px 0 12px; }
.nk-vs-card > div > p { color: var(--muted); }
.nk-vs-bars { display: grid; gap: 14px; margin: 22px 0; }
.nk-vs-bar { display: grid; grid-template-columns: 90px 1fr auto; align-items: center; gap: 12px; font-size: .88rem; }
.nk-vs-bar i { position: relative; height: 10px; border-radius: 10px; background: var(--soft); overflow: hidden; }
.nk-vs-bar i::after { content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; width: var(--v); border-radius: 10px; background: repeating-linear-gradient(90deg, var(--accent) 0 10px, color-mix(in srgb, var(--accent) 75%, #fff) 10px 12px); transition: width .8s; }
.nk-vs-bar b { color: var(--accent); min-width: 2.5em; text-align: end; }
.nk-vs-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
.nk-vs-foot strong { font-size: 1.3rem; }
`, _VarietyShelf = class _VarietyShelf extends LitElement {
  constructor() {
    super(...arguments), this.active = 0, this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "nk-variety-shelf", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), labels = [localizedString(cfg.bar1) || t({ ar: "الحلاوة", en: "Sweetness" }), localizedString(cfg.bar2) || t({ ar: "الطراوة", en: "Softness" }), localizedString(cfg.bar3) || t({ ar: "الحجم", en: "Size" })], items = rows(cfg, "items").map((row) => ({
      name: localizedString(row.name),
      origin: localizedString(row.origin),
      text: localizedString(row.text),
      image: String(row.image || "").trim(),
      bars: [numOf(row.sweet), numOf(row.soft), numOf(row.size)].map((n) => Math.min(100, Math.max(0, n))),
      price: localizedString(row.price),
      button: row.button,
      url: String(row.url || "")
    })).filter((row) => row.name), item = items[Math.min(this.active, Math.max(0, items.length - 1))];
    return html`<section id="varieties" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${item ? html`
          <div class="nk-vs-tabs" role="tablist">${items.map((row, at) => html`<button type="button" role="tab" aria-selected=${row === item ? "true" : "false"} @click=${() => {
      this.active = at;
    }}>${row.name}</button>`)}</div>
          <article class="nk-vs-card nk-rev" role="tabpanel">
            <figure class="nk-vs-photo nk-arch">${item.image ? html`<img src=${item.image} alt=${item.name} loading=${lazyMode()} />` : html`<span class="nk-ph"></span>`}</figure>
            <div>
              <h3>${item.name}</h3>
              ${item.origin ? html`<p class="nk-vs-origin">${item.origin}</p>` : nothing}
              ${item.text ? html`<p>${item.text}</p>` : nothing}
              <div class="nk-vs-bars">${labels.map((label, at) => html`<div class="nk-vs-bar"><span>${label}</span><i style=${`--v:${item.bars[at]}%`}></i><b>${localDigits(Math.round(item.bars[at] / 10))}/${localDigits(10)}</b></div>`)}</div>
              <div class="nk-vs-foot">${item.price ? html`<strong>${localDigits(item.price)}</strong>` : nothing}${renderCta(item.button, item.url)}</div>
            </div>
          </article>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_VarietyShelf, "VarietyShelf");
let VarietyShelf = _VarietyShelf;
__decorateClass([
  property({ type: Object })
], VarietyShelf.prototype, "config");
__decorateClass([
  state()
], VarietyShelf.prototype, "active");
typeof VarietyShelf < "u" && VarietyShelf.registerSallaComponent("salla-variety-shelf");
export {
  VarietyShelf as default
};
