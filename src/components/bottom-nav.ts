import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

type NavKey = string;

interface NavItem {
  key: NavKey;
  label: string;
  icon: 'profile' | 'dashboard' | 'history';
}

@customElement('bottom-nav')
export class BottomNav extends LitElement {
  @property({ attribute: false }) items: NavItem[] = [];
  @property({ type: String }) active = '';

  createRenderRoot() {
    return this;
  }

  private emitNavigate(key: NavKey) {
    this.dispatchEvent(
      new CustomEvent('navigate', {
        detail: key,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderIcon(icon: NavItem['icon'], active: boolean) {
    const common = active ? 'text-brand-blue' : 'text-white/85';

    if (icon === 'dashboard') {
      return html`
        <svg class=${`h-6 w-6 ${common}`} viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="3" width="8" height="8" rx="1.5"></rect>
          <rect x="13" y="3" width="8" height="12" rx="1.5"></rect>
          <rect x="3" y="13" width="8" height="8" rx="1.5"></rect>
          <rect x="13" y="17" width="8" height="4" rx="1.5"></rect>
        </svg>
      `;
    }

    if (icon === 'history') {
      return html`
        <svg class=${`h-6 w-6 ${common}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
          <path d="M8 3.5h8" stroke-linecap="round"></path>
          <path d="M7 3.5h10a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"></path>
          <path d="M9 10h6M9 14h4" stroke-linecap="round"></path>
          <circle cx="9" cy="17.5" r="3"></circle>
          <path d="M9 16.2v1.5l1 0.7" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      `;
    }

    return html`
      <svg class=${`h-6 w-6 ${common}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4 20a8 8 0 0 1 16 0" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  render() {
    return html`
      <nav class="absolute inset-x-0 bottom-0 border-t border-brand-blueDark/10 bg-brand-blue px-4 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-3 md:static md:mx-auto md:mt-8 md:w-[calc(100%-4rem)] md:max-w-6xl md:rounded-3xl md:border md:border-brand-blue/20 md:px-6 md:pb-4">
        <div class="grid grid-cols-3 gap-3 md:gap-6">
          ${this.items.map((item) => {
            const active = this.active === item.key;
            return html`
              <button
                class="flex flex-col items-center gap-1 text-center md:flex-row md:justify-center md:gap-3"
                @click=${() => this.emitNavigate(item.key)}
              >
                <span
                  class=${`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    active ? 'bg-white shadow-md' : 'bg-transparent'
                  }`}
                >
                  ${this.renderIcon(item.icon, active)}
                </span>
                <span class=${`text-xs md:text-sm ${active ? 'font-semibold text-white' : 'text-white/80'}`}>
                  ${item.label}
                </span>
              </button>
            `;
          })}
        </div>
      </nav>
    `;
  }
}
