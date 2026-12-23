/* ==========================================================================
   Learning Language - Fullscreen Grammar Explanation View
   Features Dual Speed Speech Playback (Normal & Slow)
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Speech } from '../utils/speech.js';
import { Icons } from '../utils/icons.js';

export const ExplanationScreen = {
  render(container, router, { lesson }) {
    const exp = lesson.explanation;

    container.innerHTML = `
      <div class="screen">
        <header class="screen-head">
          <button id="btn-close" class="icon-btn" aria-label="Close">${Icons.close()}</button>
          <h1>${lesson.title}</h1>
        </header>

        <div class="screen-body lesson">
          <div class="question">
            <p class="lesson-rule">${exp.rule}</p>
            <div class="speak">
              <button id="btn-audio" class="btn btn-line btn-square" aria-label="Listen">${Icons.listen()}</button>
              <button id="btn-slow" class="btn btn-line">Slow</button>
            </div>
          </div>

          ${exp.examples.map(ex => `
            <div class="example">
              <p><span class="status-label ok">Correct</span> ${ex.correct}</p>
              <p><span class="status-label bad">Incorrect</span> ${ex.incorrect}</p>
              <p class="note">${ex.note}</p>
            </div>
          `).join('')}

          ${exp.context ? `<p class="hint-box">${exp.context}</p>` : ''}
        </div>

        <div class="screen-foot">
          <button id="btn-start-quiz" class="btn btn-main">Start quiz</button>
        </div>
      </div>
    `;

    container.querySelector('#btn-close').addEventListener('click', () => router.navigate('map'));

    const speechLang = (router && router.data && router.data.courseInfo) ? router.data.courseInfo.speechLang : 'en-US';

    container.querySelector('#btn-audio').addEventListener('click', () => {
      Speech.speak(exp.rule, speechLang);
    });

    container.querySelector('#btn-slow').addEventListener('click', () => {
      Speech.speakSlow(exp.rule, speechLang);
    });

    container.querySelector('#btn-start-quiz').addEventListener('click', () => {
      SFX.playClick();
      router.navigate('quiz', { lesson });
    });
  }
};
