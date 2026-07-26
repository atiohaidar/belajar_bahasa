/* ==========================================================================
   Learning Language - Fullscreen Retro Game HUD Header
   ========================================================================== */

import { Progress } from '../engine/progress.js';
import { SFX } from '../utils/sfx.js';
import { Icons } from '../utils/icons.js';

export const TopHUD = {
  render(containerEl, router) {
    const profile = Progress.getProfile();
    const courseInfo = (router && router.data && router.data.courseInfo) ? router.data.courseInfo : { flag: '🇬🇧', name: 'English' };

    containerEl.innerHTML = `
      <header class="top-hud">
        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <div style="font-family: var(--font-win-display); font-weight: bold; font-size: var(--fs-xs); color: var(--win-green); letter-spacing: 0.5px; display: flex; align-items: center; gap: 6px;">
            ${Icons.game(14, 'var(--win-green)')} Learning Language
          </div>

          <!-- Active Language Badge -->
          <div class="hud-stat-box" style="color: var(--win-navy); font-weight: bold;" title="Active Course">
            <span>${courseInfo.flag || '🇬🇧'} ${courseInfo.name || 'English'}</span>
          </div>

          <!-- Clickable Profile Trigger -->
          <button id="btn-hud-profile" class="hud-stat-box" style="color: var(--win-navy); cursor: pointer;" title="Open Profile">
            ${Icons.user(14, 'var(--win-navy)')} <span>${profile.name}</span>
          </button>

          <!-- Level & XP Box -->
          <button id="btn-hud-stats" class="hud-stat-box" style="color: var(--win-green); cursor: pointer;" title="View Stats">
            ${Icons.star(14, '#f39c12')} <span>LVL ${profile.current_level}</span> (${profile.total_xp} XP)
          </button>
        </div>

        <div style="display: flex; align-items: center; gap: 8px;">
          <div class="hud-stat-box" style="color: #d9534f;">
            ${Icons.fire(14, '#d9534f')} <span>${profile.streak_days} ${profile.streak_days === 1 ? 'DAY' : 'DAYS'}</span>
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
