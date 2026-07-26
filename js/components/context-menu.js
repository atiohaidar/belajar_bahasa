/* ==========================================================================
   Learning Language - Custom Win98 Retro Right-Click Context Menu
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
    this.menuEl.id = 'win-context-menu';
    this.menuEl.className = 'win-window win-context-menu';
    this.menuEl.style.display = 'none';
    this.menuEl.style.position = 'fixed';
    this.menuEl.style.zIndex = '10000';

    this.menuEl.innerHTML = `
      <div class="win-context-header">
        Learning Language
      </div>
      <div class="win-context-divider"></div>
      <button class="win-context-item" id="ctx-home">
        🏠 Go to Home
      </button>
      <button class="win-context-item" id="ctx-map">
        🗺️ World Map
      </button>
      <button class="win-context-item" id="ctx-profile">
        👤 Player Profile
      </button>
      <div class="win-context-divider"></div>
      <button class="win-context-item" id="ctx-about">
        ℹ️ About Game
      </button>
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
      Dialog.show({
        title: 'ABOUT ENGLISH QUEST \'98',
        message: 'English Quest \'98 v1.0<br>Retro Hybrid Language Learning System.<br><br>© 2026 Retro English Systems Inc.',
        icon: '🎮'
      });
    });
  },

  show(x, y) {
    if (!this.menuEl) return;
    SFX.playClick();

    // Ensure menu stays within screen bounds
    const menuWidth = 180;
    const menuHeight = 160;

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
