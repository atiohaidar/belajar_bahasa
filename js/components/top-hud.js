/* ==========================================================================
   Learning Language - Home Header with Menu
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Icons } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { ContextMenu } from './context-menu.js';
import { Dialog } from './dialog.js';

export const TopHUD = {
  render(containerEl, router) {
    // The other screens have their own header
    if (!router || router.currentRoute !== 'home') {
      containerEl.innerHTML = '';
      return;
    }

    containerEl.innerHTML = `
      <header class="screen-head">
        <h1>Learning Language</h1>
        <button id="btn-menu" class="icon-btn" aria-label="Menu" aria-haspopup="dialog">${Icons.more()}</button>
      </header>
      <dialog id="home-menu" class="menu" aria-label="Menu">
        <button id="btn-about" class="menu-row">About</button>
        <button id="btn-reset" class="menu-row danger">Reset progress</button>
      </dialog>
    `;

    const menu = containerEl.querySelector('#home-menu');

    containerEl.querySelector('#btn-menu').addEventListener('click', () => {
      SFX.playClick();
      menu.showModal();
    });

    menu.addEventListener('click', (e) => {
      // A click on the backdrop lands on the dialog itself
      if (e.target !== menu) return;
      const box = menu.getBoundingClientRect();
      const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
      if (!inside) menu.close();
    });

    containerEl.querySelector('#btn-about').addEventListener('click', () => {
      SFX.playClick();
      menu.close();
      ContextMenu.showAbout();
    });

    containerEl.querySelector('#btn-reset').addEventListener('click', () => {
      SFX.playWrong();
      menu.close();
      Dialog.show({
        title: 'Reset progress?',
        message: 'All your progress, score and level history will be deleted.',
        cancelText: 'Cancel',
        okText: 'Reset',
        danger: true,
        onOk: () => {
          Storage.resetProgress();
          router.switchCourse('english');
        }
      });
    });
  }
};
