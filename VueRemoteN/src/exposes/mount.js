
import { createApp } from 'vue';
import VueRemoteAppComponent from './VueRemoteAppComponent.js';

let appInstance = null;

export function mount(container, props = {}) {
  
  const el =
    typeof container === 'string' ? document.querySelector(container) : container;

  if (!el) {
    throw new Error('[vue-remote] mount() container not found');
  }

  
  appInstance = createApp(VueRemoteAppComponent, props);
  appInstance.mount(el);

  
  return appInstance;
}

export function unmount() {
  if (appInstance) {
    appInstance.unmount();
    appInstance = null;
  }
}
