import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, localDigits, numOf, rows } from "../../utils/ui.js";

const css = `
.nk-mn-top { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 26px; margin-bottom: 26px; }
.nk-mn-top div { display: grid; justify-items: center; }
.nk-mn-top b { font-family: var(--display); font-size: 2.2rem; color: var(--accent); line-height: 1; }
.nk-mn-top small { color: var(--muted); }
.nk-mn-rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(270px, 1fr); gap: 16px; overflow-x: auto; padding: 6px 2px 18px; scroll-snap-type: x mandatory; }
@container (min-width: 1000px) { .nk-mn-rail { grid-auto-columns: calc((100% - 32px) / 3); } }
.nk-mn-card { position: relative; scroll-snap-align: start; display: grid; gap: 12px; align-content: start; padding: 28px 22px 20px; border-radius: 26px 26px 10px 10px; background: var(--card); border: 1px dashed color-mix(in srgb, var(--accent) 45%, transparent); }
.nk-mn-card::before { content: "”"; position: absolute; top: -6px; inset-inline-end: 18px; font-family: var(--display); font-size: 4.6rem; line-height: 1; color: color-mix(in srgb, var(--accent) 40%, transparent); }
.nk-mn-stars { color: var(--accent); letter-spacing: .1em; }
.nk-mn-card blockquote { margin: 0; }
.nk-mn-card footer { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding-top: 12px; border-top: 1px dashed var(--line); font-size: .86rem; }
.nk-mn-card footer small { color: var(--muted); }
.nk-mn-tag { padding: 3px 10px; border-radius: 999px; background: color-mix(in srgb, var(--accent-2) 16%, transparent); color: var(--accent-2); font-size: .74rem; font-weight: 700; }
`;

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

  render() {
    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text), tag: localizedString(row.tag), stars: Math.min(5, Math.max(1, numOf(row.stars, 5))) }))
      .filter((row) => row.text);
    const stats = rows<Record<string, any>>(cfg, "summary")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="reviews" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${stats.length ? html`<div class="nk-mn-top">${stats.map((row) => html`<div><b>${localDigits(row.value)}</b><small>${row.label}</small></div>`)}</div>` : nothing}
        ${items.length ? html`<div class="nk-mn-rail" tabindex="0">${items.map((row, at) => html`<article class="nk-mn-card nk-rev" style=${`--i:${at % 3}`}>
          <span class="nk-mn-stars" aria-label=${`${row.stars}/5`}>${"★".repeat(row.stars)}${"☆".repeat(5 - row.stars)}</span>
          <blockquote>${row.text}</blockquote>
          <footer><span><b>${row.name}</b>${row.city ? html` · <small>${row.city}</small>` : nothing}</span>${row.tag ? html`<span class="nk-mn-tag">${row.tag}</span>` : nothing}</footer>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
