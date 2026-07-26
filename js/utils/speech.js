/* ==========================================================================
   Learning Language - Web Speech API Pronunciation Utility
   Supports Normal (1.0x) and Slow (0.65x) audio speeds
   ========================================================================== */

export const Speech = {
  isSupported() {
    return 'speechSynthesis' in window;
  },

  speak(text, lang = 'en-US', rate = 0.9) {
    if (!this.isSupported()) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel(); // Stop any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    // Try finding an English voice
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) {
      utterance.voice = enVoice;
    }

    window.speechSynthesis.speak(utterance);
  },

  speakSlow(text, lang = 'en-US') {
    this.speak(text, lang, 0.65);
  }
};
