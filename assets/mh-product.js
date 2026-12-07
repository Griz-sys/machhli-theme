// Machhli product page helpers: size guide drawer + mobile sticky add to cart.
if (!customElements.get('mh-size-guide')) {
  customElements.define(
    'mh-size-guide',
    class MhSizeGuide extends HTMLElement {
      connectedCallback() {
        const dialog = this.querySelector('dialog');
        this.querySelector('.mh-size-guide__open').addEventListener('click', () => dialog.showModal());
        this.querySelector('.mh-drawer__close').addEventListener('click', () => dialog.close());
        // Click on the backdrop (outside the panel) closes it.
        dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
      }
    }
  );
}

if (!customElements.get('mh-sticky-atc')) {
  customElements.define(
    'mh-sticky-atc',
    class MhStickyAtc extends HTMLElement {
      connectedCallback() {
        this.button = this.querySelector('button');
        this.observe();
      }

      observe() {
        const main = document.getElementById(this.dataset.buttonId);
        if (!main) return;
        this.io?.disconnect();
        this.mo?.disconnect();
        this.io = new IntersectionObserver(([e]) => {
          const past = !e.isIntersecting && e.boundingClientRect.top < 0;
          this.classList.toggle('is-visible', past);
          this.setAttribute('aria-hidden', String(!past));
          this.button.tabIndex = past ? 0 : -1;
        });
        this.io.observe(main);
        const sync = () => {
          this.button.disabled = main.disabled;
          const label = main.querySelector('span');
          const text = label?.textContent.trim();
          // Compare first: writing the same text would trigger the observer again (loop).
          if (text && this.button.textContent !== text) this.button.textContent = text;
        };
        // Dawn replaces the button on variant change, so re-bind when it disappears.
        this.mo = new MutationObserver(() => (main.isConnected ? sync() : this.observe()));
        this.mo.observe(main, { attributes: true, childList: true, subtree: true });
        this.mo.observe(main.closest('product-info') || document.body, { childList: true, subtree: true });
        sync();
      }

      disconnectedCallback() {
        this.io?.disconnect();
        this.mo?.disconnect();
      }
    }
  );
}
