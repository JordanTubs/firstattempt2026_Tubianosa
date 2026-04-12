import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { User } from '../data/users';

@customElement('alumni-dashboard-page')
export class AlumniDashboardPage extends LitElement {
  @property({ attribute: false }) user!: User;
  @property({ type: Number }) pending = 0;
  @property({ type: Number }) approved = 0;
  @property({ type: Number }) ready = 0;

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
      <section class="relative min-h-screen">
        <app-header
          title="Welcome Back!"
          subtitle=${this.user.name}
          .showProfile=${true}
        ></app-header>

        <div class="section-pad">
          <div class="content-wrap grid gap-8 lg:grid-cols-[1.45fr_0.9fr]">
            <div>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <stat-card .value=${this.pending} label="Pending" tone="pending"></stat-card>
                <stat-card .value=${this.approved} label="Approved" tone="approved"></stat-card>
                <stat-card .value=${this.ready} label="Ready" tone="ready"></stat-card>
              </div>

              <div class="mt-6 max-w-md">
                <primary-button
                  label="Request Document"
                  @button-click=${() => this.nav('select-document')}
                ></primary-button>
              </div>

              <div class="mt-8 grid gap-4 xl:grid-cols-2">
            <button
              class="card-surface flex w-full items-center justify-between px-4 py-4 text-left"
              @click=${() => this.nav('order-tracker')}
            >
              <div class="flex items-center gap-4">
                <div class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-approved/15 text-brand-approved">
                  <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                    <path d="M8 3.5h8" stroke-linecap="round"></path>
                    <path d="M7 3.5h10a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"></path>
                    <path d="M9 10h6M9 14h6M9 18h4" stroke-linecap="round"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-[18px] font-semibold text-slate-800">My Requests</h3>
                  <p class="text-sm text-slate-500">Track your Documents</p>
                </div>
              </div>
              <svg class="h-6 w-6 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </button>

            <button
              class="card-surface flex w-full items-center gap-4 px-4 py-4 text-left"
              @click=${() => this.nav('schedule-appointment')}
            >
              <div class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-approved/15 text-brand-approved">
                <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <rect x="4" y="5" width="16" height="15" rx="2"></rect>
                  <path d="M8 3v4M16 3v4M4 10h16" stroke-linecap="round"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-[18px] font-semibold text-slate-800">Appointment Schedule</h3>
                <p class="text-sm text-slate-500">View your Bookings</p>
              </div>
            </button>
              </div>
            </div>

            <div>
              <info-card
                title="How it works"
                .items=${[
                  'Select your required document',
                  'Schedule an appointment to avoid queues',
                  'Track your request status in real-time',
                  'Pick up when ready',
                ]}
                .highlighted=${true}
              ></info-card>
            </div>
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
