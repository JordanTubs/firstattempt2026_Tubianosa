import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { documents, type DocumentItem } from './data/documents';
import {
  initialRequests,
  trackerOrder,
  type RequestItem,
  type StaffFilter,
} from './data/requests';
import { alumniUser, staffUser, type User, type UserRole } from './data/users';

import './components/app-header';
import './components/role-selector';
import './components/stat-card';
import './components/primary-button';
import './components/bottom-nav';
import './components/info-card';
import './components/document-card';
import './components/request-card';
import './components/tracker-timeline';
import './components/filter-tabs';
import './components/profile-summary';

import './pages/login-page';
import './pages/alumni-dashboard-page';
import './pages/alumni-profile-page';
import './pages/select-document-page';
import './pages/schedule-appointment-page';
import './pages/review-request-page';
import './pages/order-tracker-page';
import './pages/staff-dashboard-page';
import './pages/staff-profile-page';
import './pages/staff-management-page';

type PageKey =
  | 'login'
  | 'alumni-dashboard'
  | 'alumni-profile'
  | 'select-document'
  | 'schedule-appointment'
  | 'review-request'
  | 'order-tracker'
  | 'staff-dashboard'
  | 'staff-profile'
  | 'staff-management';

@customElement('app-root')
export class AppRoot extends LitElement {
  @state() private currentPage: PageKey = 'login';
  @state() private selectedRole: UserRole = 'alumni';
  @state() private selectedDocumentId = 'tor';
  @state() private selectedAppointmentDate = 'February 27, 2026';
  @state() private selectedAppointmentTime = '9:00 AM';
  @state() private currentUser: User | null = null;
  @state() private currentRequests: RequestItem[] = [...initialRequests];
  @state() private activeStaffFilter: StaffFilter = 'all';

  createRenderRoot() {
    return this;
  }

  private get selectedDocument(): DocumentItem | undefined {
    return documents.find((document) => document.id === this.selectedDocumentId);
  }

  private get alumniCounts() {
    return {
      pending: 0,
      approved: 1,
      ready: 1,
    };
  }

  private get staffCounts() {
    return {
      pending: this.currentRequests.filter((request) => request.status === 'pending').length,
      approved: this.currentRequests.filter((request) => request.status === 'approved').length,
      ready: this.currentRequests.filter((request) => request.status === 'ready').length,
    };
  }

  private setRole(role: UserRole) {
    this.selectedRole = role;
  }

  private login() {
    if (this.selectedRole === 'staff') {
      this.currentUser = staffUser;
      this.currentPage = 'staff-dashboard';
      return;
    }

    this.currentUser = alumniUser;
    this.currentPage = 'alumni-dashboard';
  }

  private navigate(page: PageKey) {
    this.currentPage = page;
  }

  private resetToLogin() {
    this.currentPage = 'login';
    this.currentUser = null;
    this.selectedRole = 'alumni';
    this.activeStaffFilter = 'all';
  }

  private updateRequestStatus(ref: string, action: 'approve' | 'reject' | 'ready') {
    this.currentRequests = this.currentRequests.map((request) => {
      if (request.ref !== ref) return request;

      if (action === 'approve') {
        return { ...request, status: 'approved' };
      }

      if (action === 'reject') {
        return { ...request, status: 'rejected' };
      }

      return { ...request, status: 'ready' };
    });
  }

  private renderPage() {
    const user = this.currentUser ?? (this.selectedRole === 'staff' ? staffUser : alumniUser);

    switch (this.currentPage) {
      case 'alumni-dashboard':
        return html`
          <alumni-dashboard-page
            .user=${user}
            .pending=${this.alumniCounts.pending}
            .approved=${this.alumniCounts.approved}
            .ready=${this.alumniCounts.ready}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></alumni-dashboard-page>
        `;
      case 'alumni-profile':
        return html`
          <alumni-profile-page
            .user=${alumniUser}
            @navigate-page=${(event: CustomEvent<PageKey>) => {
              if (event.detail === 'login') {
                this.resetToLogin();
                return;
              }
              this.navigate(event.detail);
            }}
          ></alumni-profile-page>
        `;
      case 'select-document':
        return html`
          <select-document-page
            .documents=${documents}
            .selectedDocumentId=${this.selectedDocumentId}
            @document-change=${(event: CustomEvent<string>) => {
              this.selectedDocumentId = event.detail;
            }}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></select-document-page>
        `;
      case 'schedule-appointment':
        return html`
          <schedule-appointment-page
            .document=${this.selectedDocument}
            .date=${this.selectedAppointmentDate}
            .time=${this.selectedAppointmentTime}
            @appointment-date-change=${(event: CustomEvent<string>) => {
              this.selectedAppointmentDate = event.detail;
            }}
            @appointment-time-change=${(event: CustomEvent<string>) => {
              this.selectedAppointmentTime = event.detail;
            }}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></schedule-appointment-page>
        `;
      case 'review-request':
        return html`
          <review-request-page
            .document=${this.selectedDocument}
            .date=${this.selectedAppointmentDate}
            .time=${this.selectedAppointmentTime}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
            @submit-request=${() => this.navigate('order-tracker')}
          ></review-request-page>
        `;
      case 'order-tracker':
        return html`
          <order-tracker-page
            .order=${trackerOrder}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></order-tracker-page>
        `;
      case 'staff-dashboard':
        return html`
          <staff-dashboard-page
            .user=${staffUser}
            .pending=${this.staffCounts.pending}
            .approved=${this.staffCounts.approved}
            .ready=${this.staffCounts.ready}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></staff-dashboard-page>
        `;
      case 'staff-profile':
        return html`
          <staff-profile-page
            .user=${staffUser}
            @navigate-page=${(event: CustomEvent<PageKey>) => {
              if (event.detail === 'login') {
                this.resetToLogin();
                return;
              }
              this.navigate(event.detail);
            }}
          ></staff-profile-page>
        `;
      case 'staff-management':
        return html`
          <staff-management-page
            .requests=${this.currentRequests}
            .activeFilter=${this.activeStaffFilter}
            @staff-filter-change=${(event: CustomEvent<StaffFilter>) => {
              this.activeStaffFilter = event.detail;
            }}
            @staff-request-action=${(event: CustomEvent<{ ref: string; action: 'approve' | 'reject' | 'ready' }>) => {
              this.updateRequestStatus(event.detail.ref, event.detail.action);
            }}
            @navigate-page=${(event: CustomEvent<PageKey>) => this.navigate(event.detail)}
          ></staff-management-page>
        `;
      case 'login':
      default:
        return html`
          <login-page
            .role=${this.selectedRole}
            @role-change=${(event: CustomEvent<UserRole>) => this.setRole(event.detail)}
            @login-submit=${() => this.login()}
          ></login-page>
        `;
    }
  }

  render() {
    return html`
      <main class="min-h-screen bg-[radial-gradient(circle_at_top,_#eef4ff,_#dce6f7_42%,_#cfdbf0)] p-0 md:px-6 md:py-4">
        <div class="web-shell relative">${this.renderPage()}</div>
      </main>
    `;
  }
}
