/* ==========================================================================
   Learning Language - Vector SVG Icons
   Replaces native keyboard/system emojis with styled custom vector icons
   ========================================================================== */

const line = (name, size, paths, weight = 1.6) =>
  `<svg class="icon icon-${name}" aria-hidden="true" viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

export const Icons = {
  /**
   * Line icons: header buttons, lives, audio
   */
  close(size = 18) {
    return line('close', size, '<path d="M4 4l8 8M12 4l-8 8"/>');
  },

  back(size = 18) {
    return line('back', size, '<path d="M10 3.5 5.5 8l4.5 4.5"/>');
  },

  more(size = 20) {
    return line('more', size, '<path d="M8 3.2v.1M8 8v.1M8 12.8v.1"/>', 2.6);
  },

  lock(size = 16) {
    return line('lock', size, '<path d="M3.5 7.5h9v6h-9zM5.5 7.5V5a2.5 2.5 0 0 1 5 0v2.5"/>');
  },

  life(size = 20) {
    return line('life', size, '<path d="M8 13.2C4 10 2.5 8.2 2.5 6A2.8 2.8 0 0 1 8 5a2.8 2.8 0 0 1 5.5 1C13.5 8.2 12 10 8 13.2z"/>');
  },

  listen(size = 20) {
    return line('listen', size, '<path d="M2.5 6v4H5l3.5 3V3L5 6zM10.8 6a3 3 0 0 1 0 4M12.5 4.2a5.5 5.5 0 0 1 0 7.6"/>');
  },

  /**
   * Heart (Lives)
   */
  heart(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-heart" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  },

  /**
   * Broken Heart (Life Lost)
   */
  heartBroken(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-heart-broken" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09L10 9l3.5 3.5L11.5 16l4.5 2.85L12 21.35z"/></svg>`;
  },

  /**
   * Stopwatch / Live Timer
   */
  timer(size = 13, color = 'currentColor') {
    return `<svg class="icon icon-timer" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42A8.962 8.962 0 0012 4c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>`;
  },

  /**
   * Audio Speaker Normal
   */
  speaker(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-speaker" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  },

  /**
   * Audio Slow Speed
   */
  slow(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-slow" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 4C7.03 4 3 8.03 3 13s4.03 9 9 9 9-4.03 9-9c0-4.97-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7zm1-11h-2v6l5.25 3.15.75-1.23-4.5-2.67V9z"/></svg>`;
  },

  /**
   * Lightbulb Hint
   */
  hint(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-hint" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z"/></svg>`;
  },

  /**
   * Star (XP / Level)
   */
  star(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-star" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
  },

  /**
   * Fire (Streak Days)
   */
  fire(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-fire" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M13.5 6C12.4 8.5 11 10.5 9 12.5 7.5 14 6 15 6 17c0 3.31 2.69 6 6 6s6-2.69 6-6c0-3.5-3-6-4.5-11zm-1.5 15c-2.21 0-4-1.79-4-4 0-1.12.53-2.12 1.34-3.03C10.6 12.53 11.8 10.8 12.5 9c.8 1.8 2.2 3.6 3.2 4.97.8 1 1.3 1.9 1.3 3.03 0 2.21-1.79 4-4 4z"/></svg>`;
  },

  /**
   * User Profile
   */
  user(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-user" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
  },

  /**
   * Game Controller
   */
  game(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-game" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H9v2H7v-2H5v-2h2V9h2v2h2v2zm4.5 1c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>`;
  },

  /**
   * Question / Help
   */
  question(size = 16, color = 'currentColor') {
    return `<svg class="icon icon-question" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16h-2v-2h2v2zm1.07-7.75l-.9.92C12.45 11.9 12 12.5 12 14h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>`;
  },

  /**
   * Book (Explanation)
   */
  book(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-book" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>`;
  },

  /**
   * Celebration / Party Bonus
   */
  party(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-party" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>`;
  },

  /**
   * Trophy (Victory)
   */
  trophy(size = 48, color = 'currentColor') {
    return `<svg class="icon icon-trophy" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V18H9v2h6v-2h-2v-2.1c1.94-.37 3.44-1.89 3.61-3.84C19.08 11.63 21 9.55 21 7V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>`;
  },

  /**
   * Gem / Diamond (XP / Currency)
   */
  gem(size = 24, color = 'currentColor') {
    return `<svg class="icon icon-gem" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M19 3H5L2 9l10 12L22 9l-3-6zM9.62 8l1.5-3h1.76l1.5 3H9.62zM11 10h2v7.38L11 10z"/></svg>`;
  },

  /**
   * Crown (Mastery)
   */
  crown(size = 24, color = 'currentColor') {
    return `<svg class="icon icon-crown" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1h14v1z"/></svg>`;
  },

  /**
   * Skull / Retry (Failure)
   */
  skull(size = 48, color = 'currentColor') {
    return `<svg class="icon icon-skull" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M12 2C6.48 2 2 6.48 2 12c0 3.69 2.01 6.91 5 8.65V22h10v-1.35c2.99-1.74 5-4.96 5-8.65 0-5.52-4.48-10-10-10zm-3 11c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>`;
  },

  /**
   * Checkmark (Correct)
   */
  check(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-check" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
  },

  /**
   * Cross (Incorrect)
   */
  cross(size = 14, color = 'currentColor') {
    return `<svg class="icon icon-cross" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" style="vertical-align: -2px; display: inline-block;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`;
  }
};
