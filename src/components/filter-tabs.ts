import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { StaffFilter } from '../data/requests';

@customElement('filter-tabs')
export class FilterTabs extends LitElement {
  @property({ type: String }) active: StaffFilter = 'all';

  createRenderRoot() {
    return this;
  }

  private emitFilter(filter: StaffFilter) {
    this.dispatchEvent(
      new CustomEvent('filter-change', {
        detail: filter,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private label(filter: StaffFilter) {
    if (filter === 'ready') return 'Ready for Pickup';
    return filter.charAt(0).toUpperCase() + filter.slice(1);
  }

  render() {
    const filters: StaffFilter[] = ['all', 'pending', 'approved', 'rejected', 'ready'];

    return html`
      <div class="flex flex-wrap gap-3">
        ${filters.map((filter) => {
          const active = this.active === filter;
          return html`
            <button
              class=${`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-brand-blue bg-brand-blue text-white'
                  : 'border-slate-200 bg-white text-slate-500'
              }`}
              @click=${() => this.emitFilter(filter)}
            >
              ${this.label(filter)}
            </button>
          `;
        })}
      </div>
    `;
  }
}
