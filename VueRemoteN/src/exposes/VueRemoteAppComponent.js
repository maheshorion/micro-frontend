import { defineComponent, h, ref, onMounted, onUnmounted } from 'vue';
import { eventBus } from '../../../shared/event-bus';

export default defineComponent({
  name: 'VueRemoteAppComponent',
  setup() {
    const vueMessage = ref('Waiting for message...');

    const sendToAngular = () => {
      const payload = { message: '📤 Hello Angular! This is Vue speaking 💬' };

      console.log('[VueRemoteAppComponent] ▶️ emit vueToAngular:', payload);
      eventBus.emit('vueToAngular', payload);

      console.log('[VueRemoteAppComponent] 🌐 Dispatching Custom Event to Angular:', payload.message);
      window.dispatchEvent(new CustomEvent('vueToAngularCustom', { detail: payload.message }));
    };

    const handleAngularMessage = (payload) => {
      console.log('[VueRemoteAppComponent] 📩 Received from Angular (Event Bus):', payload);
      vueMessage.value = payload?.message || 'No message received.';
    };
   
    const handleCustomEvent = (event) => {
      console.log('[VueRemoteAppComponent] 🌐 Received from Angular (Custom Event):', event.detail);
      vueMessage.value = event.detail || 'No message received.';
    };

    onMounted(() => {
      eventBus.on('angularToVue', handleAngularMessage);
      window.addEventListener('addParagraphToRemote', handleCustomEvent);
      console.log('[VueRemoteAppComponent] 🟢 Mounted and listening for both communication channels.');
    });

    onUnmounted(() => {
      eventBus.off('angularToVue', handleAngularMessage);
      window.removeEventListener('addParagraphToRemote', handleCustomEvent);
      console.log('[VueRemoteAppComponent] 🔻 Unmounted and listeners removed.');
    });

    return () =>
      h('div', {
        style: {
          padding: '30px',
          textAlign: 'center',
          background: 'linear-gradient(to bottom, #b0d0ff, #e6f0ff)',
          borderRadius: '12px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
          color: '#222'
        }
      }, [
        h('h2', { style: { fontWeight: '700', marginBottom: '10px' } }, 'Vue Remote App Component'),
        h('p', { id: 'vueMessage', style: { marginBottom: '20px', fontSize: '16px' } }, vueMessage.value),

        h('div', { style: { display: 'flex', justifyContent: 'center', gap: '10px' } }, [
          h('button', {
            onClick: sendToAngular,
            style: {
              padding: '8px 16px',
              background: '#0078d4',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }
          }, 'Send Message to Angular')
        ]),

        h('p', { style: { marginTop: '15px', fontSize: '12px', color: 'green' } }, '🟢 Vue Remote Ready')
      ]);
  }
});
