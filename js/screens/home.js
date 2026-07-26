/* ==========================================================================
   Learning Language - Fullscreen Home / Title Screen View
   Features Clean Player Profile Card (No Wizard Mascot)
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Progress } from '../engine/progress.js';
import { Storage } from '../utils/storage.js';
import { Dialog } from '../components/dialog.js';
import { Icons } from '../utils/icons.js';

export const HomeScreen = {
  render(container, router, data) {
    const profile = Progress.getProfile();
    const courses = (data && data.courses) ? data.courses : [];
    const activeCourseId = profile.selected_course || 'english';

    container.innerHTML = `
      <div class="screen-wrapper" style="align-items: center; justify-content: center; background: linear-gradient(180deg, #008080 0%, #004d4d 100%); padding: 20px; overflow-y: auto;">
        
        <div style="width: 100%; max-width: 600px; text-align: center; display: flex; flex-direction: column; gap: 16px; align-items: center;">
          
          <!-- Retro Game Title Banner -->
          <div class="win-outset" style="width: 100%; padding: 20px 16px; background-color: #1a5c38 !important; border: 3px solid var(--win-white); box-shadow: 4px 4px 0px #000;">
            <h1 style="font-family: var(--font-win-display); font-size: var(--fs-lg); font-weight: bold; color: var(--win-yellow); margin: 0 0 8px 0; letter-spacing: 1.5px; text-shadow: 2px 2px 0px #000;">
              Learning Language
            </h1>
            <div style="font-family: var(--font-win-sans); font-size: var(--fs-xs); color: #ffd700; letter-spacing: 1px; font-weight: bold;">
              &gt; RETRO MULTI-LANGUAGE SYSTEM &lt;
            </div>
          </div>

          <!-- Course Selector Card -->
          <div class="win-outset" style="padding: 14px; width: 100%; max-width: 420px; background-color: var(--win-grey); text-align: left;">
            <div style="font-size: 11px; font-weight: bold; color: var(--win-navy); font-family: var(--font-win-mono); margin-bottom: 8px;">
              🌐 SELECT LANGUAGE COURSE:
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
              ${courses.map(course => {
                const isActive = course.id === activeCourseId;
                return `
                  <button class="win-btn btn-select-course ${isActive ? 'win-btn-navy' : ''}" data-course-id="${course.id}"
                          style="padding: 10px; text-align: left; display: flex; flex-direction: column; gap: 4px;">
                    <div style="font-size: 14px; font-weight: bold; display: flex; align-items: center; justify-content: space-between;">
                      <span>${course.flag} ${course.name}</span>
                      ${isActive ? '<span style="font-size: 10px; background: #000; color: yellow; padding: 1px 4px; border-radius: 2px;">ACTIVE</span>' : ''}
                    </div>
                    <div style="font-size: 10px; opacity: 0.85; line-height: 1.2;">
                      ${course.nativeName}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Clean Player Profile Status Card -->
          <div class="win-outset" style="padding: 12px; width: 100%; max-width: 420px; background-color: var(--win-grey); text-align: center;">
            <div style="font-family: var(--font-win-sans); font-weight: bold; font-size: 14px; color: var(--win-navy);">
              ${Icons.user(16, 'var(--win-navy)')} PLAYER: ${profile.name.toUpperCase()}
            </div>
            <div style="font-size: 12px; color: var(--win-green); font-weight: bold; margin-top: 4px; display: inline-flex; align-items: center; gap: 6px;">
              ${Icons.star(14, '#f39c12')} LEVEL ${profile.current_level} PLAYER &nbsp;|&nbsp; ${profile.total_xp} XP
            </div>
          </div>

          <!-- Menu Action Buttons -->
          <div style="width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: 10px;">
            <button id="btn-start" class="win-btn win-btn-navy" style="font-size: 15px; padding: 12px; width: 100%;">
              ▶ START QUEST (MAP)
            </button>

            <button id="btn-profile" class="win-btn" style="font-size: 13px; padding: 8px; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px;">
              ${Icons.user(14, 'currentColor')} PLAYER PROFILE & HIGHSCORES
            </button>

            <button id="btn-reset" class="win-btn" style="font-size: 11px; color: var(--win-red); width: 100%;">
              RESET PROGRESS DATA
            </button>
          </div>

        </div>

      </div>
    `;

    // Course selector button click listener
    container.querySelectorAll('.btn-select-course').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetCourseId = btn.getAttribute('data-course-id');
        if (targetCourseId !== activeCourseId) {
          SFX.playClick();
          router.switchCourse(targetCourseId);
        }
      });
    });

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
          router.switchCourse('english');
        }
      });
    });
  }
};
