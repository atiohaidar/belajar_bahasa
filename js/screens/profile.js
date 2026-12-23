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
        icon: Icons.star(28),
        desc: 'Complete your 1st lesson',
        unlocked: profile.completed_lessons.length >= 1
      },
      {
        id: 'badge_streak',
        name: 'On Fire',
        icon: Icons.fire(28),
        desc: 'Maintain a 3+ day streak',
        unlocked: profile.streak_days >= 3
      },
      {
        id: 'badge_level3',
        name: 'Quest Scholar',
        icon: Icons.trophy(28),
        desc: 'Reach Level 3',
        unlocked: profile.current_level >= 3
      },
      {
        id: 'badge_master',
        name: 'Grammar Master',
        icon: Icons.crown(28),
        desc: 'Complete 5+ lessons',
        unlocked: profile.completed_lessons.length >= 5
      }
    ];

    container.innerHTML = `
      <div class="screen">
        <header class="screen-head">
          <button id="btn-close" class="icon-btn" aria-label="Home">${Icons.back()}</button>
          <h1>Profile</h1>
        </header>

        <div class="screen-body profile">
          <div>
            <label for="input-player-name">Name</label>
            <div class="field-row">
              <input type="text" id="input-player-name" class="field" value="${profile.name}">
              <button id="btn-save-name" class="btn btn-main">Save</button>
            </div>
          </div>

          <dl class="stat-grid">
            <div><dt>Level</dt><dd>${profile.current_level}</dd></div>
            <div><dt>XP</dt><dd>${profile.total_xp}</dd></div>
            <div><dt>Day streak</dt><dd>${profile.streak_days}</dd></div>
            <div><dt>Lessons</dt><dd>${profile.completed_lessons.length}</dd></div>
          </dl>

          <section>
            <h2>Badges</h2>
            <ul class="badges">
              ${badges.map(b => `
                <li class="${b.unlocked ? 'unlocked' : ''}">
                  ${b.icon}
                  <span><b>${b.name}</b><small>${b.desc}</small></span>
                  <span class="status-label ${b.unlocked ? 'ok' : ''}">${b.unlocked ? 'Earned' : 'Locked'}</span>
                </li>
              `).join('')}
            </ul>
          </section>
        </div>
      </div>
    `;

    container.querySelector('#btn-close').addEventListener('click', () => router.navigate('home'));

    // Save Name handler
    container.querySelector('#btn-save-name').addEventListener('click', () => {
      const nameInput = container.querySelector('#input-player-name').value.trim();
      if (!nameInput) return;
      Storage.updateName(nameInput);
      SFX.playCorrect();
      Dialog.show({
        title: 'Name saved',
        message: nameInput,
        onOk: () => router.navigate('profile')
      });
    });
  }
};
