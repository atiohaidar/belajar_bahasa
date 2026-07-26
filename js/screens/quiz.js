/* ==========================================================================
   Learning Language - Refactored Seamless Quiz Screen View
   Features Live Gameplay Timer (Waktu Pengerjaan), Colored Progress Bar,
   Inline Hints, Keyboard Controls, and Dual Speed Audio
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Speech } from '../utils/speech.js';
import { QuizEngine } from '../engine/quiz-engine.js';
import { QuestionRenderers } from '../engine/question-renderers.js';
import { Dialog } from '../components/dialog.js';
import { Icons } from '../utils/icons.js';

export const QuizScreen = {
  render(container, router, { lesson }) {
    // Restore session if available, otherwise create new
    const restored = QuizEngine.loadSession(lesson);
    const quizState = restored || new QuizEngine(lesson);

    let currentRendererState = null;
    let activeRendererCleanup = null;
    let isFeedbackActive = false;
    let timerInterval = null;

    const cleanup = () => {
      if (timerInterval) clearInterval(timerInterval);
      if (typeof activeRendererCleanup === 'function') {
        activeRendererCleanup();
        activeRendererCleanup = null;
      }
    };

    router.setCleanup(() => {
      cleanup();
    });

    const renderCurrentQuestion = () => {
      if (typeof activeRendererCleanup === 'function') {
        activeRendererCleanup();
        activeRendererCleanup = null;
      }

      isFeedbackActive = false;
      quizState.saveSession();

      const q = quizState.getCurrentQuestion();
      const total = quizState.getTotalQuestions();
      const currentNum = quizState.currentIndex + 1;

      container.innerHTML = `
        <div class="screen-wrapper">
          <div class="win-window-full">
            
            <!-- Window Titlebar with Live Timer -->
            <div class="win-titlebar">
              <span style="display: inline-flex; align-items: center; gap: 6px;">${Icons.game(14, 'var(--win-white)')} QUIZ: ${lesson.title.toUpperCase()}</span>
              <div style="display: flex; align-items: center; gap: 12px;">
                <span id="quiz-live-timer" style="font-family: var(--font-win-sans); font-size: 12px; color: var(--win-yellow); background: #000; padding: 2px 8px; border: 1px solid #fff; display: inline-flex; align-items: center; gap: 4px;">
                  ${Icons.timer(13, 'var(--win-yellow)')} ${quizState.getFormattedTime()}
                </span>
                <button id="btn-quit" class="win-title-btn" title="Quit Quiz">X</button>
              </div>
            </div>

            <!-- Quiz Header Info & Live Colored Progress Bar -->
            <div style="padding: 10px 16px; background-color: var(--win-grey); border-bottom: 2px solid var(--win-shadow-dark);">
              <div style="display: flex; justify-content: space-between; align-items: center; font-weight: bold; font-size: 12px; margin-bottom: 8px;">
                <span>QUESTION ${currentNum} OF ${total}</span>
                <span style="color: var(--win-navy); display: inline-flex; align-items: center; gap: 4px;">
                  SCORE: ${quizState.score} PTS &nbsp;|&nbsp; ${Array(quizState.lives).fill(Icons.heart(14, '#e74c3c')).join(' ')}
                </span>
              </div>

              <!-- Segmented Colored Progress Bar -->
              <div class="win-progress-trough">
                ${Array(total).fill(0).map((_, i) => {
                  const outcome = quizState.questionOutcomes[i];
                  let segClass = 'empty';
                  if (outcome === 'correct') segClass = 'correct';
                  else if (outcome === 'incorrect') segClass = 'incorrect';
                  else if (i === quizState.currentIndex) segClass = 'active';
                  return `<div class="win-progress-segment ${segClass}"></div>`;
                }).join('')}
              </div>
            </div>

            <!-- Scrollable Question Content Body -->
            <div class="window-body-scroll" style="justify-content: center;">
              
              <!-- Clean Question Prompt Card -->
              <div class="question-prompt-card">
                <div class="question-prompt-text">
                  ${q.question}
                </div>
                <div style="display: flex; gap: 6px; flex-wrap: nowrap;">
                  <button id="btn-read-prompt" class="btn-speaker" title="Listen Normal Speed">
                    ${Icons.speaker(13, 'currentColor')} <span style="font-size:11px; font-weight:bold;">Listen</span>
                  </button>
                  <button id="btn-slow-prompt" class="btn-speaker" title="Listen Slow Speed">
                    ${Icons.slow(13, 'currentColor')} <span style="font-size:11px; font-weight:bold;">Slow</span>
                  </button>
                </div>
              </div>

              <!-- Inline Non-Blocking Collapsible Hint Box -->
              <div id="inline-hint-box" style="display: none; background-color: #ffffcc; border: 1px dashed #cc9900; padding: 10px; font-size: 13px; line-height: 1.4; color: #333; margin-top: 8px;">
                ${Icons.hint(14, '#f39c12')} <strong>Hint:</strong> ${q.explanation || 'Read the prompt options carefully!'}
              </div>

              <!-- Render Target Container -->
              <div id="question-render-container"></div>

            </div>

            <!-- Inline Feedback Bar Container (Populated when user checks answer) -->
            <div id="feedback-drawer-container"></div>

            <!-- Fixed Bottom Action Bar -->
            <div class="window-footer-fixed">
              <button id="btn-hint" class="win-btn" style="font-size: var(--fs-sm); border-style: dashed;">
                ${Icons.hint(14, '#f39c12')} Hint
              </button>
              <button id="btn-submit" class="win-btn win-btn-navy win-btn-disabled" style="font-size: var(--fs-base); padding: 12px 32px;">
                CHECK ANSWER ↵
              </button>
            </div>

          </div>
        </div>
      `;

      // Start / Update Live Timer Interval
      if (timerInterval) clearInterval(timerInterval);
      const timerEl = container.querySelector('#quiz-live-timer');
      timerInterval = setInterval(() => {
        if (timerEl) {
          timerEl.innerHTML = `${Icons.timer(13, 'var(--win-yellow)')} ${quizState.getFormattedTime()}`;
        }
      }, 1000);

      const speechLang = (router && router.data && router.data.courseInfo) ? router.data.courseInfo.speechLang : 'en-US';

      // Read audio buttons
      container.querySelector('#btn-read-prompt').addEventListener('click', () => {
        Speech.speak(q.question, speechLang);
      });

      container.querySelector('#btn-slow-prompt').addEventListener('click', () => {
        Speech.speakSlow(q.question, speechLang);
      });

      // Quit button with confirmation
      container.querySelector('#btn-quit').addEventListener('click', () => {
        SFX.playClick();
        Dialog.show({
          title: 'QUIT QUIZ?',
          message: 'Are you sure you want to quit this quiz? Progress will be lost.',
          icon: Icons.question(22, '#3498db'),
          cancelText: 'Resume',
          okText: 'Quit Quiz',
          onOk: () => {
            cleanup();
            quizState.clearSession();
            router.navigate('map');
          }
        });
      });

      // Non-blocking Inline Hint button toggle
      const hintBox = container.querySelector('#inline-hint-box');
      const hintBtn = container.querySelector('#btn-hint');
      hintBtn.addEventListener('click', () => {
        if (isFeedbackActive) return;
        SFX.playClick();
        if (hintBox.style.display === 'none') {
          hintBox.style.display = 'block';
        } else {
          hintBox.style.display = 'none';
        }
      });

      const submitBtn = container.querySelector('#btn-submit');
      const renderTarget = container.querySelector('#question-render-container');
      const feedbackContainer = container.querySelector('#feedback-drawer-container');

      // Dispatch to Modular Renderers
      activeRendererCleanup = QuestionRenderers.render(q, renderTarget, (state) => {
        currentRendererState = state;
        if (state.cleanup) {
          activeRendererCleanup = state.cleanup;
        }
        if (!isFeedbackActive) {
          if (state.isReady) {
            submitBtn.classList.remove('win-btn-disabled');
          } else {
            submitBtn.classList.add('win-btn-disabled');
          }
        }
      });

      // Handle Answer Evaluation or Advance
      const handleAction = () => {
        if (!isFeedbackActive) {
          // --- Phase 1: Evaluate Answer ---
          if (!currentRendererState || !currentRendererState.isReady) return;

          const isCorrect = currentRendererState.checkCorrect();
          const userAnswer = currentRendererState.getUserAnswer();
          const result = quizState.submitAnswer(isCorrect, userAnswer);
          isFeedbackActive = true;
          quizState.saveSession();

          // Auto-hide inline hint box to eliminate duplicated hint text
          hintBox.style.display = 'none';
          hintBtn.classList.add('win-btn-disabled');

          // Trigger visual option color feedback (Green for correct, Red for selected wrong)
          if (typeof currentRendererState.showFeedback === 'function') {
            currentRendererState.showFeedback(isCorrect);
          }

          // Render Inline Feedback Drawer (No intrusive modal overlay!)
          feedbackContainer.innerHTML = `
            <div class="quiz-inline-feedback ${isCorrect ? 'correct' : 'incorrect'}">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="font-size: 15px; font-weight: bold; color: ${isCorrect ? 'var(--win-green)' : 'var(--win-red)'}; display: inline-flex; align-items: center; gap: 6px;">
                  ${isCorrect ? `${Icons.check(16, 'var(--win-green)')} Correct Answer! (+10 XP)` : `${Icons.cross(16, 'var(--win-red)')} Not quite right!`}
                </div>
                <div style="font-size: 12px; font-weight: bold; font-family: var(--font-win-sans); display: inline-flex; align-items: center; gap: 4px;">
                  ${isCorrect ? `${Icons.party(14, '#f39c12')} FIRST ATTEMPT BONUS!` : `${Icons.heartBroken(14, '#d9534f')} -1 LIFE`}
                </div>
              </div>
              <div style="font-size: 14px; color: #333; line-height: 1.5; margin-top: 2px;">
                ${result.explanation || (isCorrect ? 'Great job on this concept!' : 'Review the rule and try again next time.')}
              </div>
            </div>
          `;

          // Morph Check Button into Next / Continue Button
          submitBtn.innerHTML = 'CONTINUE ▶';
          submitBtn.classList.remove('win-btn-disabled');
          submitBtn.classList.add('win-btn-green');
          submitBtn.focus();

        } else {
          // --- Phase 2: Advance to Next Question or Results ---
          SFX.playClick();

          if (quizState.lives <= 0) {
            cleanup();
            Dialog.show({
              title: '💔 OUT OF LIVES',
              message: 'You have run out of hearts for this quiz lesson. Would you like to study the grammar rule first or retry?',
              icon: '📖',
              cancelText: 'Study Rule First',
              okText: 'Retry Quiz',
              onCancel: () => router.navigate('explanation', { lesson }),
              onOk: () => {
                const summary = quizState.finishQuiz();
                router.navigate('results', { summary, lesson });
              }
            });
            return;
          }

          const hasMore = quizState.nextQuestion();
          if (hasMore) {
            renderCurrentQuestion();
          } else {
            cleanup();
            const summary = quizState.finishQuiz();
            router.navigate('results', { summary, lesson });
          }
        }
      };

      submitBtn.addEventListener('click', handleAction);
    };

    renderCurrentQuestion();
  }
};
