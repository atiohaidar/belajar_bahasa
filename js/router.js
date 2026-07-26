/* ==========================================================================
   Learning Language - Client-Side SPA Router
   ========================================================================== */

import { TopHUD } from './components/top-hud.js';
import { HomeScreen } from './screens/home.js';
import { MapScreen } from './screens/map.js';
import { ExplanationScreen } from './screens/explanation.js';
import { QuizScreen } from './screens/quiz.js';
import { ResultsScreen } from './screens/results.js';
import { ProfileScreen } from './screens/profile.js';
import { DataLoader } from './utils/data-loader.js';
import { Storage } from './utils/storage.js';

export class Router {
  constructor(containerEl, hudEl, gameData) {
    this.container = containerEl;
    this.hud = hudEl;
    this.data = gameData;
    this.currentRoute = null;
    this.cleanupCallback = null;
  }

  setCleanup(fn) {
    this.cleanupCallback = fn;
  }

  async switchCourse(courseId) {
    try {
      Storage.updateSelectedCourse(courseId);
      const courseData = await DataLoader.loadCourseData(courseId);
      this.data.courseInfo = courseData.courseInfo;
      this.data.sections = courseData.sections;
      this.data.lessons = courseData.lessons;
      this.navigate(this.currentRoute || 'home');
    } catch (err) {
      console.error('Failed to switch course:', err);
    }
  }

  navigate(route, params = {}) {
    if (typeof this.cleanupCallback === 'function') {
      try {
        this.cleanupCallback();
      } catch (err) {
        console.warn('Error during screen cleanup:', err);
      }
      this.cleanupCallback = null;
    }

    this.currentRoute = route;

    // Update Top HUD
    if (this.hud) {
      TopHUD.render(this.hud, this);
    }

    // Dispatch Route Screen
    switch (route) {
      case 'home':
        HomeScreen.render(this.container, this, this.data);
        break;
      case 'map':
        MapScreen.render(this.container, this, this.data);
        break;
      case 'explanation':
        ExplanationScreen.render(this.container, this, params);
        break;
      case 'quiz':
        QuizScreen.render(this.container, this, params);
        break;
      case 'results':
        ResultsScreen.render(this.container, this, params);
        break;
      case 'profile':
        ProfileScreen.render(this.container, this, params);
        break;
      default:
        HomeScreen.render(this.container, this, this.data);
    }
  }
}
