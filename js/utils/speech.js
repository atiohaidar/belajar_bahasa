/* ==========================================================================
   Learning Language - Pure W3C Web Speech API Pronunciation Utility
   100% Safe, Legal, Client-Side HTML5 Standard Speech Engine
   ========================================================================== */

export const Speech = {
  voices: [],

  init() {
    if (this.isSupported()) {
      this.loadVoices();
      if ('onvoiceschanged' in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  },

  loadVoices() {
    if (this.isSupported()) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
  },

  isSupported() {
    return 'speechSynthesis' in window;
  },

  getBestVoice(lang = 'en-US') {
    const targetPrefix = (lang || 'en').split('-')[0].toLowerCase();
    const available = this.voices.length > 0 ? this.voices : (window.speechSynthesis ? window.speechSynthesis.getVoices() : []);
    
    const langVoices = available.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(targetPrefix));
    if (langVoices.length === 0) return null;

    // Rank 1: Online Natural / Neural / Google / Microsoft Jenny / Sun-Hi voices
    const naturalVoice = langVoices.find(v => {
      const name = (v.name || '').toLowerCase();
      return name.includes('natural') || name.includes('online') || name.includes('google') || name.includes('neural');
    });
    if (naturalVoice) return naturalVoice;

    // Rank 2: Premium / Enhanced / Microsoft voices
    const enhancedVoice = langVoices.find(v => {
      const name = (v.name || '').toLowerCase();
      return name.includes('premium') || name.includes('enhanced') || name.includes('microsoft');
    });
    if (enhancedVoice) return enhancedVoice;

    // Rank 3: Default matching language voice
    return langVoices[0];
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

    const bestVoice = this.getBestVoice(lang);
    if (bestVoice) {
      utterance.voice = bestVoice;
    }

    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('WebSpeech error:', e);
    }
  },

  speakSlow(text, lang = 'en-US') {
    this.speak(text, lang, 0.65);
  }
};

Speech.init();
