import type { Preview } from '@storybook/react';
import '../../../packages/foundation/src/styles.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
    a11y: {
      test: 'todo',
    },
  },
  decorators: [
    (Story) => (
      <div
        data-tdr-color-mode="light"
        data-tdr-brand="lead"
        style={{
          padding: 24,
          fontFamily: 'var(--tdr-fontFamily-text, Inter, sans-serif)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
