// Web Audio API Synthesizer (Zero external dependencies, zero copyright, 100% reliable)
class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playHover() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  public playClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {}
  }

  public playPortalWarp() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Low bass sweep
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(80, now);
      osc1.frequency.exponentialRampToValueAtTime(320, now + 1.2);

      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start();
      osc1.stop(now + 1.2);

      // Cosmic shimmering high sine
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(600, now);
      osc2.frequency.exponentialRampToValueAtTime(2400, now + 1.2);

      gain2.gain.setValueAtTime(0.08, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start();
      osc2.stop(now + 1.2);
    } catch {}
  }

  public playCameraShutter() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.setValueAtTime(300, now + 0.05);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(now + 0.12);
    } catch {}
  }

  public playMissionSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const notes = [261.63, 329.63, 392.00, 523.25]; // C, E, G, C (Major chord arpeggio)
      const now = this.ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);

        gain.gain.setValueAtTime(0.09, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.4);
      });
    } catch {}
  }

  public playStamp() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Heavy mechanical rubber stamp thud
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.14);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch {}
  }
}

export const sounds = new SoundEngine();

export type RadioStationId = 'off' | 'los-santos' | 'mirchi' | 'nightride' | 'meadow';

export interface RadioStation {
  id: RadioStationId;
  name: string;
  frequency: string;
  genre: string;
  accentColor: string;
}

export const RADIO_STATIONS: RadioStation[] = [
  { id: 'los-santos', name: 'Radio Los Santos', frequency: '106.1 FM', genre: 'West Coast G-Funk', accentColor: '#ff9933' },
  { id: 'mirchi',     name: 'Radio Mirchi Bharat', frequency: '98.3 FM', genre: 'Desi Lo-Fi Fusion', accentColor: '#ff6b35' },
  { id: 'nightride',  name: 'NightRide FM', frequency: '104.5 FM', genre: 'Cyberpunk Synthwave', accentColor: '#b347ff' },
  { id: 'meadow',     name: 'Valley Moonlight Chill', frequency: '92.4 FM', genre: 'Ambient Starlight', accentColor: '#00f5ff' },
];

class ProceduralRadioEngine {
  private ctx: AudioContext | null = null;
  private currentStation: RadioStationId = 'off';
  private timer: number | null = null;
  private step: number = 0;
  private masterGain: GainNode | null = null;
  private listeners: Array<(station: RadioStationId) => void> = [];

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(fn: (station: RadioStationId) => void) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn(this.currentStation));
  }

  public getStation(): RadioStationId {
    return this.currentStation;
  }

  public setStation(station: RadioStationId) {
    this.init();
    if (this.currentStation === station) return;
    this.stopPlayback();
    this.currentStation = station;
    this.notify();

    if (station !== 'off') {
      this.startPlayback(station);
    }
  }

  public toggleNext() {
    const list: RadioStationId[] = ['los-santos', 'mirchi', 'nightride', 'meadow', 'off'];
    const idx = list.indexOf(this.currentStation);
    const next = list[(idx + 1) % list.length];
    this.setStation(next);
  }

  private stopPlayback() {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this.step = 0;
  }

  private startPlayback(station: RadioStationId) {
    if (!this.ctx || !this.masterGain) return;
    this.step = 0;

    const intervalMs = station === 'nightride' ? 140 : station === 'los-santos' ? 220 : 380;

    this.timer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain) return;
      this.tick(station);
      this.step++;
    }, intervalMs);
  }

  private tick(station: RadioStationId) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    try {
      if (station === 'los-santos') {
        // G-Funk bassline + whistle
        const bassNotes = [73.42, 73.42, 82.41, 87.31, 98.00, 98.00, 87.31, 82.41]; // D2, E2, F2, G2
        const bassFreq = bassNotes[this.step % bassNotes.length];

        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'sawtooth';
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        // Lowpass filter for smooth groove
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(260, now);

        bassGain.gain.setValueAtTime(0.12, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        bassOsc.connect(filter);
        filter.connect(bassGain);
        bassGain.connect(this.masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + 0.21);

        // Whistle lead on every 4th beat
        if (this.step % 4 === 0) {
          const leadOsc = this.ctx.createOscillator();
          const leadGain = this.ctx.createGain();
          leadOsc.type = 'sine';
          const leadNotes = [587.33, 659.25, 783.99, 880.00];
          leadOsc.frequency.setValueAtTime(leadNotes[(this.step / 4) % leadNotes.length], now);

          leadGain.gain.setValueAtTime(0.04, now);
          leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

          leadOsc.connect(leadGain);
          leadGain.connect(this.masterGain);
          leadOsc.start(now);
          leadOsc.stop(now + 0.6);
        }
      } else if (station === 'mirchi') {
        // Indian Classical Lo-Fi Fusion drone + chimes
        const ragaNotes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // Sa Re Ga Pa Dha Sa
        const freq = ragaNotes[(this.step * 3) % ragaNotes.length];

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.5);

        // Gentle tanpura drone pulse every 8 steps
        if (this.step % 8 === 0) {
          const droneOsc = this.ctx.createOscillator();
          const droneGain = this.ctx.createGain();
          droneOsc.type = 'triangle';
          droneOsc.frequency.setValueAtTime(130.81, now); // C3 Sa

          droneGain.gain.setValueAtTime(0.08, now);
          droneGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

          droneOsc.connect(droneGain);
          droneGain.connect(this.masterGain);
          droneOsc.start(now);
          droneOsc.stop(now + 2.2);
        }
      } else if (station === 'nightride') {
        // 80s Cyberpunk Synthwave Rolling Bass Arp
        const arpNotes = [110.00, 110.00, 130.81, 110.00, 146.83, 130.81, 98.00, 110.00]; // Am scale
        const freq = arpNotes[this.step % arpNotes.length];

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, now);
        filter.Q.setValueAtTime(4, now);

        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (station === 'meadow') {
        // Celestial Moonlight Lo-Fi Ambient Pad & Wind Chimes
        const celestialNotes = [329.63, 392.00, 440.00, 523.25, 659.25]; // E4, G4, A4, C5, E5
        const freq = celestialNotes[this.step % celestialNotes.length];

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 1.2);
      }
    } catch {}
  }
}

export const radio = new ProceduralRadioEngine();

