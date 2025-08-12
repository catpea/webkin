import { xtree as html } from '#xml';

import { HTMLComponent, register } from '../Util.js';


export class Offcanvas extends HTMLComponent {

  constructor() {
    super();
    // Attach shadow DOM
    const shadow = this.attachShadow({ mode: 'open' });

    const tree = html`
      <style>
        :host {

          --offcanvas-z: 1100;
          --offcanvas-bg: #fff;
          --offcanvas-backdrop-bg: rgba(0,0,0,0.5);
          --offcanvas-transition: transform 0.35s cubic-bezier(.4,0,.2,1);
          --offcanvas-width: 320px;

          position: fixed;
          inset: 0 auto 0 0;
          width: var(--offcanvas-width);
          max-width: 100vw;
          height: 100%;
          background: var(--offcanvas-bg);
          box-shadow: 2px 0 24px 0 rgba(0,0,0,0.18);
          z-index: var(--offcanvas-z);
          transform: translateX(-100%);
          transition: var(--offcanvas-transition);
          display: block;
          outline: none;
          border: none;
          will-change: transform;

        }

        :host([open]) {
          transform: translateX(0);
        }

        .offcanvas-backdrop {
          position: fixed;
          inset: 0;
          z-index: calc(var(--offcanvas-z) - 1);
          background: var(--offcanvas-backdrop-bg);
          opacity: 1;
          transition: opacity 0.25s;
          pointer-events: auto;
        }

        .offcanvas-backdrop.hide {
          opacity: 0;
          pointer-events: none;
        }

        ::slotted([slot="header"]) {
          display: block;
          padding: 1rem;
          font-weight: bold;
          border-bottom: 1px solid #eee;
        }

        ::slotted([slot="footer"]) {
          display: block;
          padding: 1rem;
          border-top: 1px solid #eee;
          background: #fafbfc;
        }

        .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(1px,1px,1px,1px); }

      </style>

      <div id="backdrop" class="offcanvas-backdrop hide" part="backdrop" hidden></div>

      <slot name="header"></slot>
      <button part="dismiss" id="dismiss" class="visually-hidden" aria-label="Close" data-dismiss="offcanvas"></button>
      <slot></slot>
      <slot name="footer"></slot>

    `;

    const offcanvasElement = tree.appendInto(shadow);

    this.#backdropEl = shadow.getElementById('backdrop');
    // Dismiss button for accessibility (Tab trap)
    shadow.getElementById('dismiss').addEventListener('click', () => this.hide());
  }

  show(){

  }

  hide(){

  }

  toggle(force){

  }

}

register('offcanvas', Offcanvas)
