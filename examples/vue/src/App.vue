<script setup lang="ts">
import 'my-ui/tokens.css';
import 'my-ui/button.js';
import 'my-ui/alert.js';
import 'my-ui/badge.js';

function handleClose() {
  console.log('ui-close event received');
}
</script>

<template>
  <div
    :style="{
      fontFamily: 'system-ui, sans-serif',
      padding: '2rem',
      maxWidth: '800px',
    }"
  >
    <h1>my-ui — Vue</h1>

    <h2>Button</h2>
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap">
      <ui-button variant="neutral">Neutral</ui-button>
      <ui-button variant="primary">Primary</ui-button>
      <ui-button variant="success">Success</ui-button>
      <ui-button variant="danger">Danger</ui-button>
      <ui-button variant="primary" disabled>Disabled</ui-button>
    </div>

    <h2>Button — sizes</h2>
    <div style="display: flex; gap: 0.5rem; align-items: center">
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
    <ui-alert variant="success" closable @ui-close="handleClose">
      Click the X to dismiss (check console)
    </ui-alert>

    <h2>Badge</h2>
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap">
      <ui-badge variant="primary">Primary</ui-badge>
      <ui-badge variant="success">Success</ui-badge>
      <ui-badge variant="warning">Warning</ui-badge>
      <ui-badge variant="danger">Danger</ui-badge>
      <ui-badge variant="neutral">Neutral</ui-badge>
    </div>

    <h2>Badge — pill &amp; pulse</h2>
    <div style="display: flex; gap: 0.5rem; align-items: center">
      <ui-badge variant="primary" pill>1</ui-badge>
      <ui-badge variant="danger" pill>99+</ui-badge>
      <ui-badge variant="success" pill pulse>Online</ui-badge>
    </div>
  </div>
</template>
