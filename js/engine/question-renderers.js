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
        containerEl.innerHTML = `<div class="win-outset" style="padding:15px;">Unsupported question type: ${question.type}</div>`;
    }
  },

  /* ------------------------------------------------------------------------
     1. Multiple Choice Renderer (Supports 1-4 & A-D Keyboard Shortcuts)
     ------------------------------------------------------------------------ */
  renderMultipleChoice(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'grid';
    wrapper.style.gridTemplateColumns = 'repeat(2, 1fr)';
    wrapper.style.gap = '14px';
    wrapper.style.marginTop = '20px';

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
            } else if (item.optText === selectedAnswer && !isCorrect) {
              item.btn.classList.add('incorrect-choice');
            } else {
              item.btn.classList.add('dimmed');
            }
          });
        }
      });
    };

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'win-btn quiz-answer-btn';
      btn.style.textAlign = 'left';
      btn.style.width = '100%';
      btn.style.padding = '16px';
      btn.style.fontSize = 'var(--fs-base)';
      btn.innerHTML = `<span class="opt-prefix">${String.fromCharCode(65 + idx)}.</span> ${optText}`;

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
     2. Word Ordering (Sentence Builder) Renderer with ↺ Clear Button
     ------------------------------------------------------------------------ */
  renderWordOrder(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.gap = '10px';

    // Header bar with Clear Button
    const headerBar = document.createElement('div');
    headerBar.style.display = 'flex';
    headerBar.style.justifyContent = 'space-between';
    headerBar.style.alignItems = 'center';

    const tipSpan = document.createElement('span');
    tipSpan.style.fontFamily = 'var(--font-win-mono)';
    tipSpan.style.fontSize = '12px';
    tipSpan.style.fontWeight = 'bold';
    tipSpan.style.color = 'var(--win-navy)';
    tipSpan.textContent = 'ARRANGE THE SENTENCE:';

    const clearBtn = document.createElement('button');
    clearBtn.className = 'win-btn';
    clearBtn.style.padding = '3px 10px';
    clearBtn.style.fontSize = '11px';
    clearBtn.innerHTML = '↺ Clear All';

    headerBar.appendChild(tipSpan);
    headerBar.appendChild(clearBtn);

    // Dropzone for placed words
    const dropzone = document.createElement('div');
    dropzone.className = 'sentence-dropzone';
    dropzone.innerHTML = '<span style="color:#808080; font-size:13px;" class="placeholder-tip">Tap words below to arrange...</span>';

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
        dropzone.innerHTML = '<span style="color:#808080; font-size:13px;" class="placeholder-tip">Tap words below to arrange...</span>';
        return;
      }

      placedWords.forEach((word, idx) => {
        const tile = document.createElement('div');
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
          const tile = document.createElement('div');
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

    wrapper.appendChild(headerBar);
    wrapper.appendChild(dropzone);
    wrapper.appendChild(pool);
    container.appendChild(wrapper);
  },

  /* ------------------------------------------------------------------------
     3. Fill-in Text Typing Renderer
     ------------------------------------------------------------------------ */
  renderFillText(q, container, onStateChange) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.gap = '10px';
    wrapper.style.marginTop = '20px';
    wrapper.style.maxWidth = '480px';
    wrapper.style.marginLeft = 'auto';
    wrapper.style.marginRight = 'auto';
    wrapper.style.width = '100%';

    const label = document.createElement('label');
    label.style.fontFamily = 'var(--font-win-sans)';
    label.style.fontSize = 'var(--fs-sm)';
    label.style.fontWeight = 'bold';
    label.style.color = 'var(--win-green)';
    label.style.letterSpacing = '0.5px';
    label.textContent = 'TYPE YOUR ANSWER BELOW:';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'win-input-text';
    input.placeholder = 'Type your answer here...';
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
        if (submitBtn && !submitBtn.classList.contains('win-btn-disabled')) {
          submitBtn.click();
        }
      }
    });

    wrapper.appendChild(label);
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
      leftCol.style.display = 'flex';
      leftCol.style.flexDirection = 'column';
      leftCol.style.gap = '10px';

      leftCards.forEach(card => {
        const div = document.createElement('div');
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
      rightCol.style.display = 'flex';
      rightCol.style.flexDirection = 'column';
      rightCol.style.gap = '10px';

      rightCards.forEach(card => {
        const div = document.createElement('div');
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
          if (selectedLeft.el) selectedLeft.el.classList.add('win-shake');
          if (selectedRight.el) selectedRight.el.classList.add('win-shake');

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
