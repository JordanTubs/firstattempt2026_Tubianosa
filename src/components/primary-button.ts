import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('primary-button')
export class PrimaryButton extends LitElement {
  @property({ type: String }) label = 'Continue';
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) tone: 'blue' | 'green' = 'blue';
  @property({ type: String }) type = 'button';

  createRenderRoot() {
    return this;
  }

  private emitClick() {
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent('button-click', { bubbles: true, composed: true }));
  }

  render() {
    const toneClass =
      this.tone === 'green'
        ? 'bg-[#11b745] hover:bg-[#0f9f3d]'
        : 'bg-brand-blue hover:bg-brand-blueDark';

    return html`
      <button
        type=${this.type}
        class=${`flex w-full items-center justify-center rounded-2xl px-5 py-4 text-lg font-semibold text-white transition ${toneClass} ${
          this.disabled ? 'cursor-not-allowed opacity-50' : ''
        }`}
        ?disabled=${this.disabled}
        @click=${this.emitClick}
      >
        ${this.label}
      </button>
    `;
  }
}
