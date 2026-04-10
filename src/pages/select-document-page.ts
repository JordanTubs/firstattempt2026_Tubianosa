import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { DocumentItem } from '../data/documents';

@customElement('select-document-page')
export class SelectDocumentPage extends LitElement {
  @property({ attribute: false }) documents: DocumentItem[] = [];
  @property({ type: String }) selectedDocumentId = '';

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

  private selectDocument(id: string) {
    this.dispatchEvent(
      new CustomEvent('document-change', {
        detail: id,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <section class="relative min-h-screen">
        <app-header
          title="Select Document"
          .showBack=${true}
          .compact=${true}
          @back=${() => this.nav('alumni-dashboard')}
        ></app-header>

        <div class="section-pad">
          <p class="text-[18px] text-slate-500">Choose the document you need to request</p>

          <div class="mt-6 space-y-4">
            ${this.documents.map(
              (document) => html`
                <document-card
                  .title=${document.title}
                  .subtitle=${document.subtitle}
                  .price=${document.price}
                  .selected=${this.selectedDocumentId === document.id}
                  @select-document=${() => this.selectDocument(document.id)}
                ></document-card>
              `,
            )}
          </div>

          <div class="mt-10">
            <primary-button
              label="Continue to appointment"
              .disabled=${!this.selectedDocumentId}
              @button-click=${() => this.nav('schedule-appointment')}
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
