MERGE SHOW HIDE TOGGLE TO THE ELEMENT
REINVENT THE FRAMEWORK WITH const delegator = new EventDelegator(offcanvasElement, ['click', 'keydown']);



import {xtree } from '#xml';

import { Component, componentPrefix, copyStylesheetsToShadow } from '../Component.js';
import { EventDelegator } from '../EventDelegator.js';

// OffcanvasSidebarController.js
// Simple, dependency-free Offcanvas controller for shadow DOM or any parent node.
// Usage: new OffcanvasSidebarController(container, { selector: '.offcanvas', backdrop: true, keyboard: true, scroll: false });
// See example at end.

export class OffcanvasSidebarController {
  #container
  #config
  #offcanvas
  #backdrop
  #isShown = false
  #lastActiveElement = null
  #keydownHandler
  #backdropClickHandler

  constructor(
    container,
    {
      selector = '.offcanvas',
      backdrop = true,
      keyboard = true,
      scroll = false
    } = {}
  ) {
    this.#container = container
    this.#config = { selector, backdrop, keyboard, scroll }

    // Find the offcanvas element inside the container
    this.#offcanvas = this.#container.querySelector(selector)
    if (!this.#offcanvas) throw new Error('No offcanvas element found in container.')

    this.#keydownHandler = this.#onKeydown.bind(this)
    this.#backdropClickHandler = this.#onBackdropClick.bind(this)
  }

  show() {
    if (this.#isShown) return
    this.#isShown = true

    this.#lastActiveElement = document.activeElement

    // Backdrop
    if (this.#config.backdrop) {
      this.#showBackdrop()
    }

    if (!this.#config.scroll) {
      document.body.style.overflow = 'hidden'
    }

    this.#offcanvas.setAttribute('aria-modal', 'true')
    this.#offcanvas.setAttribute('role', 'dialog')
    this.#offcanvas.classList.add('show')

    // Trap focus
    this.#trapFocus()

    // Listen for Escape key
    if (this.#config.keyboard) {
      this.#offcanvas.addEventListener('keydown', this.#keydownHandler)
    }

  }

  hide() {
    if (!this.#isShown) return
    this.#isShown = false

    this.#offcanvas.classList.remove('show')
    this.#offcanvas.removeAttribute('aria-modal')
    this.#offcanvas.removeAttribute('role')

    // Remove Backdrop
    this.#removeBackdrop()

    if (!this.#config.scroll) {
      document.body.style.overflow = ''
    }

    // Restore focus
    if (this.#lastActiveElement) {
      this.#lastActiveElement.focus()
      this.#lastActiveElement = null
    }

    // Remove focus trap and keyboard handler
    this.#offcanvas.removeEventListener('keydown', this.#keydownHandler)
  }

  toggle() {
    if (this.#isShown) {
      this.hide()
    } else {
      this.show()
    }
  }

  // Private methods
  #showBackdrop() {
    if (!this.#backdrop) {
      this.#backdrop = document.createElement('div')
      this.#backdrop.className = 'offcanvas-backdrop'
      Object.assign(this.#backdrop.style, {
        position: 'fixed',
        inset: '0',
        zIndex: '1040',
        background: 'rgba(0,0,0,0.5)',
        opacity: '1',
        transition: 'opacity 0.2s'
      })
      this.#backdrop.addEventListener('click', this.#backdropClickHandler)
      this.#container.appendChild(this.#backdrop)
    }
  }

  #removeBackdrop() {
    if (this.#backdrop) {
      this.#backdrop.removeEventListener('click', this.#backdropClickHandler)
      this.#backdrop.remove()
      this.#backdrop = null
    }
  }

  #onBackdropClick(e) {
    this.hide()
  }

  #onKeydown(e) {
    if (e.key === 'Escape') {
      this.hide()
    }
    // Trap focus inside offcanvas
    if (e.key === 'Tab') {
      this.#maintainFocus(e)
    }
  }

  #trapFocus() {
    // Try to focus first focusable element or the dialog itself
    const focusable = this.#offcanvas.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    if (first) {
      first.focus()
    } else {
      this.#offcanvas.setAttribute('tabindex', '-1')
      this.#offcanvas.focus()
    }
  }

  #maintainFocus(e) {
    const focusable = this.#offcanvas.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const nodes = Array.from(focusable)
    if (nodes.length === 0) {
      e.preventDefault()
      return
    }
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      last.focus()
      e.preventDefault()
    } else if (!e.shiftKey && document.activeElement === last) {
      first.focus()
      e.preventDefault()
    }
  }
}


export class OffcanvasSidebar extends Component {


  // Specify observed attributes so that
  // attributeChangedCallback will work
  static get observedAttributes() {
    return ["color", "size"];
  }

  constructor() {
    // Always call super first in constructor
    super();

    const shadow = this.attachShadow({ mode: "open" });

    const styles = `
      .x-menu { }
    `;
    // shadow.adoptedStyleSheets = [...document.adoptedStyleSheets, (new CSSStyleSheet()).replaceSync(styles.trim()) ];
    copyStylesheetsToShadow(shadow)

    const tree = xtree`
      <div class="offcanvas offcanvas-start show" data-bs-backdrop="static" tabindex="-1" id="staticBackdrop" aria-labelledby="staticBackdropLabel">

        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="staticBackdropLabel">Offcanvas</h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div class="offcanvas-body">
          <div>I will not close if you click outside of me.</div>
        </div>

      </div>
    `;
    console.log(tree);

    const style = document.createElement("style");
    shadow.appendChild(style);

    // const div = document.createElement("div");
    // this.offcanvasElement = tree.appendInto(div);

    // shadow.appendChild(div);
    const offcanvasElement = tree.appendInto(shadow);

    console.warn( offcanvasElement)

    const controller = new OffcanvasSidebarController(this.shadowRoot, {
      selector: '.offcanvas',
      backdrop: true,
      keyboard: true,
      scroll: false
    });
    shadow.querySelector("style")

    // toggleButton.addEventListener('click', () => controller.toggle())
    // closeButton.addEventListener('click', () => controller.hide())

    const delegator = new EventDelegator(offcanvasElement, ['click', 'keydown']);
    delegator.on('data-bs-dismiss', (el, event) => {
      console.log( {el, event} );
      controller.toggle();
    });
    delegator.on('data-bs-backdrop', (el, event) => {
      console.log( {el, event} );
    });

  }

  #updateStyle(){

  }


  fromHTML(){}
  fromObjectArray(items){

  }







  connectedCallback() {
    console.log("Custom square element added to page.");
    this.#updateStyle(this);


// Example usage (in a web component or any JS module):
/*
const controller = new OffcanvasSidebarController(this.shadowRoot, {
  selector: '.offcanvas',
  backdrop: true,
  keyboard: true,
  scroll: false
})

toggleButton.addEventListener('click', () => controller.toggle())
closeButton.addEventListener('click', () => controller.hide())
*/




  }

  disconnectedCallback() {
    console.log("Custom square element removed from page.");
  }

  adoptedCallback() {
    console.log("Custom square element moved to new page.");
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log("Custom square element attributes changed.");
    this.#updateStyle(this);
  }
}

customElements.define(componentPrefix('offcanvas-sidebar'), OffcanvasSidebar);
