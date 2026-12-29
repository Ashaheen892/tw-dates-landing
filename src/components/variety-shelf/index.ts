import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, rows } from "../../utils/ui.js";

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
`;

export default class VarietyShelf extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private active = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-variety-shelf", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const labels = [localizedString(cfg.bar1) || t({ ar: "الحلاوة", en: "Sweetness" }), localizedString(cfg.bar2) || t({ ar: "الطراوة", en: "Softness" }), localizedString(cfg.bar3) || t({ ar: "الحجم", en: "Size" })];
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({
        name: localizedString(row.name), origin: localizedString(row.origin), text: localizedString(row.text), image: String(row.image || "").trim(),
        bars: [numOf(row.sweet), numOf(row.soft), numOf(row.size)].map((n) => Math.min(100, Math.max(0, n))),
        price: localizedString(row.price), button: row.button, url: String(row.url || ""),
      }))
      .filter((row) => row.name);
    const item = items[Math.min(this.active, Math.max(0, items.length - 1))];
    return html`<section id="varieties" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${item ? html`
          <div class="nk-vs-tabs" role="tablist">${items.map((row, at) => html`<button type="button" role="tab" aria-selected=${row === item ? "true" : "false"} @click=${() => { this.active = at; }}>${row.name}</button>`)}</div>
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
}
