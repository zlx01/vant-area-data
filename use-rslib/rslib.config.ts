import { defineConfig } from '@rslib/core';

export default defineConfig({
  // 默认 src/index 入口
  // source: {
  //   entry: {
  //     'index': 'src/index.ts',
  //   },
  // },
  lib: [
    { format: 'esm', syntax: ['Chrome 53'], dts: true },
    { format: 'cjs', syntax: ['Chrome 53'] },
  ],
  output: {
    target: 'web',
  },
});
