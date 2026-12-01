import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, rows } from "../../utils/ui.js";

const css = `
.nk-mn-top { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 26px; margin-bottom: 26px; }
.nk-mn-top div { display: grid; justify-items: center; }
.nk-mn-top b { font-family: var(--display); font-size: 2.2rem; color: var(--accent); line-height: 1; }
.nk-mn-top small { color: var(--muted); }
.nk-mn { min-width: 0; }
.nk-mn-stage { display: grid; grid-template-columns: 46px minmax(0, 1fr) 46px; align-items: center; gap: 14px; }
.nk-mn-nav { width: 46px; height: 46px; display: grid; place-items: center; padding: 0; border: 0; background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fffaf2); cursor: pointer; clip-path: polygon(29.3% 0, 70.7% 0, 100% 29.3%, 100% 70.7%, 70.7% 100%, 29.3% 100%, 0 70.7%, 0 29.3%); }
.nk-mn-nav svg { width: 16px; height: 16px; display: block; }
.nk-mn-nav.prev svg { transform: scaleX(-1); }
[dir="rtl"] .nk-mn-nav.prev svg { transform: none; }
[dir="rtl"] .nk-mn-nav.next svg { transform: scaleX(-1); }
.nk-mn-rail { display: flex; gap: 16px; width: 100%; min-width: 0; overflow-x: auto; padding-bottom: 4px; scroll-snap-type: x mandatory; scrollbar-width: none; }
.nk-mn-rail::-webkit-scrollbar { display: none; height: 0; }
.nk-mn-card { position: relative; flex: 0 0 100%; scroll-snap-align: start; display: grid; gap: 12px; align-content: start; min-width: 0; padding: 28px 22px 20px; border-radius: 26px 26px 10px 10px; background: var(--card); border: 1px dashed color-mix(in srgb, var(--accent) 45%, transparent); }
@container (min-width: 680px) { .nk-mn-card { flex-basis: calc((100% - 16px) / 2); } }
@container (min-width: 980px) { .nk-mn-card { flex-basis: calc((100% - 32px) / 3); } }
.nk-mn-card::before { content: "”"; position: absolute; top: -6px; inset-inline-end: 18px; font-family: var(--display); font-size: 4.6rem; line-height: 1; color: color-mix(in srgb, var(--accent) 40%, transparent); }
.nk-mn-stars { color: var(--accent); letter-spacing: .1em; }
.nk-mn-card blockquote { margin: 0; }
.nk-mn-card footer { display: flex; justify-content: space-between; align-items: end; gap: 10px; margin-top: auto; padding-top: 12px; border-top: 1px dashed var(--line); font-size: .86rem; }
.nk-mn-who { display: grid; gap: 2px; }
.nk-mn-card footer small { color: var(--muted); }
.nk-mn-tag { padding: 3px 10px; border-radius: 999px; background: color-mix(in srgb, var(--accent-2) 16%, transparent); color: var(--accent-2); font-size: .74rem; font-weight: 700; }
`;

const chevron = html`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 3.2 10.4 8 5.6 12.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>`;

export default class MajlisNotes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-majlis-notes", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  private shift(dir: number) {
    const rail = this.querySelector(".nk-mn-rail") as HTMLElement | null;
    const card = rail?.querySelector(".nk-mn-card") as HTMLElement | null;
    if (!rail || !card) return;
    const rtl = getComputedStyle(rail).direction === "rtl";
    const step = card.getBoundingClientRect().width + 16;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: (rtl ? -dir : dir) * step, behavior: reduce ? "auto" : "smooth" });
  }

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text), tag: localizedString(row.tag), stars: Math.min(5, Math.max(1, numOf(row.stars, 5))) }))
      .filter((row) => row.text);
    const stats = rows<Record<string, any>>(cfg, "summary")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="reviews" class=${`nk-root nk-sec nk-mn ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${stats.length ? html`<div class="nk-mn-top">${stats.map((row) => html`<div><b>${localDigits(row.value)}</b><small>${row.label}</small></div>`)}</div>` : nothing}
        ${items.length ? html`<div class="nk-mn-stage">
          ${items.length > 1 ? html`<button type="button" class="nk-mn-nav prev" aria-label=${t({ ar: "السابق", en: "Previous" })} @click=${() => this.shift(-1)}>${chevron}</button>` : html`<span></span>`}
          <div class="nk-mn-rail">${items.map((row, at) => html`<article class="nk-mn-card nk-rev" style=${`--i:${at % 3}`}>
          <span class="nk-mn-stars" aria-label=${`${row.stars}/5`}>${"★".repeat(row.stars)}${"☆".repeat(5 - row.stars)}</span>
          <blockquote>${row.text}</blockquote>
          <footer><span class="nk-mn-who"><b>${row.name}</b>${row.city ? html`<small>${row.city}</small>` : nothing}</span>${row.tag ? html`<span class="nk-mn-tag">${row.tag}</span>` : nothing}</footer>
        </article>`)}</div>
          ${items.length > 1 ? html`<button type="button" class="nk-mn-nav next" aria-label=${t({ ar: "التالي", en: "Next" })} @click=${() => this.shift(1)}>${chevron}</button>` : html`<span></span>`}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
