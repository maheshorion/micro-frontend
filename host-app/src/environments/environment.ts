export const environment = {
  production: false,
  apiBaseUrl: '<YOUR_API_BASE_URL>',
  remoteApps: {
    remote1: {
      baseUrl: 'http://localhost:4201',
      name: 'remote-app-one',
      port: 4201,
    },
    remote2: {
      baseUrl: 'http://localhost:4202',
      name: 'remote-app-two',
      port: 4202,
    },
    remote3: {
      baseUrl: 'http://localhost:4203',
      name: 'remote-app-three',
      port: 4203,
    },
    remote4: {
      baseUrl: 'http://localhost:4204',
      name: 'remote-app-four',
      port: 4204,
    },

    
    vueRemote: {
      baseUrl: 'http://localhost:3003', 
      name: 'vueRemoteApp',             
      port: 3003,
      exposed: './mount'                
    }
  },
};
