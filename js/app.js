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

    // Initialize Custom Win98 Context Menu
    ContextMenu.init(router);

    router.navigate('home');

  } catch (err) {
    console.error('Error loading game data:', err);
    const isFileProtocol = window.location.protocol === 'file:';
    container.innerHTML = `
      <div class="win-outset" style="padding: 30px; text-align: center; color: white; background-color: #aa0000 !important; max-width: 540px; margin: 40px auto; border: 2px solid #ffffff; box-shadow: 4px 4px 0px #000000;">
        <h2 style="font-family: var(--font-win-sans); margin: 0 0 10px 0;">SYSTEM FATAL ERROR</h2>
        <p style="font-size: 14px; margin-bottom: 12px;">Could not load game datasets.</p>
        ${isFileProtocol ? `
          <div style="background-color: rgba(0,0,0,0.4); padding: 12px; border: 1px dashed #ffffff; margin: 12px 0; font-size: 12px; text-align: left; line-height: 1.5;">
            <strong>⚠️ Protocol Restriction:</strong> Browser CORS rules block fetching local JSON files directly via the <code>file://</code> protocol.
            <br><br>
            <strong>🛠 Solution:</strong> Please run a local development web server (e.g., Live Server, <code>npx serve .</code>, or <code>python -m http.server</code>) and open <code>http://localhost:XXXX</code>.
          </div>
        ` : `<p style="font-size: 12px; background: rgba(0,0,0,0.3); padding: 8px;">${err.message}</p>`}
        <button onclick="window.location.reload()" class="win-btn" style="margin-top: 15px; padding: 8px 20px; font-weight: bold;">
          ↻ Retry Initialization
        </button>
      </div>
    `;
  }
}

document.addEventListener('DOMContentLoaded', initApp);
