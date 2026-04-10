import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { RequestItem, RequestStatus } from '../data/requests';

@customElement('request-card')
export class RequestCard extends LitElement {
  @property({ attribute: false }) request!: RequestItem;

  createRenderRoot() {
    return this;
  }

  private emitAction(action: 'approve' | 'reject' | 'ready') {
    this.dispatchEvent(
      new CustomEvent('request-action', {
        detail: { ref: this.request.ref, action },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private badgeClasses(status: RequestStatus) {
    if (status === 'approved') return 'bg-brand-approved/15 text-brand-approved';
    if (status === 'ready') return 'bg-brand-ready/15 text-brand-ready';
    if (status === 'rejected') return 'bg-brand-rejected/15 text-brand-rejected';
    return 'bg-brand-pending/20 text-[#d8a419]';
  }

  private statusLabel(status: RequestStatus) {
    if (status === 'ready') return 'Ready for Pickup';
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  private statusIcon(status: RequestStatus) {
    if (status === 'ready') {
      return html`
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 3 4 7.5 12 12 20 7.5 12 3Z" stroke-linejoin="round"></path>
          <path d="M4 7.5V16.5L12 21V12" stroke-linejoin="round"></path>
          <path d="M20 7.5V16.5L12 21" stroke-linejoin="round"></path>
        </svg>
      `;
    }

    if (status === 'approved') {
      return html`
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M8 12.5l2.5 2.5L16 9" stroke-linecap="round" stroke-linejoin="round"></path>
          <circle cx="12" cy="12" r="8.5"></circle>
        </svg>
      `;
    }

    if (status === 'rejected') {
      return html`
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <circle cx="12" cy="12" r="8.5"></circle>
          <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" stroke-linecap="round"></path>
        </svg>
      `;
    }

    return html`
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="8.5"></circle>
        <path d="M12 7.5v5l3 2" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  private renderActions() {
    if (this.request.status === 'approved') {
      return html`
        <button
          class="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#11b745] px-4 py-3 text-base font-semibold text-white"
          @click=${() => this.emitAction('ready')}
        >
          ${this.statusIcon('ready')}
          <span>Mark as Ready for Pickup</span>
        </button>
      `;
    }

    if (this.request.status === 'ready') {
      return html`
        <div class="mt-4 rounded-xl bg-brand-ready/10 px-4 py-3 text-center text-sm font-semibold text-[#2fa561]">
          Ready for pickup - awaiting collection
        </div>
      `;
    }

    if (this.request.status === 'pending') {
      return html`
        <div class="mt-4 grid grid-cols-2 gap-3">
          <button
            class="flex items-center justify-center gap-2 rounded-xl bg-[#2563ff] px-4 py-3 text-base font-semibold text-white"
            @click=${() => this.emitAction('approve')}
          >
            ${this.statusIcon('approved')}
            <span>Approve</span>
          </button>
          <button
            class="flex items-center justify-center gap-2 rounded-xl border-2 border-brand-rejected/50 bg-white px-4 py-3 text-base font-semibold text-brand-rejected"
            @click=${() => this.emitAction('reject')}
          >
            ${this.statusIcon('rejected')}
            <span>Reject</span>
          </button>
        </div>
      `;
    }

    return html`
      <div class="mt-4 rounded-xl bg-brand-rejected/10 px-4 py-3 text-center text-sm font-semibold text-brand-rejected">
        Request rejected
      </div>
    `;
  }

  render() {
    return html`
      <div class="card-surface px-4 py-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="text-[18px] font-semibold text-slate-800">${this.request.document}</h3>
            <p class="mt-1 text-sm text-slate-400">Ref: ${this.request.ref}</p>
          </div>
          <span class=${`badge-pill gap-1.5 ${this.badgeClasses(this.request.status)}`}>
            ${this.statusIcon(this.request.status)}
            <span>${this.statusLabel(this.request.status)}</span>
          </span>
        </div>

        <div class="mt-4 space-y-3 text-[15px] text-slate-600">
          <div class="flex items-center gap-2">
            <svg class="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
              <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5C23 14.17 18.33 13 16 13ZM8 13c-2.67 0-8 1.34-8 4v2h7v-2.5c0-.95.36-1.8 1-2.51A13.6 13.6 0 0 0 8 13Z"></path>
            </svg>
            <span>${this.request.user}</span>
          </div>
          <div class="flex items-center gap-5 border-b border-slate-200 pb-3">
            <div class="flex items-center gap-2">
              <svg class="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <rect x="4" y="5" width="16" height="15" rx="2"></rect>
                <path d="M8 3v4M16 3v4M4 10h16" stroke-linecap="round"></path>
              </svg>
              <span>${this.request.date}</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="8.5"></circle>
                <path d="M12 7.5v5l3 2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
              <span>${this.request.time}</span>
            </div>
          </div>
        </div>

        ${this.renderActions()}
      </div>
    `;
  }
}
