import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { numOf } from "../../utils/ui.js";

const octagon = "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)";

const css = `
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
`;

const shutKey = "nk-harvest-seal-shut";

export default class HarvestSeal extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  private stop = () => {};
  private wait = 0;
  private started = false;
  private onKey = (e: KeyboardEvent) => { if (e.key === "Escape") this.shut(); };

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("nk-seal-host");
    this.stop = mount(this, "nk-harvest-seal", css);
    this.kick();
  }

  disconnectedCallback() {
    this.stop();
    window.clearTimeout(this.wait);
    window.removeEventListener("keydown", this.onKey);
    document.documentElement.classList.remove("nk-seal-lock");
    super.disconnectedCallback();
  }

  private kick() {
    if (this.started || !Object.keys(getConfig(this.config)).length) return;
    this.started = true;
    this.arm();
  }

  private editing() { return document.documentElement.dataset.lpEditing !== "0"; }

  private remembered() {
    try { return sessionStorage.getItem(shutKey) === "1"; } catch { return false; }
  }

  private arm() {
    const cfg = getConfig(this.config);
    if (!flag(cfg.show)) return;
    if (this.editing()) return; // the small seal opens it, so it never covers the page while previewing
    if (flag(cfg.once) && this.remembered()) return;
    this.wait = window.setTimeout(() => { this.open = true; }, Math.max(0, numOf(cfg.delay, 6)) * 1000);
  }

  private shut() {
    this.open = false;
    if (!this.editing()) {
      try { sessionStorage.setItem(shutKey, "1"); } catch { /* private mode */ }
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("config")) this.kick();
    const live = this.open && flag(getConfig(this.config).show);
    document.documentElement.classList.toggle("nk-seal-lock", live);
    if (live) window.addEventListener("keydown", this.onKey);
    else window.removeEventListener("keydown", this.onKey);
  }

  render() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const text = localizedString(cfg.text);
    const image = String(cfg.image || "").trim();
    const filled = Boolean(title || text || image || localizedString(cfg.price));
    const show = flag(cfg.show);
    const seal = localizedString(cfg.seal) || t({ ar: "موسم", en: "Season" });
    return html`
      ${!filled ? html`<p class="nk-hint nk-seal-hint">${t({ ar: "أضف نص ختم العرض من الإعدادات", en: "Add the offer seal text in the settings" })}</p>` : nothing}
      ${show && filled ? html`<button type="button" class="nk-seal-pin" @click=${() => { this.open = true; }}>${seal}</button>` : nothing}
      ${show && filled && this.open ? html`
        <div class="nk-seal-back" @click=${() => this.shut()}>
          <div class=${`nk-root nk-seal-mark ${schemeOf(cfg)}`} role="dialog" aria-modal="true" aria-label=${title || t({ ar: "عرض", en: "Offer" })} @click=${(e: Event) => e.stopPropagation()}>
            <button type="button" class="nk-seal-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => this.shut()}>×</button>
            ${image ? html`<figure class="nk-seal-shot"><img src=${image} alt=${title} /></figure>` : nothing}
            ${localizedString(cfg.kicker) ? html`<p class="nk-seal-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${title ? html`<h2>${title}</h2>` : nothing}
            ${localizedString(cfg.weight) ? html`<p class="nk-seal-weight">${localizedString(cfg.weight)}</p>` : nothing}
            ${text ? html`<p class="nk-seal-text">${text}</p>` : nothing}
            ${localizedString(cfg.price) || localizedString(cfg.old_price) ? html`<p class="nk-seal-price">${localizedString(cfg.price) ? html`<b>${localizedString(cfg.price)}</b>` : nothing}${localizedString(cfg.old_price) ? html`<s>${localizedString(cfg.old_price)}</s>` : nothing}</p>` : nothing}
            <div @click=${(e: Event) => { if ((e.target as HTMLElement).closest(".nk-btn")) this.shut(); }}>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>
      ` : nothing}
    `;
  }
}
