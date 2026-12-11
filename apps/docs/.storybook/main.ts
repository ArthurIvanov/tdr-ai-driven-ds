import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import { resolve } from 'node:path';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: {
          '@tdr/components': resolve(__dirname, '../../../packages/components/src'),
          '@tdr/icons': resolve(__dirname, '../../../packages/icons/src'),
          '@tdr/foundation': resolve(__dirname, '../../../packages/foundation/src'),
        },
      },
    });
  },
};

export default config;
