import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { DocumentItem } from '../data/documents';

@customElement('review-request-page')
export class ReviewRequestPage extends LitElement {
  @property({ attribute: false }) document?: DocumentItem;
  @property({ type: String }) date = '';
  @property({ type: String }) time = '';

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

  private submit() {
    this.dispatchEvent(new CustomEvent('submit-request', { bubbles: true, composed: true }));
  }

  render() {
    const fee = this.document?.price ?? 0;

    return html`
      <section class="relative min-h-screen">
        <app-header
          title="Review Request"
          .showBack=${true}
          .compact=${true}
          @back=${() => this.nav('schedule-appointment')}
        ></app-header>

        <div class="section-pad">
          <p class="text-[18px] text-slate-500">Please review your request details before submitting</p>

          <div class="card-surface mt-6 px-5 py-5">
            <h3 class="text-[20px] font-semibold text-slate-700">Document Details</h3>
            <div class="mt-5 space-y-5">
              <div>
                <p class="text-sm text-slate-400">Document Type</p>
                <p class="text-[18px] font-semibold text-slate-800">${this.document?.title ?? 'Transcript of Records'}</p>
              </div>
              <div>
                <p class="text-sm text-slate-400">Appointment Date</p>
                <p class="text-[18px] font-semibold text-slate-800">${this.date}</p>
              </div>
              <div>
                <p class="text-sm text-slate-400">Appointment Time</p>
                <p class="text-[18px] font-semibold text-slate-800">${this.time}</p>
              </div>
            </div>
          </div>

          <div class="card-surface mt-6 px-5 py-5">
            <h3 class="text-[20px] font-semibold text-slate-700">Payment Details</h3>
            <div class="mt-5 space-y-4">
              <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                <span class="text-[18px] text-slate-700">Processing Fee</span>
                <span class="text-[18px] font-semibold text-slate-800">${fee ? `₱${fee}` : 'TBD'}</span>
              </div>
              <div class="flex items-center justify-between border-b border-slate-200 pb-4">
                <span class="text-[18px] font-semibold text-slate-700">Total Amount</span>
                <span class="text-[20px] font-semibold text-brand-blue">${fee ? `₱${fee}` : 'TBD'}</span>
              </div>
              <div>
                <p class="text-sm text-slate-400">Payment Method</p>
                <p class="text-[18px] font-semibold text-slate-800">Pay at Cashier</p>
              </div>
            </div>
          </div>

          <div class="mt-6">
            <info-card
              title="Important Notes"
              tone="soft-blue"
              .highlighted=${true}
              .items=${[
                'Bring a valid ID on your appointment',
                'Payment will be collected at the cashier',
                'Processing takes 3-5 business days',
                'You’ll receive updates via email',
              ]}
            ></info-card>
          </div>

          <div class="mt-8">
            <primary-button label="Submit Request" @button-click=${this.submit}></primary-button>
          </div>

          <div class="mt-6 text-center">
            <button class="text-[18px] font-semibold text-brand-blue" @click=${() => this.nav('schedule-appointment')}>
              Back to edit details
            </button>
          </div>
        </div>
      </section>
    `;
  }
}
