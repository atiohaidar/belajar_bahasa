/* ==========================================================================
   Learning Language - Fullscreen Home / Title Screen View
   Features Clean Player Profile Card (No Wizard Mascot)
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Progress } from '../engine/progress.js';
import { Storage } from '../utils/storage.js';
import { Dialog } from '../components/dialog.js';

export const HomeScreen = {
  render(container, router) {
    const profile = Progress.getProfile();

    container.innerHTML = `
      <div class="screen-wrapper" style="align-items: center; justify-content: center; background: linear-gradient(180deg, #008080 0%, #004d4d 100%); padding: 20px;">
        
        <div style="width: 100%; max-width: 600px; text-align: center; display: flex; flex-direction: column; gap: 20px; align-items: center;">
          
          <!-- Retro Game Title Banner -->
          <div class="win-outset" style="width: 100%; padding: 28px 16px; background-color: #1a5c38 !important; border: 3px solid var(--win-white); box-shadow: 4px 4px 0px #000;">
            <h1 style="font-family: var(--font-win-display); font-size: var(--fs-display); font-weight: bold; color: var(--win-yellow); margin: 0 0 12px 0; letter-spacing: 2px; text-shadow: 3px 3px 0px #000;">
              Learning Language
            </h1>
            <div style="font-family: var(--font-win-mono); font-size: var(--fs-base); color: #ffd700; letter-spacing: 1px;">
              &gt; RETRO LANGUAGE LEARNING GAME &lt;
            </div>
          </div>

          <!-- Clean Player Profile Status Card (No Mascot) -->
          <div class="win-outset" style="padding: 16px; width: 100%; max-width: 380px; background-color: var(--win-grey); text-align: center;">
            <div style="font-size: 44px; margin-bottom: 6px;">👤</div>
            <div style="font-family: var(--font-win-mono); font-weight: bold; font-size: 16px; color: var(--win-navy);">
              ${profile.name.toUpperCase()}
            </div>
            <div style="font-size: 12px; color: var(--win-green); font-weight: bold; margin-top: 4px;">
              LEVEL ${profile.current_level} PLAYER &nbsp;|&nbsp; ${profile.total_xp} XP
            </div>
          </div>

          <!-- Menu Action Buttons -->
          <div style="width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 12px;">
            <button id="btn-start" class="win-btn win-btn-navy" style="font-size: 16px; padding: 14px; width: 100%;">
              ▶ START QUEST (MAP)
            </button>

            <button id="btn-profile" class="win-btn" style="font-size: 14px; padding: 10px; width: 100%;">
              👤 PLAYER PROFILE & HIGHSCORES
            </button>

            <button id="btn-reset" class="win-btn" style="font-size: 12px; color: var(--win-red); width: 100%;">
              ⚠️ RESET PROGRESS DATA
            </button>
          </div>

        </div>

      </div>
    `;

    container.querySelector('#btn-start').addEventListener('click', () => {
      SFX.playClick();
      router.navigate('map');
    });

    container.querySelector('#btn-profile').addEventListener('click', () => {
      SFX.playClick();
      router.navigate('profile');
    });

    container.querySelector('#btn-reset').addEventListener('click', () => {
      SFX.playWrong();
      Dialog.show({
        title: 'CONFIRM RESET',
        message: 'Are you sure you want to reset all your progress, score, and level history?',
        icon: '⚠️',
        cancelText: 'Cancel',
        okText: 'Yes, Reset Data',
        onOk: () => {
          Storage.resetProgress();
          router.navigate('home');
        }
      });
    });
  }
};
