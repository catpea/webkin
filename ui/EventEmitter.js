export class EventEmitter {

    constructor() {
        this.events = new Map();
    }

    // Emit an event
    emit(event, ...args) {
        if (this.events.has(event)) {
            for (const listener of this.events.get(event)) {
                listener(...args);
            }
        }
    }

    // Subscribe to an event
    on(event, listener) {
        if (!this.events.has(event)) {
            this.events.set(event, new Set());
        }
        this.events.get(event).add(listener);

        // Return an unsubscribe function using .off
        return () => this.off(event, listener);
    }

    // Awaitable .once method
    once(event) {
        return new Promise((resolve) => {
            const listener = (...args) => {
                resolve(args);
                this.off(event, listener); // Unsubscribe after first call
            };
            this.on(event, listener);
        });
    }

    // Unsubscribe from an event
    off(event, listener) {
        if (this.events.has(event)) {
            this.events.get(event).delete(listener);
            if (this.events.get(event).size === 0) {
                this.events.delete(event);
            }
        }
    }

    // Clear all events and listeners
    terminate() {
        this.events.clear();
    }

}
