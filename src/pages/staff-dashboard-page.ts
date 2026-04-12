import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { User } from '../data/users';

@customElement('staff-dashboard-page')
export class StaffDashboardPage extends LitElement {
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
                  label="Manage Requests"
                  @button-click=${() => this.nav('staff-management')}
                ></primary-button>
              </div>

              <div class="mt-5 rounded-2xl bg-brand-blue/10 px-4 py-4 text-[17px] font-semibold text-slate-700">
                1 pending request needs your attention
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
            { key: 'staff-profile', label: 'My Profile', icon: 'profile' },
            { key: 'staff-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'staff-management', label: 'Orders', icon: 'history' },
          ]}
          active="staff-dashboard"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
