import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

export type ButtonVariant = 'primary' | 'success' | 'danger' | 'neutral';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonType = 'button' | 'submit';

@customElement('ui-button')
export class UiButton extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: inherit;
      font-weight: 600;
      line-height: 1;
      cursor: pointer;
      border: 1px solid transparent;
      border-radius: var(--my-radius-md, 4px);
      transition:
        background-color var(--my-transition-fast, 150ms) ease,
        border-color var(--my-transition-fast, 150ms) ease,
        box-shadow var(--my-transition-fast, 150ms) ease;
    }

    /* ---- Focus ring ---- */
    button:focus-visible {
      outline: 2px solid var(--my-focus-ring, #2563eb);
      outline-offset: 2px;
    }

    /* ---- Disabled ---- */
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* ---- Sizes ---- */
    button.size-small {
      font-size: var(--my-font-size-xs, 0.75rem);
      padding: var(--my-spacing-xs, 0.375rem) var(--my-spacing-md, 0.75rem);
      height: 1.75rem;
    }

    button.size-medium {
      font-size: var(--my-font-size-sm, 0.875rem);
      padding: var(--my-spacing-sm, 0.5rem) var(--my-spacing-lg, 1rem);
      height: 2.25rem;
    }

    button.size-large {
      font-size: var(--my-font-size-md, 1rem);
      padding: var(--my-spacing-md, 0.75rem) var(--my-spacing-xl, 1.25rem);
      height: 2.75rem;
    }

    /* ---- Variant: primary ---- */
    button.variant-primary {
      background: var(--my-color-primary-500, #2563eb);
      color: var(--my-color-neutral-0, #fff);
    }
    button.variant-primary:hover:not(:disabled) {
      background: var(--my-color-primary-600, #1d4ed8);
    }
    button.variant-primary:active:not(:disabled) {
      background: var(--my-color-primary-700, #1e40af);
    }

    /* ---- Variant: success ---- */
    button.variant-success {
      background: var(--my-color-success-500, #16a34a);
      color: var(--my-color-neutral-0, #fff);
    }
    button.variant-success:hover:not(:disabled) {
      background: var(--my-color-success-600, #15803d);
    }
    button.variant-success:active:not(:disabled) {
      background: var(--my-color-success-700, #166534);
    }

    /* ---- Variant: danger ---- */
    button.variant-danger {
      background: var(--my-color-danger-500, #dc2626);
      color: var(--my-color-neutral-0, #fff);
    }
    button.variant-danger:hover:not(:disabled) {
      background: var(--my-color-danger-600, #b91c1c);
    }
    button.variant-danger:active:not(:disabled) {
      background: var(--my-color-danger-700, #991b1b);
    }

    /* ---- Variant: neutral ---- */
    button.variant-neutral {
      background: var(--my-color-neutral-0, #fff);
      border-color: var(--my-color-neutral-200, #d0d7de);
      color: var(--my-color-neutral-900, #24292f);
    }
    button.variant-neutral:hover:not(:disabled) {
      background: var(--my-color-neutral-50, #f3f4f6);
    }
    button.variant-neutral:active:not(:disabled) {
      background: var(--my-color-neutral-100, #e5e7eb);
    }
  `;

  @property({ reflect: true })
  variant: ButtonVariant = 'neutral';

  @property({ reflect: true })
  size: ButtonSize = 'medium';

  @property({ reflect: true })
  type: ButtonType = 'button';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  render() {
    return html`
      <button
        type=${this.type}
        class="variant-${this.variant} size-${this.size}"
        ?disabled=${this.disabled}
        part="base"
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-button': UiButton;
  }
}
