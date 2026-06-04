module.exports = {
  presets: [
    // Транспілює сучасний JS під цільові браузери
    ['@babel/preset-env', {
      targets: '> 0.5%, last 2 versions, not dead',
      useBuiltIns: 'usage',  // автоматично додає лише потрібні поліфіли
      corejs: 3,
    }],
    // Компілює JSX → JS (runtime: automatic — не потрібен import React)
    ['@babel/preset-react', { runtime: 'automatic' }],
    // Підтримка TypeScript (якщо буде міграція на .tsx)
    '@babel/preset-typescript',
  ],
  plugins: [
    // Підтримка полів класів: state = {}; handleClick = () => {}
    '@babel/plugin-transform-class-properties',
  ],
  // Окрема конфігурація для тестів
  env: {
    test: {
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }],
        '@babel/preset-typescript',
      ],
    },
  },
};
