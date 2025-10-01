const { withNativeFederation, shareAll } = require('@softarc/native-federation/build.js');

module.exports = withNativeFederation({
  name: 'vueRemoteApp',
  exposes: {
    './VueRemoteWebComponent': './src/exposes/VueRemoteWebComponent.js',
    './VueRemoteAppComponent': './src/exposes/VueRemoteAppComponent.js',
    './mount': './src/exposes/mount.js'   
  },
  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
      includeSecondaries: false,
      skip: ['serve']
    }),
    vue: { singleton: true, requiredVersion: '^3.5.0' }
  }
});
