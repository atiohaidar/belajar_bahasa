/* ==========================================================================
   Learning Language - Home Screen View
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Progress } from '../engine/progress.js';
import { Icons } from '../utils/icons.js';

export const HomeScreen = {
  render(container, router, data) {
    const profile = Progress.getProfile();
    const courses = (data && data.courses) ? data.courses : [];
    const activeCourseId = profile.selected_course || 'english';

    container.innerHTML = `
      <div class="screen">
        <div class="screen-body home">

          <button id="btn-profile" class="player" aria-label="Profile, ${profile.name}, level ${profile.current_level}, ${profile.total_xp} XP, ${profile.streak_days} day streak">
            <span class="player-name">${profile.name}</span>
            <span class="player-stats">
              <span>Level ${profile.current_level}</span>
              <span>${profile.total_xp} XP</span>
              <span>${Icons.fire(15)} ${profile.streak_days} ${profile.streak_days === 1 ? 'day' : 'days'}</span>
            </span>
          </button>

          <div class="course-list" role="group" aria-label="Language course">
            ${courses.map(course => {
              const isActive = course.id === activeCourseId;
              return `
                <button class="course btn-select-course ${isActive ? 'active' : ''}" data-course-id="${course.id}" aria-pressed="${isActive}">
                  <span class="course-flag" aria-hidden="true">${course.flag}</span>
                  <span class="course-name">${course.name}${course.nativeName !== course.name ? `<small>${course.nativeName}</small>` : ''}</span>
                  ${isActive ? Icons.check(22) : ''}
                </button>
              `;
            }).join('')}
          </div>

        </div>
        <div class="screen-foot">
          <button id="btn-start" class="btn btn-main">Start</button>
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
  }
};
