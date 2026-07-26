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

export const QuizScreen = {
  render(container, router, { lesson }) {
    const quizState = new QuizEngine(lesson);
    let currentRendererState = null;
    let isFeedbackActive = false;
    let timerInterval = null;

    const cleanup = () => {
      if (timerInterval) clearInterval(timerInterval);
    };

    const renderCurrentQuestion = () => {
      isFeedbackActive = false;
      const q = quizState.getCurrentQuestion();
      const total = quizState.getTotalQuestions();
      const currentNum = quizState.currentIndex + 1;

      container.innerHTML = `
        <div class="screen-wrapper">
          <div class="win-window-full">
            
            <!-- Window Titlebar with Live Timer -->
            <div class="win-titlebar">
              <span>🎮 QUIZ: ${lesson.title.toUpperCase()}</span>
              <div style="display: flex; align-items: center; gap: 12px;">
                <span id="quiz-live-timer" style="font-family: var(--font-win-mono); font-size: 12px; color: var(--win-yellow); background: #000; padding: 2px 8px; border: 1px solid #fff;">
                  ⏱️ ${quizState.getFormattedTime()}
                </span>
                <button id="btn-quit" class="win-title-btn" title="Quit Quiz">X</button>
              </div>
            </div>

            <!-- Quiz Header Info & Live Colored Progress Bar -->
            <div style="padding: 10px 16px; background-color: var(--win-grey); border-bottom: 2px solid var(--win-shadow-dark);">
              <div style="display: flex; justify-content: space-between; align-items: center; font-weight: bold; font-size: 12px; margin-bottom: 8px;">
                <span>QUESTION ${currentNum} OF ${total}</span>
                <span style="color: var(--win-navy);">
                  SCORE: ${quizState.score} PTS &nbsp;|&nbsp; ${Array(quizState.lives).fill('❤️').join(' ')}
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
                  "${q.question}"
                </div>
                <div style="display: flex; gap: 6px; flex-wrap: nowrap;">
                  <button id="btn-read-prompt" class="btn-speaker" title="Listen Normal Speed">
                    🔊 <span style="font-size:11px; font-weight:bold;">Listen</span>
                  </button>
                  <button id="btn-slow-prompt" class="btn-speaker" title="Listen Slow Speed">
                    🐢 <span style="font-size:11px; font-weight:bold;">Slow</span>
                  </button>
                </div>
              </div>

              <!-- Inline Non-Blocking Collapsible Hint Box -->
              <div id="inline-hint-box" style="display: none; background-color: #ffffcc; border: 1px dashed #cc9900; padding: 10px; font-size: 12px; color: #333; margin-top: 8px;">
                💡 <strong>Hint:</strong> ${q.explanation || 'Read the prompt options carefully!'}
              </div>

              <!-- Render Target Container -->
              <div id="question-render-container"></div>

            </div>

            <!-- Inline Feedback Bar Container (Populated when user checks answer) -->
            <div id="feedback-drawer-container"></div>

            <!-- Fixed Bottom Action Bar -->
            <div class="window-footer-fixed">
              <button id="btn-hint" class="win-btn" style="font-size: var(--fs-sm); border-style: dashed;">
                💡 Hint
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
          timerEl.textContent = `⏱️ ${quizState.getFormattedTime()}`;
        }
      }, 1000);

      // Read audio buttons
      container.querySelector('#btn-read-prompt').addEventListener('click', () => {
        Speech.speak(q.question);
      });

      container.querySelector('#btn-slow-prompt').addEventListener('click', () => {
        Speech.speakSlow(q.question);
      });

      // Quit button with confirmation
      container.querySelector('#btn-quit').addEventListener('click', () => {
        SFX.playClick();
        Dialog.show({
          title: 'QUIT QUIZ?',
          message: 'Are you sure you want to quit this quiz? Progress will be lost.',
          icon: '❓',
          cancelText: 'Resume',
          okText: 'Quit Quiz',
          onOk: () => {
            cleanup();
            router.navigate('map');
          }
        });
      });

      // Non-blocking Inline Hint button toggle
      const hintBox = container.querySelector('#inline-hint-box');
      container.querySelector('#btn-hint').addEventListener('click', () => {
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
      QuestionRenderers.render(q, renderTarget, (state) => {
        currentRendererState = state;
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

          // Render Inline Feedback Drawer (No intrusive modal overlay!)
          feedbackContainer.innerHTML = `
            <div class="quiz-inline-feedback ${isCorrect ? 'correct' : 'incorrect'}">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="font-size: 15px; font-weight: bold; color: ${isCorrect ? 'var(--win-green)' : 'var(--win-red)'};">
                  ${isCorrect ? '✓ Correct Answer! (+10 XP)' : '✗ Not quite right!'}
                </div>
                <div style="font-size: 11px; font-weight: bold; font-family: var(--font-win-mono);">
                  ${isCorrect ? '🎉 FIRST ATTEMPT BONUS!' : '💔 -1 LIFE'}
                </div>
              </div>
              <div style="font-size: 13px; color: #333; line-height: 1.4;">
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
