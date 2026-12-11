import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@tdr/components';
import { Placeholder } from '@tdr/icons';
import type { ButtonAppearance, ButtonSize } from '@tdr/components';

const appearances: ButtonAppearance[] = [
  'primary',
  'accent',
  'secondary',
  'tertiary',
  'danger',
];

const sizes: ButtonSize[] = ['small', 'base', 'large', 'extraLarge'];

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: appearances,
    },
    size: {
      control: 'select',
      options: sizes,
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    children: { control: 'text' },
    start: { control: false },
    end: { control: false },
    className: { control: 'text' },
  },
  args: {
    children: 'Button',
    appearance: 'primary',
    size: 'base',
    disabled: false,
    loading: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    start: <Placeholder />,
    end: <Placeholder />,
  },
};

export const Appearances: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {appearances.map((appearance) => (
        <Button
          key={appearance}
          {...args}
          appearance={appearance}
          start={<Placeholder />}
          end={<Placeholder />}
        >
          {appearance}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      {sizes.map((size) => (
        <Button
          key={size}
          {...args}
          size={size}
          start={<Placeholder />}
          end={<Placeholder />}
        >
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const WithStart: Story = {
  args: {
    start: <Placeholder />,
    children: 'Start slot',
  },
};

export const WithEnd: Story = {
  args: {
    end: <Placeholder />,
    children: 'End slot',
  },
};

export const WithStartAndEnd: Story = {
  args: {
    start: <Placeholder />,
    end: <Placeholder />,
    children: 'Both slots',
  },
};

export const LabelOnly: Story = {
  args: {
    children: 'Label only',
  },
};

/** Matches Figma loading: slots keep width but are invisible; spinner centered. */
export const Loading: Story = {
  args: {
    loading: true,
    size: 'extraLarge',
    start: <Placeholder />,
    end: <Placeholder />,
    children: 'Button',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    start: <Placeholder />,
    end: <Placeholder />,
    children: 'Disabled',
  },
};

export const LoadingAllAppearances: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {appearances.map((appearance) => (
        <Button
          key={appearance}
          appearance={appearance}
          loading
          start={<Placeholder />}
          end={<Placeholder />}
        >
          {appearance}
        </Button>
      ))}
    </div>
  ),
};

export const DisabledAllAppearances: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {appearances.map((appearance) => (
        <Button
          key={appearance}
          appearance={appearance}
          disabled
          start={<Placeholder />}
          end={<Placeholder />}
        >
          {appearance}
        </Button>
      ))}
    </div>
  ),
};

/** Icon-only — accessible name via aria-label (a11y-agent-rules §9). */
export const IconOnly: Story = {
  args: {
    appearance: 'secondary',
    'aria-label': 'Действие',
    start: <Placeholder />,
    children: undefined,
  },
};

export const LongLabel: Story = {
  args: {
    appearance: 'secondary',
    start: <Placeholder />,
    children:
      'Очень длинный текст кнопки для проверки переноса при увеличении масштаба',
  },
};
