import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { DocumentItem } from '../data/documents';

@customElement('schedule-appointment-page')
export class ScheduleAppointmentPage extends LitElement {
  @property({ attribute: false }) document?: DocumentItem;
  @property({ type: String }) date = 'February 27, 2026';
  @property({ type: String }) time = '9:00 AM';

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

  private emitDate(value: string) {
    this.dispatchEvent(
      new CustomEvent('appointment-date-change', {
        detail: value,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitTime(value: string) {
    this.dispatchEvent(
      new CustomEvent('appointment-time-change', {
        detail: value,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <section class="relative min-h-screen">
        <app-header
          title="Schedule Appointment"
          .showBack=${true}
          .compact=${true}
          @back=${() => this.nav('select-document')}
        ></app-header>

        <div class="section-pad">
          <div class="card-surface flex items-center gap-4 px-4 py-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-approved/15 text-brand-approved">
              <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M8 3.5h8" stroke-linecap="round"></path>
                <path d="M7 3.5h10a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"></path>
                <path d="M9 10h6M9 14h6M9 18h4" stroke-linecap="round"></path>
              </svg>
            </div>
            <div>
              <p class="text-sm text-slate-400">Selected Document</p>
              <p class="text-[19px] font-semibold text-slate-800">${this.document?.title ?? 'Transcript of Records'}</p>
            </div>
          </div>

          <div class="mt-10 space-y-8">
            <label class="block">
              <span class="mb-3 block text-[18px] text-slate-600">Enter Date</span>
              <input
                class="input-field shadow-card"
                .value=${this.date}
                @input=${(event: Event) => this.emitDate((event.target as HTMLInputElement).value)}
              />
            </label>

            <label class="block">
              <span class="mb-3 block text-[18px] text-slate-600">Enter Time</span>
              <input
                class="input-field shadow-card"
                .value=${this.time}
                @input=${(event: Event) => this.emitTime((event.target as HTMLInputElement).value)}
              />
            </label>
          </div>

          <div class="card-surface mt-8 flex items-center gap-4 px-4 py-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-blue text-brand-blue">
              <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="8.5"></circle>
                <path d="M12 7.5v5l3 2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
            <div>
              <p class="text-sm text-slate-400">Appointment Schedule</p>
              <p class="text-[19px] font-semibold text-slate-800">${this.date} - ${this.time}</p>
            </div>
          </div>

          <div class="mt-16">
            <primary-button
              label="Continue to Summary"
              @button-click=${() => this.nav('review-request')}
            ></primary-button>
          </div>
        </div>

        <bottom-nav
          .items=${[
            { key: 'alumni-profile', label: 'My Profile', icon: 'profile' },
            { key: 'alumni-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'order-tracker', label: 'History', icon: 'history' },
          ]}
          active="alumni-dashboard"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
