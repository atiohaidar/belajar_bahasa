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

export class Router {
  constructor(containerEl, hudEl, gameData) {
    this.container = containerEl;
    this.hud = hudEl;
    this.data = gameData;
    this.currentRoute = null;
  }

  navigate(route, params = {}) {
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
