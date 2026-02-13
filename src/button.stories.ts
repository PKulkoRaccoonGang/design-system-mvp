import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { getWcStorybookHelpers } from 'wc-storybook-helpers';
import './button.js';

const { args, argTypes, template } = getWcStorybookHelpers('ui-button');

const meta: Meta = {
  title: 'Components/Button',
  component: 'ui-button',
  args,
  argTypes,
  render: (args) => template(args, html`Button`),
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Neutral: Story = {
  args: { variant: 'neutral' },
};

export const Primary: Story = {
  args: { variant: 'primary' },
};

export const Success: Story = {
  args: { variant: 'success' },
};

export const Danger: Story = {
  args: { variant: 'danger' },
};

export const Disabled: Story = {
  args: { variant: 'primary', disabled: true },
};

export const Small: Story = {
  args: { variant: 'primary', size: 'small' },
};

export const Large: Story = {
  args: { variant: 'primary', size: 'large' },
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; align-items: center;">
      <ui-button variant="neutral">Neutral</ui-button>
      <ui-button variant="primary">Primary</ui-button>
      <ui-button variant="success">Success</ui-button>
      <ui-button variant="danger">Danger</ui-button>
      <ui-button variant="primary" disabled>Disabled</ui-button>
    </div>
  `,
};

export const AllSizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; align-items: center;">
      <ui-button size="small" variant="primary">Small</ui-button>
      <ui-button size="medium" variant="primary">Medium</ui-button>
      <ui-button size="large" variant="primary">Large</ui-button>
    </div>
  `,
};
