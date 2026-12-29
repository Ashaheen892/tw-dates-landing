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
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const octagon = "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)", css = `
.nk-seal-host { height: 0; min-height: 0; overflow: visible; background: transparent; container-type: normal; }
.nk-seal-hint { margin: 12px; text-align: center; }
.nk-seal-pin { position: fixed; z-index: 70; bottom: 84px; inset-inline-start: 14px; width: 72px; height: 72px; display: grid; place-items: center; padding: 8px; border: 0; background: var(--color-primary, #3a2414); color: var(--color-primary-reverse, #fffaf2); font-family: var(--font-main, inherit); font-size: .72rem; font-weight: 700; cursor: pointer; clip-path: ${octagon}; }
.nk-seal-back { position: fixed; z-index: 120; inset: 0; display: grid; place-items: center; padding: 24px; background: rgb(58 36 20 / 62%); }
.nk-seal-mark { position: relative; width: min(520px, 92vw); height: min(520px, 92vw); aspect-ratio: 1; overflow: hidden; display: grid; align-content: center; justify-items: center; gap: 6px; padding: 78px 72px 64px; text-align: center; color: var(--ink, #3a2414); background: var(--card, #fffaf2); font-family: var(--font-main, inherit); clip-path: ${octagon}; filter: drop-shadow(0 22px 30px rgb(58 36 20 / 32%)); }
.nk-seal-mark::before { content: ""; position: absolute; inset: 14px; pointer-events: none; clip-path: ${octagon}; box-shadow: inset 0 0 0 1.5px #c4802f; }
.nk-seal-mark button, .nk-seal-mark a { font: inherit; }
.nk-seal-x { position: absolute; top: 22px; left: 50%; transform: translateX(-50%); z-index: 1; width: 34px; height: 34px; border: 0; border-radius: 0; background: #c4802f; color: #fffaf2; cursor: pointer; clip-path: ${octagon}; }
.nk-seal-shot { width: 112px; height: 112px; margin: 0; display: grid; place-items: center; overflow: hidden; background: #c4802f; clip-path: ${octagon}; }
.nk-seal-shot img { width: 98px; height: 98px; object-fit: cover; clip-path: ${octagon}; }
.nk-seal-kicker { margin: 0; font-size: .72rem; letter-spacing: .12em; color: #c4802f; }
.nk-seal-mark h2 { margin: 0; font-size: 1.45rem; line-height: 1.25; }
.nk-seal-weight { margin: 0; padding: 1px 10px; border: 1px solid #c4802f; font-size: .8rem; }
.nk-seal-text { margin: 0; font-size: .84rem; line-height: 1.45; max-width: 26ch; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.nk-seal-price { margin: 0; display: flex; gap: 10px; align-items: baseline; }
.nk-seal-price b { color: #c4802f; font-size: 1.35rem; }
.nk-seal-price s { color: var(--muted, #8a7564); font-size: .9rem; }
.nk-seal-mark .nk-btn { min-width: 180px; }
html.nk-seal-lock { overflow: hidden; }
@media (max-width: 640px) {
  .nk-seal-mark { width: min(420px, 94vw); height: min(420px, 94vw); padding: 64px 48px 52px; }
  .nk-seal-shot { width: 92px; height: 92px; }
  .nk-seal-shot img { width: 80px; height: 80px; }
  .nk-seal-mark h2 { font-size: 1.2rem; }
}
@media (prefers-reduced-motion: reduce) {
  .nk-seal-back, .nk-seal-mark { animation: none; }
}
`, shutKey = "nk-harvest-seal-shut", _HarvestSeal = class _HarvestSeal extends LitElement {
  constructor() {
    super(...arguments), this.open = !1, this.stop = () => {
    }, this.wait = 0, this.started = !1, this.onKey = (e) => {
      e.key === "Escape" && this.shut();
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.classList.add("nk-seal-host"), this.stop = mount(this, "nk-harvest-seal", css), this.kick();
  }
  disconnectedCallback() {
    this.stop(), window.clearTimeout(this.wait), window.removeEventListener("keydown", this.onKey), document.documentElement.classList.remove("nk-seal-lock"), super.disconnectedCallback();
  }
  kick() {
    this.started || !Object.keys(getConfig(this.config)).length || (this.started = !0, this.arm());
  }
  editing() {
    return document.documentElement.dataset.lpEditing !== "0";
  }
  remembered() {
    try {
      return sessionStorage.getItem(shutKey) === "1";
    } catch {
      return !1;
    }
  }
  arm() {
    const cfg = getConfig(this.config);
    flag(cfg.show) && (this.editing() || flag(cfg.once) && this.remembered() || (this.wait = window.setTimeout(() => {
      this.open = !0;
    }, Math.max(0, numOf(cfg.delay, 6)) * 1e3)));
  }
  shut() {
    if (this.open = !1, !this.editing())
      try {
        sessionStorage.setItem(shutKey, "1");
      } catch {
      }
  }
  updated(changed) {
    changed.has("config") && this.kick();
    const live = this.open && flag(getConfig(this.config).show);
    document.documentElement.classList.toggle("nk-seal-lock", live), live ? window.addEventListener("keydown", this.onKey) : window.removeEventListener("keydown", this.onKey);
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), text = localizedString(cfg.text), image = String(cfg.image || "").trim(), filled = !!(title || text || image || localizedString(cfg.price)), show = flag(cfg.show), seal = localizedString(cfg.seal) || t({ ar: "موسم", en: "Season" });
    return html`
      ${filled ? nothing : html`<p class="nk-hint nk-seal-hint">${t({ ar: "أضف نص ختم العرض من الإعدادات", en: "Add the offer seal text in the settings" })}</p>`}
      ${show && filled ? html`<button type="button" class="nk-seal-pin" @click=${() => {
      this.open = !0;
    }}>${seal}</button>` : nothing}
      ${show && filled && this.open ? html`
        <div class="nk-seal-back" @click=${() => this.shut()}>
          <div class=${`nk-root nk-seal-mark ${schemeOf(cfg)}`} role="dialog" aria-modal="true" aria-label=${title || t({ ar: "عرض", en: "Offer" })} @click=${(e) => e.stopPropagation()}>
            <button type="button" class="nk-seal-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => this.shut()}>×</button>
            ${image ? html`<figure class="nk-seal-shot"><img src=${image} alt=${title} /></figure>` : nothing}
            ${localizedString(cfg.kicker) ? html`<p class="nk-seal-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${title ? html`<h2>${title}</h2>` : nothing}
            ${localizedString(cfg.weight) ? html`<p class="nk-seal-weight">${localizedString(cfg.weight)}</p>` : nothing}
            ${text ? html`<p class="nk-seal-text">${text}</p>` : nothing}
            ${localizedString(cfg.price) || localizedString(cfg.old_price) ? html`<p class="nk-seal-price">${localizedString(cfg.price) ? html`<b>${localizedString(cfg.price)}</b>` : nothing}${localizedString(cfg.old_price) ? html`<s>${localizedString(cfg.old_price)}</s>` : nothing}</p>` : nothing}
            <div @click=${(e) => {
      e.target.closest(".nk-btn") && this.shut();
    }}>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>
      ` : nothing}
    `;
  }
};
__name(_HarvestSeal, "HarvestSeal");
let HarvestSeal = _HarvestSeal;
__decorateClass([
  property({ type: Object })
], HarvestSeal.prototype, "config");
__decorateClass([
  state()
], HarvestSeal.prototype, "open");
typeof HarvestSeal < "u" && HarvestSeal.registerSallaComponent("salla-harvest-seal");
export {
  HarvestSeal as default
};
