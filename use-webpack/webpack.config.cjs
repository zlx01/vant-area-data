const path = require('node:path');

const createConfig = (format) => {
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
          use: {
            loader: 'ts-loader',
            options: {
              compilerOptions: {
                declaration: isEsm,
                ...(isEsm && {
                  declarationDir: path.resolve(__dirname, 'dist'),
                }),
              },
            },
          },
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
      path: path.resolve(__dirname, 'dist'),
      filename: isEsm ? 'index.js' : 'index.cjs',
      clean: isEsm,
      module: isEsm,
      library: {
        type: isEsm ? 'module' : 'commonjs2',
      },
    },
    experiments: {
      outputModule: isEsm,
    },
    optimization: {
      minimize: false,
    },
  };
};

const esmConfig = createConfig('esm');
const cjsConfig = {
  ...createConfig('cjs'),
  dependencies: ['esm'],
};

module.exports = [esmConfig, cjsConfig];
