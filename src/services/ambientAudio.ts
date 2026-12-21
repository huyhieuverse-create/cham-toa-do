export interface BuiltInTrack {
  id: string;
  titleVi: string;
  titleEn: string;
  moodVi: string;
  moodEn: string;
}

export const BUILT_IN_TRACKS: BuiltInTrack[] = [
  {
    id: 'ho-tay',
    titleVi: 'Chiều Hồ Tây',
    titleEn: 'West Lake Afternoon',
    moodVi: 'Lo-fi Piano êm dịu',
    moodEn: 'Soft Lo-fi Piano',
  },
  {
    id: 'pho-co',
    titleVi: 'Phố Cổ Sáng Sớm',
    titleEn: 'Old Quarter Morning',
    moodVi: 'Giai điệu Acoustic nhẹ',
    moodEn: 'Gentle Acoustic Chill',
  },
  {
    id: 'bao-tang',
    titleVi: 'Mưa Nhẹ Bảo Tàng',
    titleEn: 'Museum Rain',
    moodVi: 'Tiếng mưa & hợp âm êm',
    moodEn: 'Soft Rain & Ambient Pad',
  },
];

// Chord progressions in Hz
const LOFI_CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

const ACOUSTIC_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

const RAIN_CHORDS: number[][] = [
  [196.0, 246.94, 293.66, 369.99], // Gmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
  [146.83, 220.0, 261.63, 329.63], // Dm9-ish
];

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private timers: number[] = [];
  private playing = false;
  private volume = 0.5;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private clearLoops() {
    for (const id of this.timers) window.clearInterval(id);
    this.timers = [];
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
      } catch {
        /* already stopped */
      }
      try {
        node.disconnect();
      } catch {
        /* ignore */
      }
    }
    this.activeNodes = [];
  }

  private trackOsc(osc: OscillatorNode, gain: GainNode) {
    this.activeNodes.push(osc, gain);
  }

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    durationSec: number,
    peakGain: number,
    type: OscillatorType = 'sine',
    attackSec = 0.25,
  ) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peakGain, now + attackSec);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  private startLoFi(ctx: AudioContext, filter: BiquadFilterNode) {
    let step = 0;
    const triggerChord = () => {
      const chord = LOFI_CHORDS[step % LOFI_CHORDS.length];
      chord.forEach((f, i) => {
        this.playTone(ctx, filter, f, 4.4, i === 0 ? 0.14 : 0.08, i === 0 ? 'triangle' : 'sine', 0.35);
      });
      // Soft high melodic chime
      const chime = chord[(step + 2) % chord.length] * 2;
      window.setTimeout(() => {
        if (!this.playing) return;
        this.playTone(ctx, filter, chime, 2.2, 0.045, 'sine', 0.1);
      }, 1500);
      step++;
    };
    triggerChord();
    this.timers.push(window.setInterval(triggerChord, 4200));
  }

  private startAcoustic(ctx: AudioContext, filter: BiquadFilterNode) {
    let step = 0;
    // Soft background pad
    const playPad = () => {
      const base = step % 2 === 0 ? 130.81 : 146.83;
      this.playTone(ctx, filter, base, 5.2, 0.075, 'sine', 1.1);
      this.playTone(ctx, filter, base * 1.5, 5.2, 0.05, 'triangle', 1.2);
    };
    playPad();
    this.timers.push(window.setInterval(playPad, 4800));

    // Gentle plucked pentatonic arpeggio
    const pattern = [0, 2, 3, 5, 4, 2, 1, 3, 6, 4, 2, 0];
    const pluck = () => {
      const freq = ACOUSTIC_NOTES[pattern[step % pattern.length]];
      this.playTone(ctx, filter, freq, 1.9, 0.085, 'triangle', 0.03);
      step++;
    };
    pluck();
    this.timers.push(window.setInterval(pluck, 820));
  }

  private startRain(ctx: AudioContext, filter: BiquadFilterNode) {
    // Pink-ish noise buffer for soft rain texture
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 1100;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.55;

    noise.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(filter);
    noise.start();
    this.activeNodes.push(noise, rainFilter, rainGain);

    let step = 0;
    const triggerPad = () => {
      const chord = RAIN_CHORDS[step % RAIN_CHORDS.length];
      chord.forEach((f, i) => {
        this.playTone(ctx, filter, f, 5.6, i === 0 ? 0.1 : 0.06, 'sine', 1.4);
      });
      step++;
    };
    triggerPad();
    this.timers.push(window.setInterval(triggerPad, 5200));
  }

  async tryAutoPlay(trackId: string, volume?: number): Promise<boolean> {
    if (typeof volume === 'number') this.volume = Math.max(0, Math.min(1, volume));
    try {
      const ctx = this.ensureContext();
      if (ctx.state === 'suspended') {
        await Promise.race([
          ctx.resume().catch(() => {}),
          new Promise<void>((resolve) => window.setTimeout(resolve, 250)),
        ]);
      }
      if (ctx.state === 'running') {
        this.play(trackId, this.volume);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  play(trackId: string, volume?: number) {
    if (typeof volume === 'number') this.volume = Math.max(0, Math.min(1, volume));
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    this.clearLoops();
    this.playing = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = trackId === 'pho-co' ? 1800 : 1200;
    filter.connect(this.masterGain!);
    this.activeNodes.push(filter);

    if (trackId === 'pho-co') this.startAcoustic(ctx, filter);
    else if (trackId === 'bao-tang') this.startRain(ctx, filter);
    else this.startLoFi(ctx, filter);

    const now = ctx.currentTime;
    this.masterGain!.gain.cancelScheduledValues(now);
    this.masterGain!.gain.setTargetAtTime(this.volume * 0.65, now, 0.15);
  }

  setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.65, this.ctx.currentTime, 0.08);
    }
  }

  stop() {
    this.playing = false;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0, now, 0.08);
    }
    this.clearLoops();
  }

  isPlaying(): boolean {
    return this.playing;
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }

  // Keep reference to satisfy lint if needed
  protected _unused = this.trackOsc;
}
