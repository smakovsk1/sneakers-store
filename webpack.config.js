const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

const isDev  = process.env.NODE_ENV !== 'production';
const isAnalyze = process.env.ANALYZE === 'true';

module.exports = {
  // ─── Режим збірки ──────────────────────────────────────────────────────────
  mode: isDev ? 'development' : 'production',

  // ─── Точка входу ───────────────────────────────────────────────────────────
  entry: './src/index.js',

  // ─── Вихідна директорія ─────────────────────────────────────────────────
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: isDev
      ? 'static/js/bundle.js'
      : 'static/js/[name].[contenthash:8].js',
    chunkFilename: isDev
      ? 'static/js/[name].chunk.js'
      : 'static/js/[name].[contenthash:8].chunk.js',
    assetModuleFilename: 'static/media/[name].[hash:8][ext]',
    publicPath: '/',
    clean: true,          // очищати build/ перед кожною збіркою
  },

  // ─── DevServer (npm start) ──────────────────────────────────────────────
  devServer: {
    port: 3000,
    open: true,
    hot: true,            // Hot Module Replacement — оновлення без перезавантаження
    historyApiFallback: true, // потрібно для React Router (SPA)
    static: {
      directory: path.join(__dirname, 'public'),
    },
    client: {
      overlay: {
        errors: true,
        warnings: false,
      },
    },
  },

  // ─── Source maps ────────────────────────────────────────────────────────
  devtool: isDev ? 'cheap-module-source-map' : 'source-map',

  // ─── Резолюція модулів ──────────────────────────────────────────────────
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      // Аліаси для зручного імпорту
      '@components': path.resolve(__dirname, 'src/Components'),
      '@pages':      path.resolve(__dirname, 'src/Pages'),
      '@context':    path.resolve(__dirname, 'src/context'),
      '@data':       path.resolve(__dirname, 'src/data'),
    },
  },

  // ─── Лоадери ────────────────────────────────────────────────────────────
  module: {
    rules: [
      // JS / JSX / TS / TSX — Babel
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            cacheDirectory: true,   // кешування для прискорення повторних збірок
            presets: [
              ['@babel/preset-env', {
                targets: '> 0.5%, last 2 versions, not dead',
                useBuiltIns: 'usage',
                corejs: 3,
              }],
              ['@babel/preset-react', { runtime: 'automatic' }],
              '@babel/preset-typescript',
            ],
            plugins: [
              '@babel/plugin-transform-class-properties',
            ],
          },
        },
      },

      // CSS / SCSS
      {
        test: /\.s?css$/,
        use: [
          isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: { importLoaders: 1, sourceMap: isDev },
          },
          'postcss-loader',
        ],
      },

      // Зображення (PNG, JPG, SVG, WebP)
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 8 * 1024, // < 8 KB → inline base64; інакше окремий файл
          },
        },
      },

      // Шрифти
      {
        test: /\.(woff2?|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'static/fonts/[name].[hash:8][ext]',
        },
      },
    ],
  },

  // ─── Плагіни ────────────────────────────────────────────────────────────
  plugins: [
    // Генерує index.html та автоматично вставляє <script>
    new HtmlWebpackPlugin({
      template: './public/index.html',
      favicon:  './public/favicon.ico',
      inject:   true,
      ...(isDev ? {} : {
        minify: {
          removeComments:                true,
          collapseWhitespace:            true,
          removeRedundantAttributes:     true,
          useShortDoctype:               true,
          removeEmptyAttributes:         true,
          removeStyleLinkTypeAttributes: true,
          keepClosingSlash:              true,
          minifyJS:                      true,
          minifyCSS:                     true,
          minifyURLs:                    true,
        },
      }),
    }),

    // Виносить CSS у окремі файли (тільки production)
    ...(!isDev ? [
      new MiniCssExtractPlugin({
        filename:      'static/css/[name].[contenthash:8].css',
        chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
      }),
    ] : []),

    // Аналіз бандлу: npm run build -- ANALYZE=true
    ...(isAnalyze ? [new BundleAnalyzerPlugin()] : []),
  ],

  // ─── Оптимізація (production) ───────────────────────────────────────────
  optimization: {
    minimize: !isDev,
    minimizer: [
      // Мініфікація JS
      new TerserPlugin({
        terserOptions: {
          compress: { drop_console: true }, // прибирає console.log у продакшені
          format:   { comments: false },
        },
        extractComments: false,
      }),
      // Мініфікація CSS
      new CssMinimizerPlugin(),
    ],

    // Code splitting — розбиває бандл на чанки
    splitChunks: {
      chunks: 'all',
      name: false,
      cacheGroups: {
        // Всі залежності з node_modules → окремий vendors chunk
        vendors: {
          test:     /[\\/]node_modules[\\/]/,
          name:     'vendors',
          chunks:   'all',
          priority: 20,
        },
        // react + react-dom → окремий чанк (найстабільніший, довго в кеші)
        react: {
          test:     /[\\/]node_modules[\\/](react|react-dom|react-router)[\\/]/,
          name:     'react-vendor',
          chunks:   'all',
          priority: 30,
        },
        // Bootstrap → окремий чанк
        bootstrap: {
          test:     /[\\/]node_modules[\\/](bootstrap|react-bootstrap)[\\/]/,
          name:     'bootstrap-vendor',
          chunks:   'all',
          priority: 25,
        },
      },
    },

    // Виносить webpack runtime у окремий файл (стабільний хеш між збірками)
    runtimeChunk: 'single',
  },

  // ─── Статистика виводу ──────────────────────────────────────────────────
  stats: isDev ? 'errors-warnings' : 'normal',

  // ─── Обмеження розміру (попередження якщо чанк > 500 KB) ───────────────
  performance: {
    hints:            isDev ? false : 'warning',
    maxAssetSize:     512 * 1024,
    maxEntrypointSize: 512 * 1024,
  },
};
