/* ==========================================================================
   Learning Language - Main Application Entry Bootstrap
   ========================================================================== */

import { Router } from './router.js';
import { ContextMenu } from './components/context-menu.js';
import { DataLoader } from './utils/data-loader.js';
import { Storage } from './utils/storage.js';

async function initApp() {
  const container = document.getElementById('screen-container');
  const hudContainer = document.getElementById('hud-container');
  const clockEl = document.getElementById('systray-clock');

  // Live System Tray Clock Update
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  updateClock();
  setInterval(updateClock, 10000);

  try {
    const profile = Storage.loadProfile();
    const courses = await DataLoader.getCoursesManifest();
    const activeCourseId = profile.selected_course || 'english';
    const courseData = await DataLoader.loadCourseData(activeCourseId);

    const gameData = {
      courses,
      courseInfo: courseData.courseInfo,
      sections: courseData.sections,
      lessons: courseData.lessons
    };

    // Initialize SPA Router
    const router = new Router(container, hudContainer, gameData);

    // Initialize Custom Context Menu
    ContextMenu.init(router);

    router.navigate('home');

  } catch (err) {
    console.error('Error loading game data:', err);
    const isFileProtocol = window.location.protocol === 'file:';
    container.innerHTML = `
      <div class="notice" role="alert">
        <h2>Could not load the lessons</h2>
        ${isFileProtocol ? `
          <p>Browsers block JSON files opened with <code>file://</code>. Run a local web server (Live Server, <code>npx serve .</code> or <code>python -m http.server</code>) and open <code>http://localhost:XXXX</code>.</p>
        ` : `<p>${err.message}</p>`}
        <button onclick="window.location.reload()" class="btn btn-main">Retry</button>
      </div>
    `;
  }
}

document.addEventListener('DOMContentLoaded', initApp);
