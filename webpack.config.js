const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';

  return {
    entry: {
      app: './src/assets/js/theme.js',
    },
    output: {
      path: path.resolve(__dirname, 'public/dist'),
      filename: '[name].js',
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.(scss|css)$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            'postcss-loader',
            'sass-loader',
          ],
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({ filename: 'app.css' }),
    ],
    optimization: {
      minimizer: ['...', new CssMinimizerPlugin()],
    },
    devtool: isDev ? 'source-map' : false,
  };
};
