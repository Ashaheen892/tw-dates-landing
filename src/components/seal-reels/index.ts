import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy, heading, rows } from "../../utils/ui.js";

const octagon = "polygon(29.3% 0, 70.7% 0, 100% 29.3%, 100% 70.7%, 70.7% 100%, 29.3% 100%, 0 70.7%, 0 29.3%)";

const css = `
.nk-sr { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 28px 22px; }
.nk-sr-item { display: grid; justify-items: center; gap: 10px; width: 210px; text-align: center; }
.nk-sr-seal { width: 196px; height: 196px; padding: 0; border: 0; display: grid; place-items: center; background: var(--accent, #c4802f); cursor: pointer; clip-path: ${octagon}; }
.nk-sr-seal video, .nk-sr-seal img { width: 172px; height: 172px; object-fit: cover; clip-path: ${octagon}; background: var(--card, #fffaf2); }
.nk-sr-item.is-on .nk-sr-seal { transform: scale(1.05); }
.nk-sr-item b { min-height: 2.6em; font-family: var(--font-main, inherit); line-height: 1.3; }
.nk-sr-item small { color: var(--muted); }
`;

type Clip = { title: string; caption: string; poster: string; video: string };

export default class SealReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private at = -1;
  private stop = () => {};

  protected createRenderRoot() { return this; }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "nk-seal-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  updated() {
    this.querySelectorAll("video").forEach((node) => {
      const video = node as HTMLVideoElement;
      if (video.dataset.on === "1") {
        video.muted = false;
        video.play().catch(() => { video.muted = true; video.play().catch(() => {}); });
      } else {
        video.pause();
        video.muted = true;
      }
    });
  }

  private clips(): Clip[] {
    return rows<Record<string, any>>(getConfig(this.config), "clips")
      .map((row) => ({ title: localizedString(row.title), caption: localizedString(row.caption), poster: String(row.poster || "").trim(), video: String(row.video || "").trim() }))
      .filter((row) => row.video || row.poster);
  }

  render() {
    const cfg = getConfig(this.config);
    const clips = this.clips();
    return html`<section id="reels" class=${`nk-root nk-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="nk-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="nk-sr">${clips.map((row, index) => {
          const on = this.at === index;
          return html`<div class=${`nk-sr-item${on ? " is-on" : ""}`}>
            <button type="button" class="nk-sr-seal" aria-label=${row.title || t({ ar: "تشغيل الختم", en: "Play the seal" })} @click=${() => { this.at = on ? -1 : index; }}>
              ${on && row.video ? html`<video data-on="1" src=${row.video} poster=${row.poster} playsinline loop muted></video>` : html`<img src=${row.poster} alt=${row.title} />`}
            </button>
            ${row.title ? html`<b>${row.title}</b>` : nothing}
            ${row.caption ? html`<small>${row.caption}</small>` : nothing}
          </div>`;
        })}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
