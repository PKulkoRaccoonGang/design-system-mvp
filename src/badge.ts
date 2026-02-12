import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@shoelace-style/shoelace/dist/components/badge/badge.js';

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

@customElement('ui-badge')
export class UiBadge extends LitElement {
  static styles = css`
    /* ---- Token bridge ----
     * Map --my-* design tokens to --sl-* so Shoelace's internal
     * styles render with our design values. Scoped to :host so
     * these overrides don't leak outside this component.
     */
    :host {
      display: inline-flex;

      /* Colors — variant backgrounds */
      --sl-color-primary-600: var(--my-color-primary-500, #2563eb);
      --sl-color-success-600: var(--my-color-success-500, #16a34a);
      --sl-color-warning-600: var(--my-color-warning-500, #f59e0b);
      --sl-color-danger-600: var(--my-color-danger-500, #dc2626);
      --sl-color-neutral-600: var(--my-color-neutral-900, #24292f);

      /* Colors — text & border */
      --sl-color-neutral-0: var(--my-color-neutral-0, #ffffff);

      /* Shape */
      --sl-border-radius-small: var(--my-radius-sm, 2px);
      --sl-border-radius-pill: var(--my-radius-full, 9999px);

      /* Typography */
      --sl-font-weight-semibold: 600;
      --sl-letter-spacing-normal: normal;
    }

    sl-badge::part(base) {
      font-size: var(--my-font-size-xs, 0.75rem);
      border: none;
    }
  `;

  @property({ reflect: true })
  variant: BadgeVariant = 'primary';

  @property({ type: Boolean, reflect: true })
  pill = false;

  @property({ type: Boolean, reflect: true })
  pulse = false;

  render() {
    return html`
      <sl-badge
        variant=${this.variant}
        ?pill=${this.pill}
        ?pulse=${this.pulse}
        exportparts="base"
      >
        <slot></slot>
      </sl-badge>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-badge': UiBadge;
  }
}
