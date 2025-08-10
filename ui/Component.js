const PREFIX = 'nocturna';

export class Component extends HTMLElement {

}

export function componentPrefix(name) {
  return [PREFIX, name].join('-');
}

export function copyStylesheetsToShadow(shadowRoot) {
    const hostStylesheets = document.styleSheets;
    const adoptedStylesheets = [];

    for (let i = 0; i < hostStylesheets.length; i++) {
        const sheet = hostStylesheets[i];

        // Check if the stylesheet is accessible (CORS issues may apply)
        if (sheet.cssRules) {
            const newStyleSheet = new CSSStyleSheet();
            newStyleSheet.replaceSync(Array.from(sheet.cssRules).map(rule => rule.cssText).join(' '));
            adoptedStylesheets.push(newStyleSheet);
        }
    }

    // Adopt the stylesheets into the shadow root
    shadowRoot.adoptedStyleSheets = adoptedStylesheets;
}
