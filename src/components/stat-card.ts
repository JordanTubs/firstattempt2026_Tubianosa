import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('stat-card')
export class StatCard extends LitElement {
  @property({ type: Number }) value = 0;
  @property({ type: String }) label = '';
  @property({ type: String }) tone: 'pending' | 'approved' | 'ready' = 'pending';

  createRenderRoot() {
    return this;
  }

  private iconClass() {
    if (this.tone === 'approved') return 'bg-brand-approved/15 text-brand-approved';
    if (this.tone === 'ready') return 'bg-brand-ready/15 text-brand-ready';
    return 'bg-brand-pending/20 text-[#d8a419]';
  }

  private renderIcon() {
    if (this.tone === 'approved') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M8 12.5l2.5 2.5L16 9" stroke-linecap="round" stroke-linejoin="round"></path>
          <circle cx="12" cy="12" r="8.5"></circle>
        </svg>
      `;
    }

    if (this.tone === 'ready') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M8 4h8" stroke-linecap="round"></path>
          <path d="M7 3.5h10a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"></path>
          <path d="M9 9h6M9 13h6M9 17h4" stroke-linecap="round"></path>
        </svg>
      `;
    }

    return html`
      <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="8.5"></circle>
        <path d="M12 7.5v5l3 2" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  render() {
    return html`
      <div class="card-surface flex flex-1 flex-col items-center px-3 py-5 text-center">
        <div class=${`flex h-14 w-14 items-center justify-center rounded-full ${this.iconClass()}`}>
          ${this.renderIcon()}
        </div>
        <p class="mt-3 text-[28px] font-semibold leading-none text-slate-800">${this.value}</p>
        <p class="mt-2 text-sm text-slate-500">${this.label}</p>
      </div>
    `;
  }
}
