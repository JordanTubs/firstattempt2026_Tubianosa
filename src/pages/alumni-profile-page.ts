import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { User } from '../data/users';

@customElement('alumni-profile-page')
export class AlumniProfilePage extends LitElement {
  @property({ attribute: false }) user!: User;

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
          title="My Profile"
          .showBack=${true}
          .compact=${true}
          @back=${() => this.nav('alumni-dashboard')}
        ></app-header>

        <div class="section-pad">
          <div class="content-wrap grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div class="card-surface px-6 py-8">
              <profile-summary .name=${this.user.name} badge="Alumni"></profile-summary>

              <div class="my-8 border-t border-slate-300"></div>

              <button
                class="mx-auto flex rounded-full border-2 border-brand-rejected/60 px-5 py-2 text-[16px] font-semibold text-brand-rejected"
                @click=${() => this.nav('login')}
              >
                Logout
              </button>
            </div>

            <div class="space-y-6">
              <div class="card-surface px-6 py-6">
                <h3 class="text-[22px] font-semibold text-slate-700">Account Information</h3>
                <div class="mt-5 grid gap-5 text-slate-700 sm:grid-cols-2">
                  <div>
                    <p class="text-[16px] font-semibold">Email</p>
                    <p class="mt-1 text-[17px] text-slate-500">${this.user.email}</p>
                  </div>
                  <div>
                    <p class="text-[16px] font-semibold">Student ID</p>
                    <p class="mt-1 text-[17px] text-slate-500">${this.user.studentId}</p>
                  </div>
                  <div>
                    <p class="text-[16px] font-semibold">Account Type</p>
                    <p class="mt-1 text-[17px] text-slate-500">${this.user.accountType}</p>
                  </div>
                </div>
              </div>

              <div class="card-surface px-6 py-6">
                <h3 class="text-[22px] font-semibold text-slate-700">Quick Information</h3>
                <button
                  class="mt-5 flex w-full items-center justify-between rounded-2xl bg-white px-4 py-4 text-left shadow-card ring-1 ring-slate-100"
                  @click=${() => this.nav('order-tracker')}
                >
                  <span class="text-[18px] text-slate-700">My Request</span>
                  <svg class="h-6 w-6 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                    <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <bottom-nav
          .items=${[
            { key: 'alumni-profile', label: 'My Profile', icon: 'profile' },
            { key: 'alumni-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'order-tracker', label: 'History', icon: 'history' },
          ]}
          active="alumni-profile"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
