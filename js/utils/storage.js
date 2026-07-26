/* ==========================================================================
   Learning Language - LocalStorage Utility
   ========================================================================== */

const STORAGE_KEY = 'eq98_user_profile_v1';

function getLocalDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const DEFAULT_PROFILE = {
  user_id: 'player_default',
  name: 'Retro Player',
  selected_course: 'english',
  current_level: 1,
  total_xp: 0,
  streak_days: 1,
  last_active_date: getLocalDateString(),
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
      if (!parsed.selected_course) parsed.selected_course = 'english';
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

  updateSelectedCourse(courseId) {
    const profile = this.loadProfile();
    profile.selected_course = courseId || 'english';
    this.saveProfile(profile);
    return profile;
  },

  updateStreak(profile) {
    const today = getLocalDateString();
    if (!profile.last_active_date) {
      profile.last_active_date = today;
      profile.streak_days = 1;
      this.saveProfile(profile);
      return;
    }
    if (profile.last_active_date === today) return;

    const [y1, m1, d1] = profile.last_active_date.split('-').map(Number);
    const [y2, m2, d2] = today.split('-').map(Number);
    
    // Compare in local midnight timestamps
    const lastDate = new Date(y1, m1 - 1, d1);
    const nowDate = new Date(y2, m2 - 1, d2);
    const diffDays = Math.round((nowDate - lastDate) / (1000 * 60 * 60 * 24));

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
    return { ...DEFAULT_PROFILE, last_active_date: getLocalDateString() };
  }
};
