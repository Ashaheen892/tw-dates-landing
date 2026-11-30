import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const css = `
.nk-df { display: grid; gap: clamp(22px, 3vw, 40px); }
@container (min-width: 900px) { .nk-df { grid-template-columns: .8fr 1.2fr; align-items: start; } }
.nk-df-qs { display: grid; gap: 8px; }
.nk-df-qs button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 12px 16px; border: 0; border-radius: 22px 22px 8px 8px; background: var(--card); color: var(--ink); text-align: start; font-weight: 700; cursor: pointer; }
.nk-df-qs button::before { content: ""; flex: none; width: 10px; height: 10px; border: 2px solid var(--accent); border-radius: 50%; }
.nk-df-qs button[aria-selected="true"] { background: var(--ink); color: var(--page); }
.nk-df-qs button[aria-selected="true"]::before { background: var(--accent); }
.nk-df-a { position: sticky; top: 90px; padding: clamp(22px, 3vw, 34px); border-radius: 32px 32px 12px 12px; background: var(--soft); }
.nk-df-a h3 { font-family: var(--display); font-size: clamp(1.3rem, 2.6vw, 1.8rem); line-height: 1.3; margin-bottom: 12px; }
.nk-df-a p { color: var(--ink-soft); }
`;

export default class DateFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-date-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    const item = items[Math.min(this.open, Math.max(0, items.length - 1))];
    return html`<section id="faq" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="nk-df">
          <div class="nk-df-qs nk-rev" role="tablist">${items.map((row, at) => html`<button type="button" role="tab" aria-selected=${row === item ? "true" : "false"} @click=${() => { this.open = at; }}>${row.q}</button>`)}</div>
          <div class="nk-df-a nk-rev" style="--i:1" role="tabpanel" aria-live="polite"><h3>${item.q}</h3>${item.a ? html`<p>${item.a}</p>` : nothing}</div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
