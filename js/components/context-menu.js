/* ==========================================================================
   Learning Language - Right-Click Context Menu
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Dialog } from './dialog.js';

export const ContextMenu = {
  menuEl: null,
  router: null,

  init(router) {
    this.router = router;
    this.createMenuDOM();

    // Prevent default context menu globally inside the app
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.show(e.clientX, e.clientY);
    });

    // Close context menu on any left-click or ESC key
    document.addEventListener('click', (e) => {
      if (this.menuEl && !this.menuEl.contains(e.target)) {
        this.hide();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hide();
      }
    });
  },

  createMenuDOM() {
    if (this.menuEl) return;

    this.menuEl = document.createElement('div');
    this.menuEl.id = 'context-menu';
    this.menuEl.className = 'menu context-menu';
    this.menuEl.style.display = 'none';
    this.menuEl.style.position = 'fixed';
    this.menuEl.style.zIndex = '10000';

    this.menuEl.innerHTML = `
      <button class="menu-row" id="ctx-home">Home</button>
      <button class="menu-row" id="ctx-map">World map</button>
      <button class="menu-row" id="ctx-profile">Profile</button>
      <button class="menu-row" id="ctx-about">About</button>
    `;

    document.body.appendChild(this.menuEl);

    // Attach Action Listeners
    this.menuEl.querySelector('#ctx-home').addEventListener('click', () => {
      SFX.playClick();
      this.hide();
      if (this.router) this.router.navigate('home');
    });

    this.menuEl.querySelector('#ctx-map').addEventListener('click', () => {
      SFX.playClick();
      this.hide();
      if (this.router) this.router.navigate('map');
    });

    this.menuEl.querySelector('#ctx-profile').addEventListener('click', () => {
      SFX.playClick();
      this.hide();
      if (this.router) this.router.navigate('profile');
    });

    this.menuEl.querySelector('#ctx-about').addEventListener('click', () => {
      SFX.playClick();
      this.hide();
      this.showAbout();
    });
  },

  showAbout() {
    Dialog.show({
      title: 'Learning Language',
      message: 'Version 1.0'
    });
  },

  show(x, y) {
    if (!this.menuEl) return;
    SFX.playClick();

    // Ensure menu stays within screen bounds
    const menuWidth = 180;
    const menuHeight = 200;

    const posX = Math.min(x, window.innerWidth - menuWidth - 10);
    const posY = Math.min(y, window.innerHeight - menuHeight - 10);

    this.menuEl.style.left = `${Math.max(5, posX)}px`;
    this.menuEl.style.top = `${Math.max(5, posY)}px`;
    this.menuEl.style.display = 'block';
  },

  hide() {
    if (this.menuEl) {
      this.menuEl.style.display = 'none';
    }
  }
};
