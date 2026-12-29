import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, localDigits, numOf, rows } from "../../utils/ui.js";

const css = `.nk-sh { position: relative; overflow: hidden; padding-block: clamp(44px, 6vw, 84px); }
.nk-sh-in { display: grid; gap: clamp(28px, 4vw, 48px); }
.nk-sh-top { display: grid; gap: 14px; justify-items: center; text-align: center; max-width: 800px; margin-inline: auto; }
.nk-sh-top .nk-kicker { margin: 0; }
.nk-sh-title { text-wrap: balance; font-family: var(--display); font-weight: 700; font-size: clamp(2.3rem, 6vw, 4.4rem); line-height: 1.2; }
.nk-sh-title em { font-style: normal; color: var(--accent-2); }
.nk-sh-text { color: var(--muted); max-width: 54ch; }
.nk-sh-buy { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 12px 20px; }
.nk-sh-buy strong { font-size: 1.5rem; }
.nk-sh-arches { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: clamp(8px, 2vw, 24px); align-items: end; max-width: 980px; margin-inline: auto; width: 100%; }
.nk-sh-arches figure { display: grid; gap: 10px; text-align: center; }
.nk-sh-arches figure > div { aspect-ratio: 4 / 5; border: 6px solid var(--card); border-radius: 999px 999px 14px 14px; overflow: hidden; background: var(--soft); box-shadow: 0 24px 44px -30px rgba(58, 36, 20, .7); }
.nk-sh-arches img, .nk-sh-arches .nk-ph { width: 100%; height: 100%; object-fit: cover; }
.nk-sh-arches figcaption { font-weight: 700; font-size: clamp(.82rem, 1.6vw, 1rem); }
.nk-sh-year { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); border-radius: 22px 22px 8px 8px; overflow: hidden; background: var(--card); }
.nk-sh-year li { display: grid; gap: 2px; padding: 18px 20px; border-top: 6px solid var(--soft-2); }
.nk-sh-year li.is-now { border-top-color: var(--accent-2); background: var(--soft); }
.nk-sh-year small { color: var(--muted); }
.nk-sh-year b { font-size: 1.1rem; }`;

export default class SeasonHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-season-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = localizedString(cfg.price);
    const arches = rows<Record<string, any>>(cfg, "arches").map((row) => ({ name: localizedString(row.name), image: row.image })).slice(0, 3);
    const now = numOf(cfg.now);
    const stages = rows<Record<string, any>>(cfg, "stages")
      .map((row) => ({ month: localizedString(row.month), name: localizedString(row.name), note: localizedString(row.note) }))
      .filter((row) => row.name);
    return html`<section class=${`nk-root nk-sh nk-dots ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap nk-sh-in">
        <div class="nk-sh-top nk-rev">
          ${localizedString(cfg.kicker) ? html`<p class="nk-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="nk-sh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="nk-sh-text">${localizedString(cfg.text)}</p>` : nothing}
          <div class="nk-sh-buy">${renderCta(cfg.button, String(cfg.url || ""))}${price ? html`<strong>${localDigits(price)}</strong>` : nothing}</div>
        </div>
        ${arches.length ? html`<div class="nk-sh-arches nk-rev" style="--i:1">${arches.map((row) => html`<figure><div>${img(row.image, row.name)}</div>${row.name ? html`<figcaption>${row.name}</figcaption>` : nothing}</figure>`)}</div>` : nothing}
        ${stages.length ? html`<ol class="nk-sh-year nk-rev" style="--i:2">${stages.map((row, i) => html`<li class=${i + 1 === now ? "is-now" : ""}><small>${row.month}</small><b>${row.name}</b>${row.note ? html`<small>${row.note}</small>` : nothing}</li>`)}</ol>` : nothing}
      </div>
    </section>`;
  }
}
