/* ==========================================================================
   Learning Language - Quiz Screen View
   Features Colored Progress Bar,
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

    const cleanup = () => {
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
        <div class="screen">
          <header class="screen-head quiz-head">
            <button id="btn-quit" class="icon-btn" aria-label="Quit quiz">${Icons.close()}</button>
            <div class="progress" role="img" aria-label="Question ${currentNum} of ${total}">
              ${Array(total).fill(0).map((_, i) => {
                const outcome = quizState.questionOutcomes[i];
                let segClass = 'empty';
                if (outcome === 'correct') segClass = 'correct';
                else if (outcome === 'incorrect') segClass = 'incorrect';
                else if (i === quizState.currentIndex) segClass = 'active';
                return `<span class="${segClass}"></span>`;
              }).join('')}
            </div>
            <span class="lives" role="img" aria-label="${quizState.lives} ${quizState.lives === 1 ? 'life' : 'lives'}">${Array(quizState.lives).fill(Icons.life()).join('')}</span>
          </header>

          <div class="screen-body quiz">
            <div class="question">
              <h1>${q.question}</h1>
              <div class="speak">
                <button id="btn-read-prompt" class="btn btn-line btn-square" aria-label="Listen">${Icons.listen()}</button>
                <button id="btn-slow-prompt" class="btn btn-line">Slow</button>
              </div>
            </div>

            <!-- Inline Non-Blocking Collapsible Hint Box -->
            <p id="inline-hint-box" class="hint-box" style="display: none;">${q.explanation || 'Read the options carefully.'}</p>

            <!-- Render Target Container -->
            <div id="question-render-container"></div>
          </div>

          <!-- Actions, turns into the feedback bar after checking -->
          <div id="quiz-foot" class="screen-foot quiz-foot">
            <div id="feedback-drawer-container" role="status"></div>
            <button id="btn-hint" class="btn btn-line">Hint</button>
            <button id="btn-submit" class="btn btn-main is-disabled">Check</button>
          </div>
        </div>
      `;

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
          title: 'Quit quiz?',
          message: 'Progress will be lost.',
          cancelText: 'Resume',
          okText: 'Quit',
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
            submitBtn.classList.remove('is-disabled');
          } else {
            submitBtn.classList.add('is-disabled');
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
          hintBtn.style.display = 'none';

          // Trigger visual option color feedback (Green for correct, Red for selected wrong)
          if (typeof currentRendererState.showFeedback === 'function') {
            currentRendererState.showFeedback(isCorrect);
          }

          // Render Inline Feedback Drawer (No intrusive modal overlay!)
          container.querySelector('#quiz-foot').classList.add(isCorrect ? 'correct' : 'incorrect');
          feedbackContainer.innerHTML = `
            <b>${isCorrect ? `+${result.xpEarnedThisQuestion} XP` : 'Not quite, 1 life lost'}</b>
            ${result.explanation ? `<p>${result.explanation}</p>` : ''}
          `;

          // Morph Check Button into Continue Button
          submitBtn.textContent = 'Continue';
          submitBtn.classList.remove('is-disabled');
          submitBtn.focus();

        } else {
          // --- Phase 2: Advance to Next Question or Results ---
          SFX.playClick();

          if (quizState.lives <= 0) {
            cleanup();
            Dialog.show({
              title: 'Out of lives',
              cancelText: 'Study rule',
              okText: 'See result',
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
