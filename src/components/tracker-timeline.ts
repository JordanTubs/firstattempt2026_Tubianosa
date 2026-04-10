import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TrackerStep } from '../data/requests';

@customElement('tracker-timeline')
export class TrackerTimeline extends LitElement {
  @property({ attribute: false }) steps: TrackerStep[] = [];

  createRenderRoot() {
    return this;
  }

  private icon(step: TrackerStep) {
    const active = step.state !== 'upcoming';
    const stroke = active ? 'currentColor' : '#94a3b8';

    if (step.icon === 'check') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke=${stroke} stroke-width="2.2">
          <path d="M8 12.5l2.5 2.5L16 9" stroke-linecap="round" stroke-linejoin="round"></path>
          <circle cx="12" cy="12" r="8.5"></circle>
        </svg>
      `;
    }

    if (step.icon === 'clock') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke=${stroke} stroke-width="2">
          <circle cx="12" cy="12" r="8.5"></circle>
          <path d="M12 7.5v5l3 2" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      `;
    }

    if (step.icon === 'truck') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke=${stroke} stroke-width="1.8">
          <path d="M3 7h11v8H3z"></path>
          <path d="M14 10h3l3 3v2h-6z"></path>
          <circle cx="7.5" cy="17.5" r="1.5"></circle>
          <circle cx="17.5" cy="17.5" r="1.5"></circle>
        </svg>
      `;
    }

    if (step.icon === 'home') {
      return html`
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke=${stroke} stroke-width="1.9">
          <path d="M4 11.5 12 5l8 6.5V20H4z" stroke-linejoin="round"></path>
          <path d="M9 20v-5h6v5" stroke-linejoin="round"></path>
        </svg>
      `;
    }

    return html`
      <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke=${stroke} stroke-width="1.8">
        <path d="M12 3 4 7.5 12 12 20 7.5 12 3Z" stroke-linejoin="round"></path>
        <path d="M4 7.5V16.5L12 21V12" stroke-linejoin="round"></path>
        <path d="M20 7.5V16.5L12 21" stroke-linejoin="round"></path>
      </svg>
    `;
  }

  render() {
    return html`
      <div class="space-y-1">
        ${this.steps.map(
          (step, index) => html`
            <div class="flex gap-4">
              <div class="flex flex-col items-center">
                <div
                  class=${`flex h-14 w-14 items-center justify-center rounded-full border-2 ${
                    step.state === 'done'
                      ? 'border-brand-blue bg-brand-blue text-white'
                      : step.state === 'current'
                        ? 'border-brand-blue bg-brand-blue/10 text-brand-blue'
                        : 'border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  ${this.icon(step)}
                </div>
                ${index < this.steps.length - 1
                  ? html`
                      <div
                        class=${`w-0.5 flex-1 ${
                          step.state === 'done' || step.state === 'current'
                            ? 'bg-brand-blue/70'
                            : 'bg-slate-300'
                        }`}
                      ></div>
                    `
                  : null}
              </div>
              <div class="pb-8 pt-2">
                <h4 class=${`text-[18px] font-semibold ${step.state === 'upcoming' ? 'text-slate-400' : 'text-slate-800'}`}>
                  ${step.title}
                </h4>
                <p class=${`mt-1 text-sm ${step.state === 'upcoming' ? 'text-slate-400' : 'text-slate-500'}`}>
                  ${step.description}
                </p>
                ${step.meta
                  ? html`
                      <p class=${`mt-1 text-[15px] font-semibold ${step.state === 'current' ? 'text-brand-blue' : 'text-brand-blueDark'}`}>
                        ${step.meta}
                      </p>
                    `
                  : null}
              </div>
            </div>
          `,
        )}
      </div>
    `;
  }
}
