import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.nk-fs { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; }
.nk-fs-item { display: grid; justify-items: center; gap: 8px; width: 150px; text-align: center; }
.nk-fs-seal { position: relative; display: grid; place-items: center; width: 128px; aspect-ratio: 1; clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); background: var(--accent); padding: 4px; transition: transform .4s; }
.nk-fs-item:hover .nk-fs-seal { transform: rotate(22.5deg); }
.nk-fs-seal > * { width: 100%; height: 100%; clip-path: inherit; object-fit: cover; background: var(--card); }
.nk-fs-seal span { display: grid; place-items: center; font-family: var(--display); font-size: 2rem; color: var(--accent); }
.nk-fs-item b { font-family: var(--display); font-size: 1.05rem; }
.nk-fs-item small { color: var(--muted); font-size: .8rem; }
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
    const inner = (row: (typeof items)[number]) => html`<span class="nk-fs-seal">${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</span>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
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
