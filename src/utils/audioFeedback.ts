/**
 * Luxury Micro-Interaction Audio Synthesizer (Web Audio API)
 * Generates soft, silky 'whoosh' and subtle tactile 'click' sound effects
 * without relying on external network assets or causing playback delays.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Play a soft, airy, luxury "whoosh" sound on button proximity or hover
 */
export function playSoftWhoosh(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    // Create Pink/White Noise Buffer for soft wind sweep
    const bufferSize = ctx.sampleRate * 0.12; // 120ms
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    // Filter to give smooth luxury sweep
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(450, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.08);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.12);
    filter.Q.setValueAtTime(3.0, now);

    // Subtle sine harmonic underpinning
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.12);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.035, now + 0.04);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.045, now + 0.03);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    // Connect nodes
    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    whiteNoise.start(now);
    osc.start(now);

    whiteNoise.stop(now + 0.13);
    osc.stop(now + 0.13);
  } catch {
    // Audio policies or unsupported context handled silently
  }
}

/**
 * Play a resonant, crystal-clear, professional "ding" chime for high-importance actions
 */
export function playDingSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Harmonic Fundamental Chime (E6 / ~1318.5 Hz)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(1318.5, now);
    osc1.frequency.exponentialRampToValueAtTime(1320, now + 0.35);

    // Overtone Harmonic (B6 / ~1975.5 Hz for rich crystal brilliance)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1975.5, now);
    osc2.frequency.exponentialRampToValueAtTime(1980, now + 0.28);

    // Sparkle Harmonic (E7 / ~2637 Hz)
    const osc3 = ctx.createOscillator();
    osc3.type = 'triangle';
    osc3.frequency.setValueAtTime(2637, now);
    osc3.frequency.exponentialRampToValueAtTime(2640, now + 0.15);

    // Primary Chime Envelope
    const gain1 = ctx.createGain();
    gain1.gain.setValueAtTime(0.001, now);
    gain1.gain.linearRampToValueAtTime(0.18, now + 0.006);
    gain1.gain.exponentialRampToValueAtTime(0.04, now + 0.12);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    // Overtone Envelope
    const gain2 = ctx.createGain();
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.linearRampToValueAtTime(0.09, now + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    // Sparkle Envelope
    const gain3 = ctx.createGain();
    gain3.gain.setValueAtTime(0.001, now);
    gain3.gain.linearRampToValueAtTime(0.04, now + 0.004);
    gain3.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    // Master Highpass Filter to ensure crystal clarity
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(900, now);

    // Connections
    osc1.connect(gain1);
    gain1.connect(filter);

    osc2.connect(gain2);
    gain2.connect(filter);

    osc3.connect(gain3);
    gain3.connect(filter);

    filter.connect(ctx.destination);

    // Start oscillators
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    // Stop oscillators
    osc1.stop(now + 0.58);
    osc2.stop(now + 0.40);
    osc3.stop(now + 0.20);
  } catch {
    // Handle gracefully
  }
}

/**
 * Play a crisp, gentle tactile 'click' on interaction
 */
export function playSoftClick(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Primary High Frequency Click Tap
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.035);

    // Filtered resonant snap
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(800, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Handle gracefully
  }
}
