/* ==========================================================================
   Learning Language - Quiz Gameplay Engine State Machine
   Features Timer Tracking & Per-Question Outcome History
   ========================================================================== */

import { Progress } from './progress.js';
import { SFX } from '../utils/sfx.js';

export class QuizEngine {
  constructor(lesson) {
    this.lesson = lesson;
    this.currentIndex = 0;
    this.score = 0;
    this.xpEarned = 0;
    this.lives = 3;
    this.answersRecord = [];
    this.questionOutcomes = new Array(lesson.quiz.length).fill(null); // 'correct', 'incorrect', or null
    this.isCompleted = false;
    this.startTime = Date.now();
    this.endTime = null;
  }

  getCurrentQuestion() {
    return this.lesson.quiz[this.currentIndex];
  }

  getTotalQuestions() {
    return this.lesson.quiz.length;
  }

  getElapsedSeconds() {
    const end = this.endTime || Date.now();
    return Math.floor((end - this.startTime) / 1000);
  }

  getFormattedTime() {
    const totalSec = this.getElapsedSeconds();
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  getPrettyFormattedTime() {
    const totalSec = this.getElapsedSeconds();
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  }

  submitAnswer(isCorrect, userAnswer) {
    const question = this.getCurrentQuestion();
    const isFirstAttempt = !this.answersRecord.some(a => a.questionId === question.id);

    this.answersRecord.push({
      questionId: question.id,
      userAnswer,
      isCorrect,
      isFirstAttempt
    });

    this.questionOutcomes[this.currentIndex] = isCorrect ? 'correct' : 'incorrect';

    if (isCorrect) {
      SFX.playCorrect();
      let points = 10;
      if (isFirstAttempt) points += 5; // Bonus for 1st try
      this.score += 10;
      this.xpEarned += points;
    } else {
      SFX.playWrong();
      this.lives = Math.max(0, this.lives - 1);
    }

    return {
      isCorrect,
      explanation: question.explanation,
      livesRemaining: this.lives,
      xpEarnedThisQuestion: isCorrect ? (isFirstAttempt ? 15 : 10) : 0
    };
  }

  nextQuestion() {
    if (this.currentIndex < this.getTotalQuestions() - 1) {
      this.currentIndex += 1;
      return true;
    } else {
      this.finishQuiz();
      return false;
    }
  }

  finishQuiz() {
    if (this.isCompleted) return this.lastSummary;
    this.isCompleted = true;
    this.endTime = Date.now();

    const total = this.getTotalQuestions();
    const correctCount = this.answersRecord.filter(a => a.isCorrect).length;
    const accuracy = Math.round((correctCount / total) * 100);
    const passed = accuracy >= 60 && this.lives > 0;
    const elapsedSeconds = this.getElapsedSeconds();
    const timeFormatted = this.getPrettyFormattedTime();

    if (passed) {
      Progress.markLessonCompleted(this.lesson.id);
      Progress.addXP(this.xpEarned);
      SFX.playVictory();
    } else {
      Progress.recordFailedAttempt(this.lesson.id);
    }

    this.lastSummary = {
      passed,
      accuracy,
      correctCount,
      totalQuestions: total,
      totalXpEarned: this.xpEarned,
      livesRemaining: this.lives,
      elapsedSeconds,
      timeFormatted
    };

    return this.lastSummary;
  }
}
