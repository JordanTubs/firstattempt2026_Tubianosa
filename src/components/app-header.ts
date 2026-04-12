import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('app-header')
export class AppHeader extends LitElement {
  @property({ type: String }) title = '';
  @property({ type: String }) subtitle = '';
  @property({ type: Boolean }) showBack = false;
  @property({ type: Boolean }) showProfile = false;
  @property({ type: Boolean }) compact = false;

  static styles = css`
    :host {
      display: block;
    }
  `;

  createRenderRoot() {
    return this;
  }

  private emitBack() {
    this.dispatchEvent(new CustomEvent('back', { bubbles: true, composed: true }));
  }

  private renderBackIcon() {
    return html`
      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
        <path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  private renderProfileIcon() {
    return html`
      <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
        <svg class="h-8 w-8 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M4 20a8 8 0 0 1 16 0" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </div>
    `;
  }

  render() {
    return html`
      <header class=${this.compact ? 'bg-brand-blue px-5 pb-5 pt-4 text-white' : 'bg-brand-blue px-5 pb-7 pt-8 text-white'}>
        <div class="content-wrap flex items-start justify-between gap-4">
          <div class="flex min-w-0 items-start gap-3">
            ${this.showBack
              ? html`
                  <button
                    class="mt-1 rounded-full p-1 text-white transition hover:bg-white/10"
                    @click=${this.emitBack}
                    aria-label="Go back"
                  >
                    ${this.renderBackIcon()}
                  </button>
                `
              : null}
            <div class="min-w-0">
              <h1 class=${this.compact ? 'text-[18px] font-semibold leading-tight md:text-[24px]' : 'text-[20px] font-semibold leading-tight md:text-[34px]'}>
                ${this.title}
              </h1>
              ${this.subtitle
                ? html`<p class=${this.compact ? 'mt-1 text-sm text-white/80 md:text-base' : 'mt-2 text-[15px] text-white/80 md:text-lg'}>${this.subtitle}</p>`
                : null}
            </div>
          </div>
          ${this.showProfile ? this.renderProfileIcon() : null}
        </div>
      </header>
    `;
  }
}
