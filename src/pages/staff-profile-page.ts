import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { User } from '../data/users';

@customElement('staff-profile-page')
export class StaffProfilePage extends LitElement {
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
          @back=${() => this.nav('staff-dashboard')}
        ></app-header>

        <div class="section-pad">
          <div class="content-wrap grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div class="card-surface px-6 py-8">
              <profile-summary .name=${this.user.name} .badge=${this.user.badgeLabel}></profile-summary>

              <button
                class="mt-8 flex w-full items-center justify-center rounded-2xl border-2 border-brand-rejected/60 bg-white px-4 py-3 text-[17px] font-semibold text-brand-rejected"
                @click=${() => this.nav('login')}
              >
                Logout
              </button>
            </div>

            <div class="card-surface px-6 py-6">
              <h3 class="text-[22px] font-semibold text-slate-700">Account Information</h3>
              <div class="mt-5 grid gap-5 text-slate-700 sm:grid-cols-2">
                <div>
                  <p class="text-[16px] font-semibold">Email</p>
                  <p class="mt-1 text-[17px] text-slate-500">${this.user.email}</p>
                </div>
                <div>
                  <p class="text-[16px] font-semibold">Account Type</p>
                  <p class="mt-1 text-[17px] text-slate-500">${this.user.accountType}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <bottom-nav
          .items=${[
            { key: 'staff-profile', label: 'My Profile', icon: 'profile' },
            { key: 'staff-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'staff-management', label: 'Orders', icon: 'history' },
          ]}
          active="staff-profile"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
