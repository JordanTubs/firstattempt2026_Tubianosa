import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TrackerOrder } from '../data/requests';

@customElement('order-tracker-page')
export class OrderTrackerPage extends LitElement {
  @property({ attribute: false }) order!: TrackerOrder;

  createRenderRoot() {
    return this;
  }

  private nav(page: string) {
    this.dispatchEvent(
      new CustomEvent('navigate-page', {
        detail: page,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <section class="relative min-h-screen bg-brand-blue text-white">
        <app-header
          title="Order Tracker"
          subtitle="Track your document request"
          .showBack=${true}
          @back=${() => this.nav('alumni-dashboard')}
        ></app-header>

        <div class="rounded-t-[2rem] bg-brand-bg px-5 pb-28 pt-5 text-slate-800">
          <div class="card-surface rounded-3xl border border-slate-200 px-4 py-4">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm text-slate-400">Order #</p>
                <p class="text-[22px] font-semibold">${this.order.orderNumber}</p>
              </div>
              <span class="badge-pill bg-brand-blue/15 text-brand-blue">${this.order.currentStatus}</span>
            </div>
            <div class="mt-4 flex items-center justify-between gap-4 text-[15px] text-slate-500">
              <span>${this.order.document}</span>
              <span>Est. delivery: ${this.order.estimate}</span>
            </div>
          </div>

          <div class="mt-8">
            <tracker-timeline .steps=${this.order.steps}></tracker-timeline>
          </div>
        </div>

        <bottom-nav
          .items=${[
            { key: 'alumni-profile', label: 'My Profile', icon: 'profile' },
            { key: 'alumni-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'order-tracker', label: 'History', icon: 'history' },
          ]}
          active="order-tracker"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
