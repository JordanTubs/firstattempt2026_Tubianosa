import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { UserRole } from '../data/users';

@customElement('login-page')
export class LoginPage extends LitElement {
  @property({ type: String }) role: UserRole = 'alumni';
  @state() private email = '';
  @state() private password = '';

  createRenderRoot() {
    return this;
  }

  private emitRole(role: UserRole) {
    this.dispatchEvent(
      new CustomEvent('role-change', {
        detail: role,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitLogin() {
    this.dispatchEvent(
      new CustomEvent('login-submit', {
        detail: { role: this.role, email: this.email, password: this.password },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    const title = this.role === 'alumni' ? 'ALUMNI' : 'STAFF';

    return html`
      <section class="min-h-screen bg-white">
        <div class="bg-brand-blue px-6 pb-8 pt-10 text-center text-white">
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/40 bg-white/10">
            <div class="text-center text-[11px] font-semibold leading-tight">ADDU</div>
          </div>
          <h1 class="mt-5 text-[28px] font-semibold">University Portal</h1>
          <p class="mt-1 text-[16px] text-white/85">Document Request System</p>
        </div>

        <div class="px-7 pb-14 pt-10">
          <h2 class="text-[32px] font-semibold tracking-wide text-slate-700">${title}</h2>

          <div class="mt-10">
            <p class="mb-4 text-[18px] text-slate-600">Select Role</p>
            <role-selector
              .selectedRole=${this.role}
              @role-change=${(event: CustomEvent<UserRole>) => this.emitRole(event.detail)}
            ></role-selector>
          </div>

          <div class="mt-12 space-y-8">
            <label class="block">
              <span class="mb-3 block text-[18px] text-slate-600">Email</span>
              <input
                class="input-field"
                .value=${this.email}
                @input=${(event: Event) => {
                  this.email = (event.target as HTMLInputElement).value;
                }}
              />
            </label>

            <label class="block">
              <span class="mb-3 block text-[18px] text-slate-600">Password</span>
              <input
                type="password"
                class="input-field"
                .value=${this.password}
                @input=${(event: Event) => {
                  this.password = (event.target as HTMLInputElement).value;
                }}
              />
            </label>
          </div>

          <div class="mt-14">
            <primary-button label="Login" @button-click=${this.emitLogin}></primary-button>
          </div>

          <div class="mt-10 space-y-4 text-center">
            <button class="text-[18px] font-semibold text-brand-blue">Forgot Password ?</button>
            <p class="text-[18px] text-slate-700">
              Don’t have an account?
              <span class="font-semibold text-brand-blue">Create Account</span>
            </p>
          </div>
        </div>
      </section>
    `;
  }
}
