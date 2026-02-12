import type { ButtonVariant, ButtonSize, ButtonType } from 'my-ui';
import type { AlertVariant } from 'my-ui';
import type { BadgeVariant } from 'my-ui';

type ReactWebComponent<T> = React.DetailedHTMLProps<React.HTMLAttributes<T>, T>;

declare namespace JSX {
  interface IntrinsicElements {
    'ui-button': ReactWebComponent<HTMLElement> & {
      variant?: ButtonVariant;
      size?: ButtonSize;
      type?: ButtonType;
      disabled?: boolean;
    };
    'ui-alert': ReactWebComponent<HTMLElement> & {
      variant?: AlertVariant;
      closable?: boolean;
      open?: boolean;
    };
    'ui-badge': ReactWebComponent<HTMLElement> & {
      variant?: BadgeVariant;
      pill?: boolean;
      pulse?: boolean;
    };
  }
}
