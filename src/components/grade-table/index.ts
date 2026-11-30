import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { flag, getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, linesOf, localDigits, rows } from "../../utils/ui.js";

const css = `
.nk-gt-scroll { overflow-x: auto; padding-bottom: 6px; }
.nk-gt { width: 100%; min-width: 620px; border-collapse: separate; border-spacing: 0; background: var(--card); border-radius: 24px; overflow: hidden; }
.nk-gt th, .nk-gt td { padding: 16px 18px; text-align: center; border-bottom: 1px dashed var(--line); }
.nk-gt thead th { background: var(--soft); font-family: var(--display); font-size: 1.1rem; vertical-align: bottom; }
.nk-gt thead th small { display: block; font-family: var(--sans); font-size: .76rem; color: var(--muted); font-weight: 400; }
.nk-gt tbody th { text-align: start; font-weight: 700; color: var(--ink-soft); white-space: nowrap; }
.nk-gt tr:last-child td, .nk-gt tr:last-child th { border-bottom: 0; }
.nk-gt .is-pick { background: color-mix(in srgb, var(--accent) 12%, var(--card)); }
.nk-gt thead .is-pick { background: var(--accent); color: #fff; }
.nk-gt thead .is-pick small { color: rgba(255,255,255,.85); }
.nk-gt-flag { display: inline-block; margin-bottom: 6px; padding: 3px 10px; border-radius: 999px; background: var(--ink); color: var(--page); font-family: var(--sans); font-size: .68rem; }
.nk-gt-price td { font-weight: 700; font-size: 1.1rem; }
.nk-gt-note { margin-top: 14px; color: var(--muted); font-size: .84rem; text-align: center; }
`;

export default class GradeTable extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-grade-table", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const labels = linesOf(cfg.rows);
    const grades = rows<Record<string, any>>(cfg, "grades")
      .map((row) => ({ name: localizedString(row.name), sub: localizedString(row.sub), values: linesOf(row.values), price: localizedString(row.price), pick: flag(row.pick), flag: localizedString(row.flag) }))
      .filter((row) => row.name);
    return html`<section id="grades" class=${`nk-root nk-sec nk-dots ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${grades.length && labels.length ? html`<div class="nk-gt-scroll nk-rev"><table class="nk-gt">
          <thead><tr><th scope="col"></th>${grades.map((g) => html`<th scope="col" class=${g.pick ? "is-pick" : ""}>${g.pick && g.flag ? html`<span class="nk-gt-flag">${g.flag}</span><br />` : nothing}${g.name}${g.sub ? html`<small>${g.sub}</small>` : nothing}</th>`)}</tr></thead>
          <tbody>
            ${labels.map((label, at) => html`<tr><th scope="row">${label}</th>${grades.map((g) => html`<td class=${g.pick ? "is-pick" : ""}>${localDigits(g.values[at] || "—")}</td>`)}</tr>`)}
            ${grades.some((g) => g.price) ? html`<tr class="nk-gt-price"><th scope="row">${localizedString(cfg.price_label)}</th>${grades.map((g) => html`<td class=${g.pick ? "is-pick" : ""}>${localDigits(g.price || "—")}</td>`)}</tr>` : nothing}
          </tbody>
        </table></div>` : emptyCopy()}
        ${localizedString(cfg.note) ? html`<p class="nk-gt-note">${localizedString(cfg.note)}</p>` : nothing}
      </div>
    </section>`;
  }
}
