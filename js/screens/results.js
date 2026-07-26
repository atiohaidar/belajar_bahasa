/* ==========================================================================
   Learning Language - Results Screen View with Completion Time & Animated Stats
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Icons } from '../utils/icons.js';

export const ResultsScreen = {
  render(container, router, { summary, lesson }) {
    const passed = summary.passed;
    const timeDisplay = summary.timeFormatted || '0s';

    container.innerHTML = `
      <div class="screen-wrapper" style="align-items: center; justify-content: center;">
        <div class="win-window" style="width: 100%; max-width: 500px; margin: auto;">
          <div class="win-titlebar">
            <span style="display: inline-flex; align-items: center; gap: 6px;">
              ${passed ? `${Icons.party(14, '#f1c40f')} LESSON COMPLETED` : `${Icons.heartBroken(14, '#d9534f')} LESSON FAILED`}
            </span>
          </div>

          <div style="padding: 20px; text-align: center; background-color: var(--win-grey);">
            <div style="font-size: 52px; margin-bottom: 10px; animation: bounceIcon 0.6s ease-in-out;">
              ${passed ? Icons.trophy(56, '#f1c40f') : Icons.skull(56, '#d9534f')}
            </div>

            <h2 style="margin: 0 0 10px 0; font-family: var(--font-win-sans); color: ${passed ? 'var(--win-navy)' : 'var(--win-red)'}; font-weight: bold;">
              ${passed ? 'LESSON COMPLETED!' : 'SYSTEM ERROR: RETRY NEEDED'}
            </h2>

            <p style="font-size: 14px; margin-bottom: 20px;">
              ${passed ? `You successfully completed <strong>${lesson.title}</strong>!` : `You ran out of lives on <strong>${lesson.title}</strong>.`}
            </p>

            <!-- Detailed Stats Box including Waktu Pengerjaan -->
            <div class="win-inset" style="padding: 16px; background-color: var(--win-white); margin-bottom: 20px; text-align: left; font-size: 13px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px dashed #ccc; padding-bottom: 6px;">
                <span>${Icons.timer(14, '#f39c12')} Waktu Pengerjaan:</span>
                <strong style="color: var(--win-navy); font-family: var(--font-win-sans); font-size: 14px;">${timeDisplay}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px dashed #ccc; padding-bottom: 6px;">
                <span>🎯 Accuracy Rating:</span>
                <strong>${summary.accuracy}% (${summary.correctCount}/${summary.totalQuestions})</strong>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px dashed #ccc; padding-bottom: 6px;">
                <span>${Icons.star(14, '#f39c12')} Total XP Earned:</span>
                <strong id="xp-counter" style="color: var(--win-green); font-size: 15px;">+${summary.totalXpEarned} XP</strong>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>${Icons.heart(14, '#e74c3c')} Lives Remaining:</span>
                <strong>${summary.livesRemaining} / 3</strong>
              </div>
            </div>

            <button id="btn-continue" class="win-btn win-btn-navy" style="font-size: 15px; padding: 12px 24px; width: 100%;">
              CONTINUE TO MAP ▶
            </button>
          </div>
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
