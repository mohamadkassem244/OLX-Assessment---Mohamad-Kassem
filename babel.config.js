module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@app': './src/app',
          '@core': './src/core',
          '@shared': './src/shared',
          '@features': './src/features',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@assets': './assets',
        },
      },
    ],
  ],
};
