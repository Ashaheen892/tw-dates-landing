import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { localDigits, rows } from "../../utils/ui.js";

const css = `
.nk-ph-sec { position: relative; overflow: hidden; padding-block: clamp(40px, 6vw, 88px); }
.nk-ph-grid { position: relative; display: grid; gap: clamp(30px, 5vw, 60px); align-items: center; }
@container (min-width: 860px) { .nk-ph-grid { grid-template-columns: 1fr 1fr; } }
.nk-ph-badge { display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px 6px 6px; border-radius: 999px; background: var(--card); box-shadow: 0 8px 20px -14px rgba(58,36,20,.5); font-size: .84rem; font-weight: 700; }
html[dir="rtl"] .nk-ph-badge { padding: 6px 6px 6px 14px; }
.nk-ph-badge b { display: inline-grid; place-items: center; min-width: 30px; height: 30px; padding-inline: 8px; border-radius: 999px; background: var(--accent-2); color: #fff; font-size: .74rem; }
.nk-ph-title { font-family: var(--display); font-weight: 700; font-size: clamp(2.3rem, 6vw, 4.4rem); line-height: 1.12; margin: 18px 0 14px; }
.nk-ph-title em { font-style: normal; color: var(--accent); }
.nk-ph-text { color: var(--muted); max-width: 50ch; font-size: 1.02rem; }
.nk-ph-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; margin: 26px 0; }
.nk-ph-facts li { display: grid; gap: 2px; padding: 12px 14px; border-radius: 18px 18px 6px 6px; background: var(--soft); }
.nk-ph-facts b { font-size: 1.15rem; }
.nk-ph-facts small { color: var(--muted); font-size: .78rem; }
.nk-ph-cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; }
.nk-ph-price { display: grid; line-height: 1.2; }
.nk-ph-price b { font-size: 1.5rem; }
.nk-ph-price s { color: var(--muted); font-size: .9rem; }
.nk-ph-art { position: relative; width: min(100%, 470px); margin-inline: auto; padding-top: 22px; }
.nk-ph-sun { position: absolute; width: 46%; aspect-ratio: 1; top: 0; inset-inline-end: -6%; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--accent) 70%, #fff) 0 40%, color-mix(in srgb, var(--accent) 30%, transparent) 41% 60%, transparent 61%); animation: nk-ph-pulse 6s ease-in-out infinite; }
.nk-ph-frame { position: relative; aspect-ratio: 4/5; padding: 12px; background: var(--card); box-shadow: 0 30px 60px -36px rgba(58,36,20,.6); }
.nk-ph-frame > div { width: 100%; height: 100%; }
.nk-ph-frame img, .nk-ph-frame .nk-ph { width: 100%; height: 100%; object-fit: cover; }
.nk-ph-stamp { position: absolute; bottom: 8%; inset-inline-start: -6%; display: grid; place-items: center; width: 118px; aspect-ratio: 1; padding: 10px; text-align: center; clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); background: var(--ink); color: var(--page); font-size: .74rem; line-height: 1.3; }
.nk-ph-stamp b { display: block; font-family: var(--display); font-size: 1.3rem; color: var(--accent); }
.nk-ph-dunes { position: absolute; inset-inline: 0; bottom: 0; height: 90px; opacity: .5; pointer-events: none; }
@keyframes nk-ph-pulse { 50% { transform: scale(1.06); } }
`;

export default class PalmHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-palm-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const facts = rows<Record<string, any>>(cfg, "facts")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    const image = String(cfg.image || "").trim();
    const price = localizedString(cfg.price);
    return html`<section id="hero" class=${`nk-root nk-ph-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <svg class="nk-ph-dunes" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 C240 20 420 20 640 60 S1080 100 1440 40 V90 H0Z" fill="var(--soft)"/></svg>
      <div class="nk-wrap nk-ph-grid">
        <div class="nk-rev">
          ${localizedString(cfg.badge) ? html`<span class="nk-ph-badge">${localizedString(cfg.badge_tag) ? html`<b>${localizedString(cfg.badge_tag)}</b>` : nothing}${localizedString(cfg.badge)}</span>` : nothing}
          <h1 class="nk-ph-title">${localizedString(cfg.title)} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="nk-ph-text">${localizedString(cfg.text)}</p>` : nothing}
          ${facts.length ? html`<ul class="nk-ph-facts">${facts.map((row) => html`<li><b>${localDigits(row.value)}</b><small>${row.label}</small></li>`)}</ul>` : nothing}
          <div class="nk-ph-cta">
            ${renderCta(cfg.primary_label, String(cfg.primary_url || ""))}
            ${price ? html`<p class="nk-ph-price"><b>${localDigits(price)}</b>${localizedString(cfg.old_price) ? html`<s>${localDigits(localizedString(cfg.old_price))}</s>` : nothing}</p>` : nothing}
          </div>
        </div>
        <div class="nk-ph-art nk-rev" style="--i:2">
          <span class="nk-ph-sun" aria-hidden="true"></span>
          <figure class="nk-ph-frame nk-arch"><div class="nk-arch">${image ? html`<img src=${image} alt=${localizedString(cfg.image_alt) || localizedString(cfg.title)} />` : html`<span class="nk-ph"></span>`}</div></figure>
          ${localizedString(cfg.stamp_value) ? html`<p class="nk-ph-stamp"><span><b>${localDigits(localizedString(cfg.stamp_value))}</b>${localizedString(cfg.stamp_label)}</span></p>` : nothing}
        </div>
      </div>
    </section>`;
  }
}
