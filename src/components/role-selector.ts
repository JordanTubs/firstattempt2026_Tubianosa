import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { UserRole } from '../data/users';

@customElement('role-selector')
export class RoleSelector extends LitElement {
  @property({ type: String }) selectedRole: UserRole = 'alumni';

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

  private renderIcon(type: 'alumni' | 'staff') {
    if (type === 'staff') {
      return html`
        <svg class="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5C23 14.17 18.33 13 16 13ZM8 13c-2.67 0-8 1.34-8 4v2h7v-2.5c0-.95.36-1.8 1-2.51A13.6 13.6 0 0 0 8 13Z"></path>
        </svg>
      `;
    }

    return html`
      <svg class="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12a4.25 4.25 0 1 0 0-8.5A4.25 4.25 0 0 0 12 12Zm0 2.5c-4.68 0-8.5 2.4-8.5 5.35 0 .64.51 1.15 1.15 1.15h14.7c.64 0 1.15-.51 1.15-1.15 0-2.95-3.82-5.35-8.5-5.35Z"></path>
      </svg>
    `;
  }

  private renderCard(role: UserRole, label: string) {
    const isActive = this.selectedRole === role;
    return html`
      <button
        class=${`flex h-32 flex-1 flex-col items-center justify-center rounded-2xl border-2 bg-white shadow-sm transition ${
          isActive
            ? 'border-brand-blue bg-brand-blue/5 text-brand-blue'
            : 'border-brand-blue/35 text-slate-800'
        }`}
        @click=${() => this.emitRole(role)}
      >
        ${this.renderIcon(role)}
        <span class="mt-3 text-[20px] font-semibold">${label}</span>
      </button>
    `;
  }

  render() {
    return html`
      <div class="grid grid-cols-2 gap-4">
        ${this.renderCard('alumni', 'Alumni')}
        ${this.renderCard('staff', 'Staff')}
      </div>
    `;
  }
}
