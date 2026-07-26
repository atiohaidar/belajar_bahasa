/* ==========================================================================
   Learning Language - Main Application Entry Bootstrap
   ========================================================================== */

import { Router } from './router.js';
import { ContextMenu } from './components/context-menu.js';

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
    // Fetch Lessons and Sections Data
    const [sectionsRes, lessonsRes] = await Promise.all([
      fetch('./data/sections.json'),
      fetch('./data/lessons.json')
    ]);

    const sections = await sectionsRes.json();
    const lessons = await lessonsRes.json();

    const gameData = { sections, lessons };

    // Initialize SPA Router
    const router = new Router(container, hudContainer, gameData);

    // Initialize Custom Win98 Context Menu
    ContextMenu.init(router);

    router.navigate('home');

  } catch (err) {
    console.error('Error loading game data:', err);
    container.innerHTML = `
      <div style="padding: 30px; text-align: center; color: white; background: red;">
        <h2>SYSTEM FATAL ERROR</h2>
        <p>Could not load game datasets. Please ensure local web server is running.</p>
        <p>${err.message}</p>
      </div>
    `;
  }
}

document.addEventListener('DOMContentLoaded', initApp);
