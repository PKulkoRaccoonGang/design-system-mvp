import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export type AlertVariant = 'primary' | 'success' | 'warning' | 'danger';

@customElement('ui-alert')
export class UiAlert extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    /* ---- Base ---- */
    .alert {
      position: relative;
      display: flex;
      align-items: stretch;
      border: 1px solid transparent;
      border-radius: var(--my-radius-md, 4px);
      font-family: inherit;
      font-size: var(--my-font-size-sm, 0.875rem);
      line-height: 1.5;
      overflow: hidden;
      transition: opacity var(--my-transition-slow, 300ms) ease;
    }

    /* ---- Accent bar ---- */
    .alert__accent {
      flex: 0 0 3px;
    }

    /* ---- Body ---- */
    .alert__body {
      flex: 1;
      padding: var(--my-spacing-md, 0.75rem) var(--my-spacing-lg, 1rem);
    }

    .alert.closable .alert__body {
      padding-right: var(--my-spacing-3xl, 2rem);
    }

    /* ---- Close button ---- */
    .alert__close {
      position: absolute;
      top: var(--my-spacing-sm, 0.5rem);
      right: var(--my-spacing-sm, 0.5rem);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 1.5rem;
      height: 1.5rem;
      padding: 0;
      background: none;
      border: none;
      border-radius: var(--my-radius-sm, 2px);
      cursor: pointer;
      color: inherit;
      opacity: 0.6;
      transition: opacity var(--my-transition-fast, 150ms) ease;
    }

    .alert__close:hover {
      opacity: 1;
    }

    .alert__close:focus-visible {
      outline: 2px solid var(--my-focus-ring, #2563eb);
      outline-offset: -2px;
      opacity: 1;
    }

    .alert__close svg {
      width: 0.875rem;
      height: 0.875rem;
    }

    /* ---- Fade-out animation ---- */
    @keyframes fade-out {
      from { opacity: 1; }
      to   { opacity: 0; }
    }

    .alert--closing {
      animation: fade-out var(--my-transition-slow, 300ms) ease forwards;
    }

    /* ---- Variant: primary ---- */
    .alert--primary {
      background: var(--my-color-primary-50, #eff6ff);
      border-color: var(--my-color-primary-100, #bfdbfe);
      color: var(--my-color-primary-700, #1e40af);
    }
    .alert--primary .alert__accent {
      background: var(--my-color-primary-500, #2563eb);
    }

    /* ---- Variant: success ---- */
    .alert--success {
      background: var(--my-color-success-50, #f0fdf4);
      border-color: var(--my-color-success-100, #bbf7d0);
      color: var(--my-color-success-700, #166534);
    }
    .alert--success .alert__accent {
      background: var(--my-color-success-500, #16a34a);
    }

    /* ---- Variant: warning ---- */
    .alert--warning {
      background: var(--my-color-warning-50, #fffbeb);
      border-color: var(--my-color-warning-100, #fde68a);
      color: var(--my-color-warning-700, #92400e);
    }
    .alert--warning .alert__accent {
      background: var(--my-color-warning-500, #f59e0b);
    }

    /* ---- Variant: danger ---- */
    .alert--danger {
      background: var(--my-color-danger-50, #fef2f2);
      border-color: var(--my-color-danger-100, #fecaca);
      color: var(--my-color-danger-700, #991b1b);
    }
    .alert--danger .alert__accent {
      background: var(--my-color-danger-500, #dc2626);
    }
  `;

  @property({ reflect: true })
  variant: AlertVariant = 'primary';

  @property({ type: Boolean, reflect: true })
  closable = false;

  @property({ type: Boolean, reflect: true })
  open = true;

  @state()
  private _closing = false;

  private _handleClose() {
    this._closing = true;
    this.dispatchEvent(
      new CustomEvent('ui-close', { bubbles: true, composed: true })
    );
  }

  private _handleAnimationEnd() {
    if (this._closing) {
      this._closing = false;
      this.open = false;
    }
  }

  render() {
    if (!this.open) return nothing;

    const classes = [
      'alert',
      `alert--${this.variant}`,
      this.closable ? 'closable' : '',
      this._closing ? 'alert--closing' : '',
    ].filter(Boolean).join(' ');

    return html`
      <div
        class=${classes}
        role="alert"
        part="base"
        @animationend=${this._handleAnimationEnd}
      >
        <div class="alert__accent" part="accent"></div>
        <div class="alert__body" part="body">
          <slot></slot>
        </div>
        ${this.closable ? html`
          <button
            class="alert__close"
            @click=${this._handleClose}
            aria-label="Close"
            part="close-button"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="4" y1="4" x2="12" y2="12" />
              <line x1="12" y1="4" x2="4" y2="12" />
            </svg>
          </button>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-alert': UiAlert;
  }
}
