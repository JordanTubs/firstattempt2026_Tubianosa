import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { RequestItem, StaffFilter } from '../data/requests';

@customElement('staff-management-page')
export class StaffManagementPage extends LitElement {
  @property({ attribute: false }) requests: RequestItem[] = [];
  @property({ type: String }) activeFilter: StaffFilter = 'all';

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

  private emitFilter(filter: StaffFilter) {
    this.dispatchEvent(
      new CustomEvent('staff-filter-change', {
        detail: filter,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitAction(detail: { ref: string; action: 'approve' | 'reject' | 'ready' }) {
    this.dispatchEvent(
      new CustomEvent('staff-request-action', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    const filtered =
      this.activeFilter === 'all'
        ? this.requests
        : this.requests.filter((request) => request.status === this.activeFilter);

    const pending = this.requests.filter((request) => request.status === 'pending').length;
    const approved = this.requests.filter((request) => request.status === 'approved').length;
    const ready = this.requests.filter((request) => request.status === 'ready').length;

    return html`
      <section class="relative min-h-screen">
        <app-header
          title="Staff Management"
          subtitle="Manage Document Requests"
          .showBack=${true}
          @back=${() => this.nav('staff-dashboard')}
        ></app-header>

        <div class="section-pad">
          <div class="content-wrap grid gap-8 xl:grid-cols-[340px_1fr]">
            <aside class="space-y-6">
              <div class="card-surface px-5 py-5">
                <div class="mb-4 flex items-center gap-3 text-slate-600">
                  <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                    <path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z" stroke-linejoin="round"></path>
                  </svg>
                  <h3 class="text-[18px] font-semibold">Filter by Status</h3>
                </div>
                <filter-tabs
                  .active=${this.activeFilter}
                  @filter-change=${(event: CustomEvent<StaffFilter>) => this.emitFilter(event.detail)}
                ></filter-tabs>
              </div>

              <div class="card-surface grid grid-cols-2 gap-4 px-4 py-5 text-center sm:grid-cols-4 xl:grid-cols-2">
                <div>
                  <p class="text-[30px] font-semibold text-slate-700">${this.requests.length}</p>
                  <p class="text-sm text-slate-400">Total</p>
                </div>
                <div>
                  <p class="text-[30px] font-semibold text-[#d8a419]">${pending}</p>
                  <p class="text-sm text-slate-400">Pending</p>
                </div>
                <div>
                  <p class="text-[30px] font-semibold text-brand-approved">${approved}</p>
                  <p class="text-sm text-slate-400">Approved</p>
                </div>
                <div>
                  <p class="text-[30px] font-semibold text-brand-ready">${ready}</p>
                  <p class="text-sm text-slate-400">Ready</p>
                </div>
              </div>
            </aside>

            <div class="space-y-5">
              ${filtered.length
                ? filtered.map(
                    (request) => html`
                      <request-card
                        .request=${request}
                        @request-action=${(event: CustomEvent<{ ref: string; action: 'approve' | 'reject' | 'ready' }>) =>
                          this.emitAction(event.detail)}
                      ></request-card>
                    `,
                  )
                : html`<p class="card-surface py-16 text-center text-[20px] text-slate-500">No requests found</p>`}
            </div>
          </div>
        </div>

        <bottom-nav
          .items=${[
            { key: 'staff-profile', label: 'My Profile', icon: 'profile' },
            { key: 'staff-dashboard', label: 'Dashboard', icon: 'dashboard' },
            { key: 'staff-management', label: 'Orders', icon: 'history' },
          ]}
          active="staff-management"
          @navigate=${(event: CustomEvent<string>) => this.nav(event.detail)}
        ></bottom-nav>
      </section>
    `;
  }
}
