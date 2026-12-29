import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, rows } from "../../utils/ui.js";

const css = `
.nk-hp { position: relative; display: grid; gap: 22px; counter-reset: nk-hp; }
@container (min-width: 820px) { .nk-hp { grid-template-columns: repeat(var(--n), 1fr); } }
@container (min-width: 820px) { .nk-hp::before { content: ""; position: absolute; inset-inline: 6%; top: 46px; border-top: 2px dashed color-mix(in srgb, var(--accent) 55%, transparent); } }
.nk-hp-step { position: relative; display: grid; justify-items: center; gap: 10px; text-align: center; }
.nk-hp-step figure { position: relative; width: 92px; height: 92px; border-radius: 50%; overflow: hidden; border: 4px solid var(--page); box-shadow: 0 0 0 2px var(--accent); background: var(--soft); }
.nk-hp-step figure img { width: 100%; height: 100%; object-fit: cover; }
.nk-hp-step figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 1.8rem; color: var(--accent); }
.nk-hp-month { padding: 4px 12px; border-radius: 999px; background: var(--accent-2); color: #fff; font-size: .74rem; font-weight: 700; }
.nk-hp-step h3 { font-family: var(--display); font-size: 1.2rem; }
.nk-hp-step p { color: var(--muted); font-size: .9rem; max-width: 30ch; }
`;

export default class HarvestPath extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-harvest-path", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const steps = rows<Record<string, any>>(cfg, "steps")
      .map((row) => ({ title: localizedString(row.title), when: localizedString(row.when), text: localizedString(row.text), image: String(row.image || "").trim() }))
      .filter((row) => row.title);
    return html`<section id="harvest" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${steps.length ? html`<ol class="nk-hp" style=${`--n:${steps.length}`}>${steps.map((row, at) => html`<li class="nk-hp-step nk-rev" style=${`--i:${at}`}>
          <figure>${row.image ? html`<img src=${row.image} alt=${row.title} loading=${lazyMode()} />` : html`<span>${localDigits(at + 1)}</span>`}</figure>
          ${row.when ? html`<span class="nk-hp-month">${row.when}</span>` : nothing}
          <h3>${row.title}</h3>
          ${row.text ? html`<p>${row.text}</p>` : nothing}
        </li>`)}</ol>` : emptyCopy()}
      </div>
    </section>`;
  }
}
