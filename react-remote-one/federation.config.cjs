const { withNativeFederation } = require('@softarc/native-federation/build');

module.exports = withNativeFederation({
  name: 'react-remote-one',   // unique name for the remote
  exposes: {
    './App': './src/App.tsx', // expose your React component(s)
  },
  shared: {
    react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
  },
});
