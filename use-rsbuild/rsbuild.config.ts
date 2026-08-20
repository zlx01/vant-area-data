import { defineConfig, type EnvironmentConfig } from '@rsbuild/core';
import { pluginDts } from 'rsbuild-plugin-dts';

const createLibraryEnvironment = (
  format: 'esm' | 'cjs',
): EnvironmentConfig => ({
  output: {
    module: format === 'esm',
    filename: {
      js: format === 'esm' ? '[name].js' : '[name].cjs',
    },
  },
  tools: {
    rspack(config) {
      if (format === 'esm') {
        config.output.library = { type: 'modern-module' };
        return;
      }

      config.output.iife = false;
      config.output.library = { type: 'commonjs-static' };
    },
  },
});

export default defineConfig({
  source: {
    entry: {
      index: './src/index.ts',
    },
  },
  output: {
    target: 'web',
    distPath: {
      root: 'dist',
      js: '',
    },
    filenameHash: false,
    minify: false,
    polyfill: 'off',
    overrideBrowserslist: ['Chrome 53'],
  },
  performance: {
    chunkSplit: {
      strategy: 'all-in-one',
    },
  },
  tools: {
    htmlPlugin: false,
  },
  environments: {
    esm: {
      ...createLibraryEnvironment('esm'),
      plugins: [pluginDts({ distPath: 'dist' })],
    },
    cjs: createLibraryEnvironment('cjs'),
  },
});
