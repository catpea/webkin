import { EventEmitter } from './EventEmitter.js';

/**
 * EventDelegator
 *
 * - Listens for specified DOM events on a root node (e.g., ShadowRoot).
 * - Delegates by matching event.target or its ancestors for attribute keys (ex: 'data-bs-dismiss').
 * - Emits events with the matched event key (ex: 'data-bs-dismiss') and passes the matching element and original Event.
 * - Usage:
 *     const delegator = new EventDelegator(shadowRoot, ['click', 'keydown']);
 *     delegator.on('data-bs-dismiss', (el, event) => { ... });
 */
export class EventDelegator extends EventEmitter {
  #root;
  #eventTypes;
  #boundHandler;

  constructor(root, eventTypes = ['click']) {
    super();
    this.#root = root;
    this.#eventTypes = eventTypes;
    this.#boundHandler = this.#handleEvent.bind(this);

    for (const type of this.#eventTypes) {
      this.#root.addEventListener(type, this.#boundHandler, true);
      // Use capture to be robust for delegated events.
    }
  }

  /**
   * Register a delegated event listener.
   * @param {string} attrKey ex: 'data-bs-dismiss'
   * @param {function} listener (eventTarget, event)
   * @returns {function} unsubscribe
   */
  on(attrKey, listener) {
    return super.on(attrKey, listener);
  }

  #handleEvent(event) {
    // For each registered attribute, check if event.target or ancestor has it.
    for (const attrKey of this.events.keys()) {
      const match = event.target.closest(`[${attrKey}]`);
      if (match && this.#root.contains(match)) {
        this.emit(attrKey, match, event);
      }
    }
  }

  /**
   * Remove all event listeners and clear events.
   */
  terminate() {
    for (const type of this.#eventTypes) {
      this.#root.removeEventListener(type, this.#boundHandler, true);
    }
    super.terminate();
  }
}
