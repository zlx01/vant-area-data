import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Configuration } from '@rspack/cli';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const createConfig = (format: 'esm' | 'cjs'): Configuration => {
  const isEsm = format === 'esm';

  return {
    name: format,
    mode: 'production',
    entry: './src/index.ts',
    target: ['web', 'es2015'],
    devtool: false,
    module: {
      rules: [
        {
          test: /\.ts$/,
          exclude: /node_modules/,
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
              },
              target: 'es2015',
            },
          },
          type: 'javascript/auto',
        },
      ],
    },
    resolve: {
      extensions: ['.ts', '.js'],
    },
    watchOptions: {
      ignored: /node_modules/,
      poll: 1000,
    },
    output: {
      path: path.resolve(dirname, 'dist'),
      filename: isEsm ? 'index.js' : 'index.cjs',
      clean: isEsm,
      library: {
        type: isEsm ? 'modern-module' : 'commonjs-static',
      },
    },
    optimization: {
      avoidEntryIife: isEsm,
      minimize: false,
    },
  };
};

const esmConfig = createConfig('esm');
const cjsConfig: Configuration = {
  ...createConfig('cjs'),
  dependencies: ['esm'],
};

export default defineConfig([esmConfig, cjsConfig]);
