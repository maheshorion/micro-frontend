
export interface EventBus {
  on(event: string, callback: (payload?: any) => void): void;
  emit(event: string, payload?: any): void;
  off(event: string, callback?: (payload?: any) => void): void;
}

export const eventBus: EventBus;
