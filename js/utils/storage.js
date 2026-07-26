/* ==========================================================================
   Learning Language - LocalStorage Utility
   ========================================================================== */

const STORAGE_KEY = 'eq98_user_profile_v1';

const DEFAULT_PROFILE = {
  user_id: 'player_default',
  name: 'Retro Player',
  current_level: 1,
  total_xp: 0,
  streak_days: 1,
  last_active_date: new Date().toISOString().split('T')[0],
  completed_lessons: [],
  failed_attempts: {},
  skipped_explanations: {}
};

export const Storage = {
  loadProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return { ...DEFAULT_PROFILE };
      const parsed = JSON.parse(data);
      this.updateStreak(parsed);
      return parsed;
    } catch (e) {
      console.warn('Failed to load storage, using defaults:', e);
      return { ...DEFAULT_PROFILE };
    }
  },

  saveProfile(profile) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save to storage:', e);
    }
  },

  updateName(newName) {
    const profile = this.loadProfile();
    profile.name = newName || 'Retro Player';
    this.saveProfile(profile);
    return profile;
  },

  updateStreak(profile) {
    const today = new Date().toISOString().split('T')[0];
    if (profile.last_active_date === today) return;

    const last = new Date(profile.last_active_date);
    const now = new Date(today);
    const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      profile.streak_days += 1;
    } else if (diffDays > 1) {
      profile.streak_days = 1;
    }
    profile.last_active_date = today;
    this.saveProfile(profile);
  },

  resetProgress() {
    localStorage.removeItem(STORAGE_KEY);
    return { ...DEFAULT_PROFILE };
  }
};
