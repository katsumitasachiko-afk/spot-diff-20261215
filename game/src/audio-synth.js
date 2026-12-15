/** Small original WebAudio instrument for finds, misses, hints, and chapter bells. */
export class AudioSynth {
  constructor() {
    this.context = null;
    this.master = null;
  }

  unlock() {
    if (this.context === null) {
      const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContextClass) return false;
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    return true;
  }

  tone(frequency, start, duration, volume, type = 'sine', endFrequency = null) {
    if (this.context === null || this.master === null) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency !== null) {
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  playFind(streak = 0) {
    if (!this.unlock()) return;
    const now = this.context.currentTime;
    const lift = Math.min(6, streak) * 24;
    this.tone(440 + lift, now, 0.22, 0.16, 'triangle');
    this.tone(660 + lift * 1.5, now + 0.055, 0.28, 0.11, 'sine');
  }

  playWrong() {
    if (!this.unlock()) return;
    const now = this.context.currentTime;
    this.tone(135, now, 0.22, 0.14, 'triangle', 82);
  }

  playHint() {
    if (!this.unlock()) return;
    const now = this.context.currentTime;
    this.tone(520, now, 0.34, 0.07, 'sine', 690);
    this.tone(780, now + 0.12, 0.3, 0.05, 'sine', 930);
  }

  playChapter() {
    if (!this.unlock()) return;
    const now = this.context.currentTime;
    [392, 494, 587, 784].forEach((frequency, index) => {
      this.tone(frequency, now + index * 0.075, 0.65, 0.09, 'triangle');
    });
  }

  playFinish() {
    if (!this.unlock()) return;
    const now = this.context.currentTime;
    [261, 329, 392, 523, 659].forEach((frequency, index) => {
      this.tone(frequency, now + index * 0.09, 0.9, 0.08, index === 4 ? 'sine' : 'triangle');
    });
  }
}
