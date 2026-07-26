/* ==========================================================================
   Learning Language - Adaptive Hybrid Route Selection Engine
   ========================================================================== */

import { Progress } from './progress.js';

export const AdaptiveEngine = {
  /**
   * Determines whether to route user to Quiz-First or Explanation-First.
   * @param {Object} lesson Lesson metadata
   * @returns {'quiz_first' | 'explanation_first'}
   */
  determinePath(lesson) {
    const profile = Progress.getProfile();
    const failures = profile.failed_attempts[lesson.id] || 0;
    const skips = profile.skipped_explanations[lesson.id] || 0;

    // Override 1: If user failed 2+ times before, force explanation-first
    if (failures >= 2) {
      return 'explanation_first';
    }

    // Override 2: If user skipped explanations repeatedly (>3), give a quick quiz-first trial
    if (skips >= 3 && lesson.difficulty === 'hard') {
      return 'quiz_first';
    }

    // Default Routing based on Lesson Difficulty
    if (lesson.difficulty === 'easy') {
      return 'quiz_first';
    } else if (lesson.difficulty === 'hard') {
      return 'explanation_first';
    } else {
      // Medium: Hybrid (Default explanation-first if not completed yet)
      return profile.completed_lessons.includes(lesson.id) ? 'quiz_first' : 'explanation_first';
    }
  }
};
