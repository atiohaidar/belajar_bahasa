/* ==========================================================================
   Learning Language - Player Profile & Stats Screen View
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Progress } from '../engine/progress.js';
import { Storage } from '../utils/storage.js';
import { Dialog } from '../components/dialog.js';
import { Icons } from '../utils/icons.js';

export const ProfileScreen = {
  render(container, router) {
    const profile = Progress.getProfile();

    // Calculate badges
    const badges = [
      {
        id: 'badge_first',
        name: 'First Steps',
        icon: Icons.star(32, '#f39c12'),
        desc: 'Complete your 1st lesson',
        unlocked: profile.completed_lessons.length >= 1
      },
      {
        id: 'badge_streak',
        name: 'On Fire',
        icon: Icons.fire(32, '#e67e22'),
        desc: 'Maintain a 3+ day streak',
        unlocked: profile.streak_days >= 3
      },
      {
        id: 'badge_level3',
        name: 'Quest Scholar',
        icon: Icons.trophy(32, '#f1c40f'),
        desc: 'Reach Level 3',
        unlocked: profile.current_level >= 3
      },
      {
        id: 'badge_master',
        name: 'Grammar Master',
        icon: Icons.crown(32, '#f1c40f'),
        desc: 'Complete 5+ lessons',
        unlocked: profile.completed_lessons.length >= 5
      }
    ];

    container.innerHTML = `
      <div class="screen-wrapper">
        <div class="win-window-full">
          
          <!-- Header Bar -->
          <div class="win-titlebar">
            <span style="display: inline-flex; align-items: center; gap: 6px;">
              ${Icons.user(14, 'var(--win-white)')} PLAYER PROFILE & HIGHSCORES
            </span>
            <button id="btn-close" class="win-title-btn">X</button>
          </div>

          <!-- Content Body -->
          <div class="window-body-scroll">
            
            <div style="max-width: 600px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 16px;">
              
              <!-- Profile Info Card -->
              <div class="win-outset" style="padding: 16px; background-color: var(--win-grey);">
                <div style="font-weight: bold; font-size: 13px; color: var(--win-navy); margin-bottom: 12px;">
                  EDIT PLAYER NAME
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                  <input type="text" id="input-player-name" class="win-input-text" value="${profile.name}" placeholder="Enter name..." style="flex: 1; font-size: 14px;">
                  <button id="btn-save-name" class="win-btn win-btn-navy" style="white-space: nowrap;">
                    Save Name
                  </button>
                </div>
              </div>

              <!-- Stats Grid Card -->
              <div class="win-outset" style="padding: 16px; background-color: var(--win-grey);">
                <div style="font-weight: bold; font-size: 13px; color: var(--win-navy); margin-bottom: 12px;">
                  STATISTICS OVERVIEW
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px;">
                  
                  <div class="win-inset" style="padding: 12px; text-anchor: middle; text-align: center;">
                    <div style="margin-bottom: 4px;">${Icons.star(24, '#f39c12')}</div>
                    <div style="font-size: 18px; font-weight: bold; color: var(--win-green);">${profile.current_level}</div>
                    <div style="font-size: 11px; color: #555;">CURRENT LEVEL</div>
                  </div>

                  <div class="win-inset" style="padding: 12px; text-anchor: middle; text-align: center;">
                    <div style="margin-bottom: 4px;">${Icons.gem(24, '#3498db')}</div>
                    <div style="font-size: 18px; font-weight: bold; color: var(--win-navy);">${profile.total_xp}</div>
                    <div style="font-size: 11px; color: #555;">TOTAL XP</div>
                  </div>

                  <div class="win-inset" style="padding: 12px; text-anchor: middle; text-align: center;">
                    <div style="margin-bottom: 4px;">${Icons.fire(24, '#e67e22')}</div>
                    <div style="font-size: 18px; font-weight: bold; color: var(--win-red);">${profile.streak_days}</div>
                    <div style="font-size: 11px; color: #555;">DAILY STREAK</div>
                  </div>

                  <div class="win-inset" style="padding: 12px; text-anchor: middle; text-align: center;">
                    <div style="margin-bottom: 4px;">${Icons.book(24, '#8e44ad')}</div>
                    <div style="font-size: 18px; font-weight: bold; color: var(--win-black);">${profile.completed_lessons.length}</div>
                    <div style="font-size: 11px; color: #555;">LESSONS COMPLETED</div>
                  </div>

                </div>
              </div>

              <!-- Achievements & Badges Card -->
              <div class="win-outset" style="padding: 16px; background-color: var(--win-grey);">
                <div style="font-weight: bold; font-size: 13px; color: var(--win-navy); margin-bottom: 12px;">
                  ACHIEVEMENT BADGES
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
                  ${badges.map(b => `
                    <div class="win-inset" style="padding: 10px; display: flex; gap: 12px; align-items: center; opacity: ${b.unlocked ? 1 : 0.45}; background-color: ${b.unlocked ? '#ffffee' : '#e0e0e0'};">
                      <div>${b.icon}</div>
                      <div>
                        <div style="font-weight: bold; font-size: 13px; color: ${b.unlocked ? 'var(--win-navy)' : '#666'}; display: flex; align-items: center; gap: 4px;">
                          ${b.name} ${b.unlocked ? Icons.check(14, 'var(--win-green)') : '🔒'}
                        </div>
                        <div style="font-size: 11px; color: #555;">${b.desc}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

            </div>

          </div>

          <!-- Fixed Footer -->
          <div class="window-footer-fixed">
            <span>Status: Profile Active</span>
            <button id="btn-back" class="win-btn win-btn-navy">
              ◀ Back to Menu
            </button>
          </div>

        </div>
      </div>
    `;

    container.querySelector('#btn-close').addEventListener('click', () => router.navigate('home'));
    container.querySelector('#btn-back').addEventListener('click', () => router.navigate('home'));

    // Save Name handler
    container.querySelector('#btn-save-name').addEventListener('click', () => {
      const nameInput = container.querySelector('#input-player-name').value.trim();
      if (!nameInput) return;
      Storage.updateName(nameInput);
      SFX.playCorrect();
      Dialog.show({
        title: 'PROFILE UPDATED',
        message: `Player name successfully saved as "<strong>${nameInput}</strong>"!`,
        icon: '✓',
        onOk: () => router.navigate('profile')
      });
    });
  }
};
