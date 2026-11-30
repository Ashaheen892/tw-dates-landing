import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { flag, getConfig, localizedString } from "../../utils/config.js";
import { countUp } from "../../utils/count.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.nk-pt { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; }
.nk-pt-item { position: relative; display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 220px; padding: 46px 14px 26px; border-radius: 999px 999px 18px 18px; background: var(--ink); color: var(--page); text-align: center; overflow: hidden; }
.nk-pt-item::before { content: ""; position: absolute; inset: 8px; border-radius: inherit; border: 1px dashed color-mix(in srgb, var(--accent) 60%, transparent); pointer-events: none; }
.nk-pt-item b { font-family: var(--display); font-size: clamp(2rem, 4vw, 2.8rem); line-height: 1; color: var(--accent); }
.nk-pt-item span { font-size: .88rem; color: color-mix(in srgb, var(--page) 80%, transparent); max-width: 16ch; }
`;

export default class PalmTally extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-palm-tally", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".nk-pt-item b");
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="nk-pt">${items.map((row, at) => html`<article class="nk-pt-item nk-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
