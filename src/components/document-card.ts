import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('document-card')
export class DocumentCard extends LitElement {
  @property({ type: String }) title = '';
  @property({ type: String }) subtitle = '';
  @property({ type: Number }) price?: number;
  @property({ type: Boolean }) selected = false;

  createRenderRoot() {
    return this;
  }

  private emitSelect() {
    this.dispatchEvent(new CustomEvent('select-document', { bubbles: true, composed: true }));
  }

  private renderIcon() {
    return html`
      <div class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-approved/15 text-brand-approved">
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
          <path d="M8 3.5h8" stroke-linecap="round"></path>
          <path d="M7 3.5h10a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"></path>
          <path d="M9 10h6M9 14h6M9 18h4" stroke-linecap="round"></path>
        </svg>
      </div>
    `;
  }

  render() {
    return html`
      <button
        class=${`card-surface flex w-full items-center gap-4 px-4 py-4 text-left transition ${
          this.selected ? 'border border-brand-blue/30 bg-brand-blue/15 ring-brand-blue/15' : ''
        }`}
        @click=${this.emitSelect}
      >
        ${this.renderIcon()}
        <div class="min-w-0 flex-1">
          <p class="text-[19px] font-semibold text-slate-800">${this.title}</p>
          <p class="text-sm text-slate-500">${this.subtitle}</p>
        </div>
        <div class="text-right text-[18px] font-semibold text-slate-700">
          ${this.price ? `₱${this.price}` : ''}
        </div>
      </button>
    `;
  }
}
