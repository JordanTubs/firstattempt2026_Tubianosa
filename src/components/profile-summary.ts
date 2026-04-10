import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('profile-summary')
export class ProfileSummary extends LitElement {
  @property({ type: String }) name = '';
  @property({ type: String }) badge = '';

  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <div class="flex flex-col items-center text-center">
        <div class="flex h-24 w-24 items-center justify-center rounded-full bg-slate-400 text-white">
          <svg class="h-14 w-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M4 20a8 8 0 0 1 16 0" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </div>
        <h2 class="mt-4 text-[20px] font-semibold text-slate-800">${this.name}</h2>
        <span class="mt-2 inline-flex rounded-full bg-brand-blue/15 px-5 py-2 text-sm font-semibold text-brand-blue">
          ${this.badge}
        </span>
      </div>
    `;
  }
}
