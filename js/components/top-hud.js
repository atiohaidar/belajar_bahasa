/* ==========================================================================
   Learning Language - Fullscreen Retro Game HUD Header
   ========================================================================== */

import { Progress } from '../engine/progress.js';
import { SFX } from '../utils/sfx.js';

export const TopHUD = {
  render(containerEl, router) {
    const profile = Progress.getProfile();

    containerEl.innerHTML = `
      <header class="top-hud">
        <div style="display: flex; align-items: center; gap: 8px;">
          <div style="font-family: var(--font-win-display); font-weight: bold; font-size: var(--fs-xs); color: var(--win-green); letter-spacing: 0.5px;">
            🎮 Learning Language
          </div>

          <!-- Clickable Profile Trigger -->
          <button id="btn-hud-profile" class="hud-stat-box" style="color: var(--win-navy); cursor: pointer;" title="Open Profile">
            👤 <span>${profile.name}</span>
          </button>

          <!-- Level & XP Box -->
          <button id="btn-hud-stats" class="hud-stat-box" style="color: var(--win-green); cursor: pointer;" title="View Stats">
            ⭐ <span>LVL ${profile.current_level}</span> (${profile.total_xp} XP)
          </button>
        </div>

        <div style="display: flex; align-items: center; gap: 8px;">
          <div class="hud-stat-box" style="color: #d9534f;">
            🔥 <span>${profile.streak_days} ${profile.streak_days === 1 ? 'DAY' : 'DAYS'}</span>
          </div>
        </div>
      </header>
    `;

    // Click handlers to open Profile Screen
    if (router) {
      containerEl.querySelector('#btn-hud-profile').addEventListener('click', () => {
        SFX.playClick();
        router.navigate('profile');
      });

      containerEl.querySelector('#btn-hud-stats').addEventListener('click', () => {
        SFX.playClick();
        router.navigate('profile');
      });
    }
  }
};
