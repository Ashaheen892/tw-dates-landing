import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { contactActions } from "../../utils/contact.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";

const css = `
.nk-pc { display: grid; gap: 26px; align-items: center; padding: clamp(26px, 5vw, 56px); border-radius: 46px 46px 16px 16px; background: var(--accent); color: var(--ink); }
@container (min-width: 880px) { .nk-pc { grid-template-columns: 1fr 1fr; } }
.nk-pc .nk-kicker { color: var(--ink); }
.nk-pc h2 { font-family: var(--display); font-size: clamp(1.8rem, 4vw, 2.8rem); line-height: 1.2; margin-bottom: 10px; }
.nk-pc-text { color: color-mix(in srgb, var(--ink) 80%, transparent); }
.nk-pc-hours { margin-top: 12px; font-weight: 700; font-size: .88rem; }
.nk-pc-acts { display: grid; gap: 10px; }
.nk-pc-acts a { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 14px; padding: 12px 18px; border-radius: 24px 24px 8px 8px; background: var(--page); color: var(--ink); transition: transform .3s; }
.nk-pc-acts a:hover { transform: translateY(-3px); }
.nk-pc-acts i { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: var(--ink); color: var(--page); font-style: normal; font-size: 1.05rem; }
.nk-pc-acts small { display: block; color: var(--muted); font-size: .76rem; }
.nk-pc-acts b { overflow-wrap: anywhere; }
`;

const GLYPH = { tel: "☏", wa: "✆", mail: "✉" } as const;

export default class PalmContact extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-palm-contact", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        <div class="nk-pc nk-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="nk-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2>${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="nk-pc-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="nk-pc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="nk-pc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><i aria-hidden="true">${GLYPH[item.kind]}</i><span><small>${item.kicker}</small><b>${item.value}</b></span></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
