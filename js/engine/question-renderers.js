/* ==========================================================================
   Learning Language - Clean & Modular Question Renderers
   Handles: Multiple Choice, Word Ordering, Text Typing, Word Matching
   Enhanced with Keyboard Shortcuts, Reset Button, Tactile Shake Animations
   ========================================================================== */

import { SFX } from '../utils/sfx.js';

export const QuestionRenderers = {
  /**
   * Main Dispatcher
   */
  render(question, containerEl, onStateChange) {
    containerEl.innerHTML = '';

    switch (question.type) {
      case 'multiple_choice':
        this.renderMultipleChoice(question, containerEl, onStateChange);
        break;
      case 'word_order':
        this.renderWordOrder(question, containerEl, onStateChange);
        break;
      case 'fill_text':
        this.renderFillText(question, containerEl, onStateChange);
        break;
      case 'word_match':
        this.renderWordMatch(question, containerEl, onStateChange);
        break;
      default:
        containerEl.innerHTML = `<p class="hint-box">Unsupported question type: ${question.type}</p>`;
    }
  },

  /* ------------------------------------------------------------------------
     1. Multiple Choice Renderer (Supports 1-4 & A-D Keyboard Shortcuts)
     ------------------------------------------------------------------------ */
  renderMultipleChoice(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.className = 'answers';

    let selectedAnswer = null;
    const optionButtons = [];
    let keyHandler = null;

    const detachKeyHandler = () => {
      if (keyHandler) {
        document.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    };

    const selectOption = (optText, btn) => {
      SFX.playClick();
      wrapper.querySelectorAll('.quiz-answer-btn').forEach(b => b.classList.remove('selected', 'pressed'));
      btn.classList.add('selected', 'pressed');
      selectedAnswer = optText;
      onStateChange({
        isReady: true,
        getUserAnswer: () => selectedAnswer,
        checkCorrect: () => selectedAnswer === q.correct_answer,
        cleanup: detachKeyHandler,
        showFeedback: (isCorrect) => {
          detachKeyHandler();
          optionButtons.forEach(item => {
            item.btn.classList.remove('selected', 'pressed');
            item.btn.style.pointerEvents = 'none';
            if (item.optText === q.correct_answer) {
              item.btn.classList.add('correct-choice');
              item.btn.insertAdjacentHTML('beforeend', '<span class="status-label ok">Correct</span>');
            } else if (item.optText === selectedAnswer && !isCorrect) {
              item.btn.classList.add('incorrect-choice');
              item.btn.insertAdjacentHTML('beforeend', '<span class="status-label bad">Incorrect</span>');
            } else {
              item.btn.classList.add('dimmed');
            }
          });
        }
      });
    };

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-answer-btn';
      btn.innerHTML = `<span>${optText}</span>`;

      btn.addEventListener('click', () => selectOption(optText, btn));
      optionButtons.push({ idx, char: String.fromCharCode(65 + idx), optText, btn });
      wrapper.appendChild(btn);
    });

    // Keyboard Shortcuts (A, B, C, D or 1, 2, 3, 4)
    keyHandler = (e) => {
      const key = e.key.toUpperCase();
      let found = null;
      if (['A', 'B', 'C', 'D'].includes(key)) {
        found = optionButtons.find(item => item.char === key);
      } else if (['1', '2', '3', '4'].includes(key)) {
        const num = parseInt(key, 10) - 1;
        found = optionButtons[num];
      }
      if (found) {
        selectOption(found.optText, found.btn);
      }
    };

    document.addEventListener('keydown', keyHandler, { once: false });

    container.appendChild(wrapper);
    return detachKeyHandler;
  },

  /* ------------------------------------------------------------------------
     2. Word Ordering (Sentence Builder) Renderer with Clear Button
     ------------------------------------------------------------------------ */
  renderWordOrder(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.className = 'word-order';

    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-line word-clear';
    clearBtn.textContent = 'Clear';

    // Dropzone for placed words
    const dropzone = document.createElement('div');
    dropzone.className = 'sentence-dropzone';
    dropzone.innerHTML = '<span class="placeholder-tip">Tap the words in order</span>';

    // Pool of available words
    const pool = document.createElement('div');
    pool.className = 'word-pool';

    const placedWords = [];

    const updateState = () => {
      onStateChange({
        isReady: placedWords.length > 0,
        getUserAnswer: () => placedWords,
        checkCorrect: () => JSON.stringify(placedWords) === JSON.stringify(q.correct_answer)
      });
    };

    clearBtn.addEventListener('click', () => {
      if (placedWords.length === 0) return;
      SFX.playClick();
      placedWords.length = 0;
      renderPlaced();
      renderPool();
      updateState();
    });

    const renderPlaced = () => {
      dropzone.innerHTML = '';
      if (placedWords.length === 0) {
        dropzone.innerHTML = '<span class="placeholder-tip">Tap the words in order</span>';
        return;
      }

      placedWords.forEach((word, idx) => {
        const tile = document.createElement('button');
        tile.className = 'word-tile placed';
        tile.textContent = word;
        tile.addEventListener('click', () => {
          SFX.playClick();
          placedWords.splice(idx, 1);
          renderPlaced();
          renderPool();
          updateState();
        });
        dropzone.appendChild(tile);
      });
    };

    const renderPool = () => {
      pool.innerHTML = '';
      q.words.forEach((word) => {
        const totalInPool = q.words.filter(w => w === word).length;
        const countPlaced = placedWords.filter(w => w === word).length;

        if (countPlaced < totalInPool) {
          const tile = document.createElement('button');
          tile.className = 'word-tile';
          tile.textContent = word;
          tile.addEventListener('click', () => {
            SFX.playClick();
            placedWords.push(word);
            renderPlaced();
            renderPool();
            updateState();
          });
          pool.appendChild(tile);
        }
      });
    };

    renderPool();

    wrapper.appendChild(dropzone);
    wrapper.appendChild(pool);
    wrapper.appendChild(clearBtn);
    container.appendChild(wrapper);
  },

  /* ------------------------------------------------------------------------
     3. Fill-in Text Typing Renderer
     ------------------------------------------------------------------------ */
  renderFillText(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.className = 'fill-text';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'field';
    input.setAttribute('aria-label', 'Your answer');
    input.autocomplete = 'off';
    input.autocorrect = 'off';
    input.autocapitalize = 'none';
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'none');

    input.addEventListener('input', () => {
      const typed = input.value.trim();
      onStateChange({
        isReady: typed.length > 0,
        getUserAnswer: () => typed,
        checkCorrect: () => typed.toLowerCase() === q.correct_answer.toLowerCase()
      });
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim().length > 0) {
        const submitBtn = document.querySelector('#btn-submit');
        if (submitBtn && !submitBtn.classList.contains('is-disabled')) {
          submitBtn.click();
        }
      }
    });

    wrapper.appendChild(input);
    container.appendChild(wrapper);
    setTimeout(() => input.focus(), 100);
  },

  /* ------------------------------------------------------------------------
     4. Word Matching Pair Cards Renderer with Tactile Red Shake Animation
     ------------------------------------------------------------------------ */
  renderWordMatch(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.className = 'match-grid';

    const leftCards = q.pairs.map(p => ({ text: p.left, pairId: p.left }));
    const rightCards = q.pairs.map(p => ({ text: p.right, pairId: p.left }));

    rightCards.sort(() => Math.random() - 0.5);

    let selectedLeft = null;
    let selectedRight = null;
    const matchedPairIds = new Set();

    const updateState = () => {
      onStateChange({
        isReady: matchedPairIds.size === q.pairs.length,
        getUserAnswer: () => Array.from(matchedPairIds),
        checkCorrect: () => matchedPairIds.size === q.pairs.length
      });
    };

    const renderGrid = () => {
      wrapper.innerHTML = '';

      const leftCol = document.createElement('div');
      leftCol.className = 'match-col';

      leftCards.forEach(card => {
        const div = document.createElement('button');
        div.className = 'match-card';
        if (matchedPairIds.has(card.pairId)) div.classList.add('matched');
        if (selectedLeft === card) div.classList.add('selected');
        div.textContent = card.text;
        card.el = div;

        div.addEventListener('click', () => {
          if (matchedPairIds.has(card.pairId)) return;
          SFX.playClick();
          selectedLeft = card;
          checkMatch();
          renderGrid();
        });
        leftCol.appendChild(div);
      });

      const rightCol = document.createElement('div');
      rightCol.className = 'match-col';

      rightCards.forEach(card => {
        const div = document.createElement('button');
        div.className = 'match-card';
        if (matchedPairIds.has(card.pairId)) div.classList.add('matched');
        if (selectedRight === card) div.classList.add('selected');
        div.textContent = card.text;
        card.el = div;

        div.addEventListener('click', () => {
          if (matchedPairIds.has(card.pairId)) return;
          SFX.playClick();
          selectedRight = card;
          checkMatch();
          renderGrid();
        });
        rightCol.appendChild(div);
      });

      wrapper.appendChild(leftCol);
      wrapper.appendChild(rightCol);
    };

    const checkMatch = () => {
      if (selectedLeft && selectedRight) {
        if (selectedLeft.pairId === selectedRight.pairId) {
          SFX.playCorrect();
          matchedPairIds.add(selectedLeft.pairId);
          selectedLeft = null;
          selectedRight = null;
          updateState();
        } else {
          SFX.playWrong();
          // Add tactile red shake animation
          if (selectedLeft.el) selectedLeft.el.classList.add('shake');
          if (selectedRight.el) selectedRight.el.classList.add('shake');

          setTimeout(() => {
            selectedLeft = null;
            selectedRight = null;
            renderGrid();
          }, 450);
        }
      }
    };

    renderGrid();
    container.appendChild(wrapper);
  }
};
