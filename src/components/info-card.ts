import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('info-card')
export class InfoCard extends LitElement {
  @property({ type: String }) title = '';
  @property({ attribute: false }) items: string[] = [];
  @property({ type: Boolean }) highlighted = false;
  @property({ type: String }) tone: 'default' | 'soft-blue' = 'default';

  createRenderRoot() {
    return this;
  }

  render() {
    const toneClass =
      this.tone === 'soft-blue'
        ? 'bg-brand-blue/10 ring-brand-blue/5'
        : 'bg-white ring-slate-100';

    return html`
      <div class=${`card-surface ${toneClass} px-4 py-4`}>
        <div class="flex items-center gap-2">
          ${this.highlighted ? html`<span class="text-brand-blue">📌</span>` : null}
          <h3 class="text-[18px] font-semibold text-slate-800">${this.title}</h3>
        </div>
        <ul class="mt-3 space-y-2 text-[15px] text-slate-600">
          ${this.items.map(
            (item) => html`
              <li class="flex items-start gap-2">
                <span class="mt-1 text-xs text-brand-blue">•</span>
                <span>${item}</span>
              </li>
            `,
          )}
        </ul>
      </div>
    `;
  }
}
