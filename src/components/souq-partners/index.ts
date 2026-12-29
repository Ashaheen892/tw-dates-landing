import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, linkHref, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.nk-sq { max-width: 880px; margin-inline: auto; padding: clamp(20px, 4vw, 40px); border-radius: 40px 40px 14px 14px; background: var(--card); }
.nk-sq-list { display: grid; gap: 4px; }
@container (min-width: 760px) { .nk-sq-list { grid-template-columns: 1fr 1fr; column-gap: 36px; } }
.nk-sq-row { display: flex; align-items: center; gap: 12px; padding: 12px 0; }
.nk-sq-row img { width: 46px; height: 46px; object-fit: contain; border-radius: 12px; background: var(--page); }
.nk-sq-row b { white-space: nowrap; }
.nk-sq-row i { flex: 1; min-width: 20px; border-bottom: 2px dotted color-mix(in srgb, var(--accent) 55%, transparent); transform: translateY(-4px); }
.nk-sq-row small { color: var(--accent-2); font-weight: 700; white-space: nowrap; }
.nk-sq-text { margin-top: 18px; color: var(--muted); text-align: center; }
`;

export default class SouqPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-souq-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt="" loading=${lazyMode()} />` : nothing}<b>${row.name}</b><i aria-hidden="true"></i>${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading({ kicker: cfg.kicker, title: cfg.title })}
        ${items.length ? html`<div class="nk-sq nk-rev">
          <div class="nk-sq-list">${items.map((row) => row.url ? html`<a class="nk-sq-row" href=${row.url}>${inner(row)}</a>` : html`<div class="nk-sq-row">${inner(row)}</div>`)}</div>
          ${localizedString(cfg.text) ? html`<p class="nk-sq-text">${localizedString(cfg.text)}</p>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
