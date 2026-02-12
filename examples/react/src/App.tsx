import { useEffect, useRef } from 'react';
import 'my-ui/tokens.css';
import 'my-ui/button.js';
import 'my-ui/alert.js';
import 'my-ui/badge.js';

export default function App() {
  const alertRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = alertRef.current;
    if (!el) return;
    const handler = () => console.log('ui-close event received');
    el.addEventListener('ui-close', handler);
    return () => el.removeEventListener('ui-close', handler);
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 800 }}>
      <h1>my-ui — React</h1>

      <h2>Button</h2>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <ui-button variant="neutral">Neutral</ui-button>
        <ui-button variant="primary">Primary</ui-button>
        <ui-button variant="success">Success</ui-button>
        <ui-button variant="danger">Danger</ui-button>
        <ui-button variant="primary" disabled>Disabled</ui-button>
      </div>

      <h2>Button — sizes</h2>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <ui-button size="small" variant="primary">Small</ui-button>
        <ui-button size="medium" variant="primary">Medium</ui-button>
        <ui-button size="large" variant="primary">Large</ui-button>
      </div>

      <h2>Alert</h2>
      <ui-alert variant="primary">Primary — informational message</ui-alert>
      <ui-alert variant="success">Success — operation completed</ui-alert>
      <ui-alert variant="warning">Warning — check your input</ui-alert>
      <ui-alert variant="danger">Danger — something went wrong</ui-alert>

      <h2>Alert — closable</h2>
      <ui-alert ref={alertRef} variant="success" closable>
        Click the X to dismiss (check console)
      </ui-alert>

      <h2>Badge</h2>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <ui-badge variant="primary">Primary</ui-badge>
        <ui-badge variant="success">Success</ui-badge>
        <ui-badge variant="warning">Warning</ui-badge>
        <ui-badge variant="danger">Danger</ui-badge>
        <ui-badge variant="neutral">Neutral</ui-badge>
      </div>

      <h2>Badge — pill &amp; pulse</h2>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <ui-badge variant="primary" pill>1</ui-badge>
        <ui-badge variant="danger" pill>99+</ui-badge>
        <ui-badge variant="success" pill pulse>Online</ui-badge>
      </div>
    </div>
  );
}
