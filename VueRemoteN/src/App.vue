<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { eventBus } from '../../shared/event-bus'; 

const message = ref('Waiting for message...');

function sendMessageToAngular() {
  eventBus.emit('fromVue', 'Hello from Vue Remote 👋');
}

onMounted(() => {
  eventBus.on('fromAngular', (data) => {
    message.value = `Received from Angular: ${data}`;
  });
});

onUnmounted(() => {
  eventBus.off('fromAngular');
});
</script>

<template>
  <div style="padding: 20px">
    <h1>Vue 3 Remote App</h1>
    <p>{{ message }}</p>
    <button @click="sendMessageToAngular">Send Message to Angular</button>
  </div>
</template>
