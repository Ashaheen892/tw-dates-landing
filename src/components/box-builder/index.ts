import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, numOf, priceText, rows } from "../../utils/ui.js";

const css = `
.nk-bb { display: grid; gap: clamp(22px, 3vw, 40px); align-items: start; }
@container (min-width: 900px) { .nk-bb { grid-template-columns: 1.25fr .75fr; } }
.nk-bb-step { padding: clamp(18px, 3vw, 28px); border-radius: 26px; background: var(--card); }
.nk-bb-step + .nk-bb-step { margin-top: 16px; }
.nk-bb-step h3 { display: flex; align-items: center; gap: 10px; font-family: var(--display); font-size: 1.25rem; margin-bottom: 14px; }
.nk-bb-step h3 span { display: inline-grid; place-items: center; width: 30px; height: 34px; border-radius: 16px 16px 6px 6px; background: var(--accent); color: #fff; font-family: var(--sans); font-size: .85rem; }
.nk-bb-sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
.nk-bb-size { display: grid; justify-items: center; gap: 4px; padding: 16px 10px; border: 2px solid var(--line); border-radius: 26px 26px 10px 10px; background: var(--page); color: var(--ink); cursor: pointer; text-align: center; }
.nk-bb-size i { width: calc(30px + var(--k) * 10px); height: 22px; border-radius: 6px; background: linear-gradient(180deg, var(--accent), color-mix(in srgb, var(--accent) 55%, var(--ink))); }
.nk-bb-size b { font-size: 1.02rem; }
.nk-bb-size small { color: var(--muted); }
.nk-bb-size[aria-pressed="true"] { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--page)); }
.nk-bb-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.nk-bb-chip { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 16px; border: 1px dashed var(--line); border-radius: 999px; background: var(--page); color: var(--ink); cursor: pointer; }
.nk-bb-chip[aria-pressed="true"] { border-style: solid; border-color: var(--accent-2); background: color-mix(in srgb, var(--accent-2) 14%, var(--page)); }
.nk-bb-chip[aria-pressed="true"]::before { content: "✓"; color: var(--accent-2); font-weight: 700; }
.nk-bb-chip small { color: var(--muted); }
.nk-bb-sum { position: sticky; top: 90px; padding: clamp(20px, 3vw, 28px); border-radius: 26px; background: var(--ink); color: var(--page); }
.nk-bb-sum h3 { font-family: var(--display); font-size: 1.3rem; margin-bottom: 14px; }
.nk-bb-sum ul { display: grid; gap: 10px; padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px dashed color-mix(in srgb, var(--page) 30%, transparent); }
.nk-bb-sum li { display: flex; justify-content: space-between; gap: 12px; font-size: .9rem; }
.nk-bb-sum li span:last-child { color: var(--accent); white-space: nowrap; }
.nk-bb-total { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 16px; }
.nk-bb-total b { font-size: 1.7rem; color: var(--accent); }
.nk-bb-sum .nk-btn { width: 100%; }
.nk-bb-sum small { display: block; margin-top: 12px; color: color-mix(in srgb, var(--page) 70%, transparent); font-size: .78rem; text-align: center; }
`;

type Pick = { name: string; price: number; note: string };

export default class BoxBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private size = 1;
  @state() private fills = new Set<number>([0]);
  @state() private extras = new Set<number>();
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-box-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  private list(cfg: Record<string, any>, key: string): Pick[] {
    return rows<Record<string, any>>(cfg, key)
      .map((row) => ({ name: localizedString(row.name), price: numOf(row.price), note: localizedString(row.note) }))
      .filter((row) => row.name);
  }

  private toggle(which: "fills" | "extras", at: number, max = 99) {
    const next = new Set(this[which]);
    if (next.has(at)) next.delete(at);
    else if (next.size < max) next.add(at);
    this[which] = next;
  }

  render() {
    const cfg = getConfig(this.config);
    const sizes = this.list(cfg, "sizes");
    const fills = this.list(cfg, "fills");
    const extras = this.list(cfg, "extras");
    const size = sizes[Math.min(this.size, Math.max(0, sizes.length - 1))];
    const maxFill = Math.max(1, numOf(cfg.max_fills, 3));
    const chosenFills = fills.filter((_, at) => this.fills.has(at));
    const chosenExtras = extras.filter((_, at) => this.extras.has(at));
    const total = (size?.price || 0) + [...chosenFills, ...chosenExtras].reduce((sum, row) => sum + row.price, 0);
    const plus = (n: number) => (n > 0 ? `+ ${priceText(n)}` : t({ ar: "ضمن السعر", en: "Included" }));
    return html`<section id="box" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${size ? html`<div class="nk-bb">
          <div class="nk-rev">
            <div class="nk-bb-step">
              <h3><span>1</span>${localizedString(cfg.step1) || t({ ar: "حجم الصندوق", en: "Box size" })}</h3>
              <div class="nk-bb-sizes">${sizes.map((row, at) => html`<button type="button" class="nk-bb-size" style=${`--k:${at}`} aria-pressed=${row === size ? "true" : "false"} @click=${() => { this.size = at; }}><i aria-hidden="true"></i><b>${row.name}</b><span>${priceText(row.price)}</span>${row.note ? html`<small>${row.note}</small>` : nothing}</button>`)}</div>
            </div>
            ${fills.length ? html`<div class="nk-bb-step">
              <h3><span>2</span>${localizedString(cfg.step2) || t({ ar: "الأصناف", en: "Varieties" })}</h3>
              <div class="nk-bb-chips">${fills.map((row, at) => html`<button type="button" class="nk-bb-chip" aria-pressed=${this.fills.has(at) ? "true" : "false"} @click=${() => this.toggle("fills", at, maxFill)}>${row.name}<small>${plus(row.price)}</small></button>`)}</div>
            </div>` : nothing}
            ${extras.length ? html`<div class="nk-bb-step">
              <h3><span>3</span>${localizedString(cfg.step3) || t({ ar: "إضافات", en: "Extras" })}</h3>
              <div class="nk-bb-chips">${extras.map((row, at) => html`<button type="button" class="nk-bb-chip" aria-pressed=${this.extras.has(at) ? "true" : "false"} @click=${() => this.toggle("extras", at)}>${row.name}<small>${plus(row.price)}</small></button>`)}</div>
            </div>` : nothing}
          </div>
          <aside class="nk-bb-sum nk-rev" style="--i:1" aria-live="polite">
            <h3>${localizedString(cfg.summary_title) || t({ ar: "صندوقك", en: "Your box" })}</h3>
            <ul>
              <li><span>${size.name}</span><span>${priceText(size.price)}</span></li>
              ${chosenFills.map((row) => html`<li><span>${row.name}</span><span>${row.price ? priceText(row.price) : "✓"}</span></li>`)}
              ${chosenExtras.map((row) => html`<li><span>${row.name}</span><span>${priceText(row.price)}</span></li>`)}
            </ul>
            <p class="nk-bb-total"><span>${t({ ar: "الإجمالي", en: "Total" })}</span><b>${priceText(total)}</b></p>
            ${renderCta(cfg.button, String(cfg.url || ""))}
            ${localizedString(cfg.note) ? html`<small>${localizedString(cfg.note)}</small>` : nothing}
          </aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
