import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { getWcStorybookHelpers } from 'wc-storybook-helpers';
import './alert.js';

const { args, argTypes, template } = getWcStorybookHelpers('ui-alert');

const meta: Meta = {
  title: 'Components/Alert',
  component: 'ui-alert',
  args,
  argTypes,
  render: (args) => template(args, html`This is an alert message.`),
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: { variant: 'primary' },
};

export const Success: Story = {
  args: { variant: 'success' },
};

export const Warning: Story = {
  args: { variant: 'warning' },
};

export const Danger: Story = {
  args: { variant: 'danger' },
};

export const Closable: Story = {
  args: { variant: 'success', closable: true },
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <ui-alert variant="primary">Primary — informational message</ui-alert>
      <ui-alert variant="success">Success — operation completed</ui-alert>
      <ui-alert variant="warning">Warning — check your input</ui-alert>
      <ui-alert variant="danger">Danger — something went wrong</ui-alert>
    </div>
  `,
};
