module.exports = {
  plugins: [
    // autoprefixer + сучасний CSS → сумісний з цільовими браузерами
    require('postcss-preset-env')({
      stage: 3,
      features: {
        'nesting-rules': true,
        'custom-media-queries': true,
      },
    }),
  ],
};
