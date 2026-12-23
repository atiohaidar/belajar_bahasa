/* ==========================================================================
   Learning Language - Results Screen View with Completion Time & Animated Stats
   ========================================================================== */

import { SFX } from '../utils/sfx.js';

export const ResultsScreen = {
  render(container, router, { summary, lesson }) {
    const passed = summary.passed;
    const timeDisplay = summary.timeFormatted || '0s';

    container.innerHTML = `
      <div class="screen">
        <div class="screen-body results">
          <p class="status-label ${passed ? 'ok' : 'bad'}">${passed ? 'Completed' : 'Not passed'}</p>
          <h1>${lesson.title}</h1>
          <strong id="xp-counter" class="results-xp">+${summary.totalXpEarned} XP</strong>
          ${passed ? '' : '<p>Try again from the map.</p>'}

          <dl class="stat-list">
            <div><dt>Accuracy</dt><dd>${summary.accuracy}% (${summary.correctCount}/${summary.totalQuestions})</dd></div>
            <div><dt>Time</dt><dd>${timeDisplay}</dd></div>
            <div><dt>Lives</dt><dd>${summary.livesRemaining}/3</dd></div>
          </dl>
        </div>
        <div class="screen-foot">
          <button id="btn-continue" class="btn btn-main">Continue</button>
        </div>
      </div>
    `;

    // XP Animated Count-Up
    const xpCounterEl = container.querySelector('#xp-counter');
    if (xpCounterEl && summary.totalXpEarned > 0) {
      let currentVal = 0;
      const targetVal = summary.totalXpEarned;
      const step = Math.max(1, Math.floor(targetVal / 20));
      const interval = setInterval(() => {
        currentVal = Math.min(targetVal, currentVal + step);
        xpCounterEl.textContent = `+${currentVal} XP`;
        if (currentVal >= targetVal) {
          clearInterval(interval);
        }
      }, 30);
    }

    container.querySelector('#btn-continue').addEventListener('click', () => {
      SFX.playClick();
      router.navigate('map');
    });
  }
};
