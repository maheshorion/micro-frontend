
class EventBus {
  constructor() {
    this.events = Object.create(null);
  }

  on(event, callback) {
    if (!this.events[event]) this.events[event] = new Set();
    this.events[event].add(callback);
  }

  off(event, callback) {
    if (!this.events[event]) return;
    if (callback) {
      this.events[event].delete(callback);
    } else {
      
      delete this.events[event];
    }
  }

  emit(event, data) {
    const listeners = this.events[event];
    if (!listeners) return;
    for (const cb of listeners) cb(data);
  }
}


const g = typeof window !== 'undefined' ? window : globalThis;
if (!g.__MFE_EVENT_BUS__) {
  g.__MFE_EVENT_BUS__ = new EventBus();
}
export const eventBus = g.__MFE_EVENT_BUS__;
