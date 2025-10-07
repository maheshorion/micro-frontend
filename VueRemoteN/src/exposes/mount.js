
import { createApp } from 'vue';
import { eventBus } from '../../../shared/event-bus';
import VueRemoteAppComponent from './VueRemoteAppComponent.js';

let appInstance = null;

export function mount(container, props = {}) {
  const el = typeof container === 'string'
    ? document.querySelector(container)
    : container;

  if (!el) {
    throw new Error('[VueRemoteApp] ❌ mount() container not found.');
  }

  appInstance = createApp(VueRemoteAppComponent, props);

  const handleAngularToVue = (payload) => {
    console.log('[VueRemoteApp] 📩 Received from Angular (Event Bus):', payload);
    const messageEl = el.querySelector('#vueMessage');
    if (messageEl) {
      messageEl.textContent = payload?.message || 'No message received.';
    }
  };
  eventBus.on('angularToVue', handleAngularToVue);


  const handleCustomEvent = (event) => {
    console.log('[VueRemoteApp] 🌐 Received from Angular (Custom Event):', event.detail);
    const messageEl = el.querySelector('#vueMessage');
    if (messageEl) {
      messageEl.textContent = event.detail || 'No message received.';
    }
  };
  window.addEventListener('addParagraphToRemote', handleCustomEvent);

  
  appInstance.mount(el);
  console.log('[VueRemoteApp] ✅ Mounted successfully.');

  
  eventBus.emit('vueReady', { status: 'ready' });


  return () => {
    eventBus.off('angularToVue', handleAngularToVue);
    window.removeEventListener('addParagraphToRemote', handleCustomEvent);
    if (appInstance) {
      console.log('[VueRemoteApp] 🔻 Unmounting Vue app...');
      appInstance.unmount();
      appInstance = null;
    }
  };
}

export function unmount() {
  if (appInstance) {
    console.log('[VueRemoteApp] 🔻 Unmounting Vue app...');
    appInstance.unmount();
    appInstance = null;
  }
}
