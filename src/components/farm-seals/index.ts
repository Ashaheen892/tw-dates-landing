import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const octagon = "polygon(29.3% 0, 70.7% 0, 100% 29.3%, 100% 70.7%, 70.7% 100%, 29.3% 100%, 0 70.7%, 0 29.3%)";

const css = `
.nk-fs { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 28px 20px; }
.nk-fs-item { display: grid; justify-items: center; align-content: start; gap: 10px; width: 168px; text-align: center; color: inherit; }
.nk-fs-seal { display: grid; place-items: center; width: 132px; height: 132px; background: var(--accent); clip-path: ${octagon}; transition: transform .35s; }
.nk-fs-item:hover .nk-fs-seal { transform: translateY(-4px); }
.nk-fs-seal img, .nk-fs-letter { width: 116px; height: 116px; clip-path: ${octagon}; object-fit: cover; background: var(--card); }
.nk-fs-letter { display: grid; place-items: center; font-family: var(--font-main, inherit); font-size: 2rem; font-weight: 700; color: var(--accent); }
.nk-fs-item b { display: grid; align-items: end; min-height: 2.7em; font-family: var(--font-main, inherit); font-size: 1.05rem; line-height: 1.35; }
.nk-fs-item small { display: block; min-height: 1.2em; color: var(--muted); font-size: .8rem; }
@media (prefers-reduced-motion: reduce) {
  .nk-fs-seal { transition: none; }
}
`;

export default class FarmSeals extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-farm-seals", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<span class="nk-fs-seal">${row.logo ? html`<img src=${row.logo} alt=${row.name} loading=${lazyMode()} />` : html`<span class="nk-fs-letter" aria-hidden="true">${row.name.slice(0, 1)}</span>`}</span>${row.name ? html`<b>${row.name}</b>` : html`<b></b>`}${row.note ? html`<small>${row.note}</small>` : html`<small></small>`}`;
    return html`<section id="brands" class=${`nk-root nk-sec nk-dots ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="nk-fs">${items.map((row, at) => row.url
          ? html`<a class="nk-fs-item nk-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="nk-fs-item nk-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
