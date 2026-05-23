// Sound utility for portfolio interactions
class SoundManager {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private enabled: boolean = true;

  constructor() {
    this.initSounds();
  }

  private initSounds() {
    // Create simple beep sounds using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Hover sound
    this.createSound('hover', audioContext, 800, 0.1, 0.05);
    
    // Click sound
    this.createSound('click', audioContext, 600, 0.15, 0.08);
    
    // Section change sound
    this.createSound('section', audioContext, 400, 0.12, 0.1);
  }

  private createSound(name: string, context: AudioContext, frequency: number, volume: number, duration: number) {
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(volume, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + duration);
    
    // Store a function to replay the sound
    const audio = document.createElement('audio');
    this.sounds.set(name, audio);
  }

  play(soundName: string) {
    if (!this.enabled) return;
    
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      const config = {
        hover: { freq: 800, vol: 0.08, dur: 0.05 },
        click: { freq: 600, vol: 0.12, dur: 0.08 },
        section: { freq: 400, vol: 0.1, dur: 0.1 }
      }[soundName] || { freq: 600, vol: 0.1, dur: 0.05 };
      
      oscillator.frequency.value = config.freq;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(config.vol, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + config.dur);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + config.dur);
    } catch (error) {
      console.log('Sound playback failed:', error);
    }
  }

  toggle() {
    this.enabled = !this.enabled;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }
}

export const soundManager = new SoundManager();
