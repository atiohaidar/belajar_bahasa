/* ==========================================================================
   Learning Language - Progression Engine
   ========================================================================== */

import { Storage } from '../utils/storage.js';

export const Progress = {
  getProfile() {
    return Storage.loadProfile();
  },

  addXP(xpGained) {
    const profile = this.getProfile();
    profile.total_xp += xpGained;
    const oldLevel = profile.current_level;
    profile.current_level = Math.floor(profile.total_xp / 100) + 1;
    Storage.saveProfile(profile);

    return {
      total_xp: profile.total_xp,
      current_level: profile.current_level,
      leveled_up: profile.current_level > oldLevel
    };
  },

  markLessonCompleted(lessonId) {
    const profile = this.getProfile();
    if (!profile.completed_lessons.includes(lessonId)) {
      profile.completed_lessons.push(lessonId);
    }
    Storage.saveProfile(profile);
  },

  recordFailedAttempt(lessonId) {
    const profile = this.getProfile();
    profile.failed_attempts[lessonId] = (profile.failed_attempts[lessonId] || 0) + 1;
    Storage.saveProfile(profile);
  },

  recordSkippedExplanation(lessonId) {
    const profile = this.getProfile();
    profile.skipped_explanations[lessonId] = (profile.skipped_explanations[lessonId] || 0) + 1;
    Storage.saveProfile(profile);
  },

  isLessonUnlocked(lessonId, lessonsList) {
    const profile = this.getProfile();
    const index = lessonsList.findIndex(l => l.id === lessonId);
    if (index <= 0) return true; // First lesson always unlocked
    const previousLesson = lessonsList[index - 1];
    return profile.completed_lessons.includes(previousLesson.id);
  }
};
