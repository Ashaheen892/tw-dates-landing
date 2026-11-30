import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, priceText, rows } from "../../utils/ui.js";

const css = `
.nk-bt { display: grid; gap: clamp(22px, 3vw, 40px); padding: clamp(20px, 4vw, 44px); border-radius: 30px; background: var(--card); border: 2px dashed color-mix(in srgb, var(--accent) 40%, transparent); }
@container (min-width: 900px) { .nk-bt { grid-template-columns: 1fr 1fr; align-items: center; } }
.nk-bt-tiers { display: grid; gap: 10px; }
.nk-bt-tier { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 20px 20px 8px 8px; background: var(--page); transition: .3s; }
.nk-bt-tier b { font-family: var(--display); font-size: 1.15rem; }
.nk-bt-tier small { color: var(--muted); }
.nk-bt-tier em { font-style: normal; padding: 4px 12px; border-radius: 999px; background: var(--soft); font-weight: 700; color: var(--accent); }
.nk-bt-tier.on { background: var(--ink); color: var(--page); }
.nk-bt-tier.on small { color: color-mix(in srgb, var(--page) 70%, transparent); }
.nk-bt-tier.on em { background: var(--accent); color: var(--ink); }
.nk-bt-calc label { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 10px; }
.nk-bt-calc label output { color: var(--accent); font-size: 1.4rem; }
.nk-bt-calc input[type="range"] { width: 100%; accent-color: var(--accent); }
.nk-bt-lines { display: grid; gap: 8px; margin: 20px 0; }
.nk-bt-lines p { display: flex; justify-content: space-between; color: var(--muted); }
.nk-bt-lines p b { color: var(--ink); }
.nk-bt-lines p.big b { font-size: 1.6rem; color: var(--accent); }
.nk-bt-save { display: inline-block; margin-bottom: 14px; padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--accent-2) 18%, transparent); color: var(--accent-2); font-weight: 700; font-size: .86rem; }
`;

export default class BulkTiers extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private qty = 0;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-bulk-tiers", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const unit = numOf(cfg.unit_price);
    const max = Math.max(2, numOf(cfg.max_qty, 200));
    const tiers = rows<Record<string, any>>(cfg, "tiers")
      .map((row) => ({ name: localizedString(row.name), from: Math.max(1, numOf(row.from, 1)), off: Math.min(90, Math.max(0, numOf(row.off))) }))
      .filter((row) => row.name)
      .sort((a, b) => a.from - b.from);
    const qty = this.qty || Math.min(max, Math.max(1, numOf(cfg.start_qty, 10)));
    const tier = [...tiers].reverse().find((row) => qty >= row.from);
    const off = tier?.off || 0;
    const full = unit * qty;
    const total = full * (1 - off / 100);
    return html`<section id="bulk" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${tiers.length && unit > 0 ? html`<div class="nk-bt nk-rev">
          <div class="nk-bt-tiers">${tiers.map((row) => html`<div class=${`nk-bt-tier ${row === tier ? "on" : ""}`}><b>${row.name}</b><small>${t({ ar: "من", en: "From" })} ${localDigits(row.from)} ${localizedString(cfg.unit_name) || t({ ar: "صندوق", en: "boxes" })}</small><em>${row.off ? t({ ar: `خصم ${localDigits(row.off)}٪`, en: `${row.off}% off` }) : t({ ar: "السعر الأساسي", en: "Base price" })}</em></div>`)}</div>
          <div class="nk-bt-calc">
            <label for="nk-bt-qty"><span>${localizedString(cfg.qty_label) || t({ ar: "عدد الصناديق", en: "Number of boxes" })}</span><output>${localDigits(qty)}</output></label>
            <input id="nk-bt-qty" type="range" min="1" max=${max} .value=${String(qty)} @input=${(e: Event) => { this.qty = Number((e.target as HTMLInputElement).value); }} />
            <div class="nk-bt-lines">
              <p><span>${t({ ar: "سعر الصندوق", en: "Box price" })}</span><b>${priceText(unit)}</b></p>
              ${off ? html`<p><span>${t({ ar: "قبل الخصم", en: "Before discount" })}</span><b><s>${priceText(full)}</s></b></p>` : nothing}
              <p class="big"><span>${t({ ar: "الإجمالي", en: "Total" })}</span><b>${priceText(total)}</b></p>
            </div>
            ${off ? html`<span class="nk-bt-save">${t({ ar: "وفّرت", en: "You save" })} ${priceText(full - total)}</span>` : nothing}
            <div>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
