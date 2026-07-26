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
      <div class="screen-wrapper">
        <div class="win-window-full">
          
          <!-- Titlebar -->
          <div class="win-titlebar">
            <span style="display: inline-flex; align-items: center; gap: 6px;">
              ${Icons.book(14, 'var(--win-white)')} GUIDE.EXE - MINI LESSON: ${lesson.title.toUpperCase()}
            </span>
            <button id="btn-close" class="win-title-btn" title="Close">X</button>
          </div>

          <!-- Content Body -->
          <div class="window-body-scroll">
            <div class="win-inset" style="padding: 20px; background-color: var(--win-white); flex: 1;">
              
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--win-navy); padding-bottom: 10px; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
                <h2 style="margin: 0; font-family: var(--font-win-sans); font-size: 18px; color: var(--win-navy); font-weight: bold;">
                  CONCEPT: ${lesson.title}
                </h2>
                <div style="display: flex; gap: 6px;">
                  <button id="btn-audio" class="btn-speaker" title="Listen Normal Speed">
                    ${Icons.speaker(13, 'currentColor')} <span style="font-size:11px; font-weight:bold;">Listen</span>
                  </button>
                  <button id="btn-slow" class="btn-speaker" title="Listen Slow Speed">
                    ${Icons.slow(13, 'currentColor')} <span style="font-size:11px; font-weight:bold;">Slow</span>
                  </button>
                </div>
              </div>

              <div style="margin-bottom: 20px;">
                <h4 style="margin: 0 0 6px 0; color: var(--win-black); font-size: 14px;">Key Rule:</h4>
                <p style="margin: 0; font-size: 14px; line-height: 1.5; font-family: var(--font-win-sans);">
                  ${exp.rule}
                </p>
              </div>

              <!-- Examples Box -->
              <div class="win-outset" style="padding: 14px; background-color: var(--win-light-grey); margin-bottom: 16px;">
                <div style="font-weight: bold; font-size: 12px; margin-bottom: 10px; color: var(--win-navy);">
                  EXAMPLES COMPARISON
                </div>
                ${exp.examples.map(ex => `
                  <div style="margin-bottom: 10px; font-size: 13px;">
                    <div style="color: var(--win-green); font-weight: bold; font-family: var(--font-win-sans); display: inline-flex; align-items: center; gap: 4px;">
                      ${Icons.check(14, 'var(--win-green)')} Correct: "${ex.correct}"
                    </div>
                    <div style="color: var(--win-red); font-weight: bold; font-family: var(--font-win-sans); display: inline-flex; align-items: center; gap: 4px; margin-top: 2px;">
                      ${Icons.cross(14, 'var(--win-red)')} Incorrect: "${ex.incorrect}"
                    </div>
                    <div style="font-size: 11px; color: #555; margin-top: 2px;">
                      Note: ${ex.note}
                    </div>
                  </div>
                `).join('')}
              </div>

              ${exp.context ? `
                <div style="background-color: #ffffcc; border: 1px solid #cc9900; padding: 12px; font-size: 13px; color: #333; line-height: 1.4; display: flex; align-items: flex-start; gap: 6px;">
                  ${Icons.hint(14, '#f39c12')} <span><strong>Pro Tip:</strong> ${exp.context}</span>
                </div>
              ` : ''}

            </div>
          </div>

          <!-- Fixed Footer -->
          <div class="window-footer-fixed">
            <span style="font-size: 12px; color: #555;">Step 1 of 2: Concept Explanation</span>
            <button id="btn-start-quiz" class="win-btn win-btn-navy" style="font-size: 14px; padding: 10px 24px;">
              READY? START QUIZ ▶
            </button>
          </div>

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
