import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { getWcStorybookHelpers } from 'wc-storybook-helpers';
import './badge.js';

const { args, argTypes, template } = getWcStorybookHelpers('ui-badge');

const meta: Meta = {
  title: 'Components/Badge',
  component: 'ui-badge',
  args,
  argTypes,
  render: (args) => template(args, html`5`),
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

export const Neutral: Story = {
  args: { variant: 'neutral' },
};

export const Pill: Story = {
  args: { variant: 'primary', pill: true },
};

export const Pulse: Story = {
  args: { variant: 'danger', pulse: true },
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; align-items: center;">
      <ui-badge variant="primary">Primary</ui-badge>
      <ui-badge variant="success">Success</ui-badge>
      <ui-badge variant="warning">Warning</ui-badge>
      <ui-badge variant="danger">Danger</ui-badge>
      <ui-badge variant="neutral">Neutral</ui-badge>
    </div>
  `,
};

export const PillVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; align-items: center;">
      <ui-badge variant="primary" pill>1</ui-badge>
      <ui-badge variant="success" pill>25</ui-badge>
      <ui-badge variant="warning" pill>99+</ui-badge>
      <ui-badge variant="danger" pill>New</ui-badge>
      <ui-badge variant="neutral" pill>0</ui-badge>
    </div>
  `,
};
