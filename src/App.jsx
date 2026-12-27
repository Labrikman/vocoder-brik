import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Zap,
  Sliders,
  Shuffle,
  Download,
  Upload,
  Play,
  Square,
  Power,
  Cpu,
  Music,
  Radio,
  Sparkles,
  AlertTriangle,
  Keyboard
} from 'lucide-react';

// ============================================================================
// CONSTANTES MUSICALES, PRESETS D'USINE & TABLES DE FORMANTS (100% ORIGINAL)
// ============================================================================

const FACTORY_PRESETS = [
  {
    id: 'daft-robot',
    name: '01. CYBER ROBOT',
    mode: 'ADVANCED',
    bands: 24,
    formantShift: 0,
    filterQ: 14,
    attack: 0.006,
    release: 0.045,
    sibilance: 0.55,
    carrierWave: 'SUPERSAW',
    subOctave: 0.45,
    noiseMix: 0.08,
    drive: 0.28,
    bitcrush: 0.0,
    sampleRateRed: 1,
    ringMod: 0.0,
    ringFreq: 180,
    chorus: 0.45,
    reverbMix: 0.22,
    dryWet: 1.0,
    modGain: 1.6,
    gateThresh: -48,
    freeze: false,
    octaveShift: 0
  },
  {
    id: 'vintage-78',
    name: '02. VINTAGE KRAFT',
    mode: 'VINTAGE',
    bands: 12,
    formantShift: -2,
    filterQ: 7.5,
    attack: 0.014,
    release: 0.09,
    sibilance: 0.35,
    carrierWave: 'PULSE',
    subOctave: 0.35,
    noiseMix: 0.12,
    drive: 0.42,
    bitcrush: 0.12,
    sampleRateRed: 2,
    ringMod: 0.0,
    ringFreq: 110,
    chorus: 0.3,
    reverbMix: 0.18,
    dryWet: 1.0,
    modGain: 1.5,
    gateThresh: -45,
    freeze: false,
    octaveShift: 0
  },
  {
    id: 'talkbox-funk',
    name: '03. TALK-TUBE FUNK',
    mode: 'TALKBOX',
    bands: 16,
    formantShift: 2.5,
    filterQ: 9.5,
    attack: 0.004,
    release: 0.035,
    sibilance: 0.72,
    carrierWave: 'SAWTOOTH',
    subOctave: 0.25,
    noiseMix: 0.03,
    drive: 0.68,
    bitcrush: 0.0,
    sampleRateRed: 1,
    ringMod: 0.05,
    ringFreq: 240,
    chorus: 0.15,
    reverbMix: 0.14,
    dryWet: 1.0,
    modGain: 1.8,
    gateThresh: -46,
    freeze: false,
    octaveShift: 0
  },
  {
    id: '8bit-demon',
    name: '04. 8-BIT DEMON',
    mode: 'VINTAGE',
    bands: 8,
    formantShift: -7.5,
    filterQ: 11,
    attack: 0.005,
    release: 0.06,
    sibilance: 0.45,
    carrierWave: 'FM_METAL',
    subOctave: 0.85,
    noiseMix: 0.15,
    drive: 0.78,
    bitcrush: 0.72,
    sampleRateRed: 9,
    ringMod: 0.38,
    ringFreq: 92,
    chorus: 0.25,
    reverbMix: 0.3,
    dryWet: 1.0,
    modGain: 1.9,
    gateThresh: -48,
    freeze: false,
    octaveShift: -1
  },
  {
    id: 'cyber-choir',
    name: '05. CELESTIAL CHOIR',
    mode: 'CHOIR',
    bands: 32,
    formantShift: 3.5,
    filterQ: 16,
    attack: 0.035,
    release: 0.22,
    sibilance: 0.3,
    carrierWave: 'SUPERSAW',
    subOctave: 0.5,
    noiseMix: 0.18,
    drive: 0.15,
    bitcrush: 0.0,
    sampleRateRed: 1,
    ringMod: 0.0,
    ringFreq: 220,
    chorus: 0.9,
    reverbMix: 0.55,
    dryWet: 1.0,
    modGain: 1.5,
    gateThresh: -50,
    freeze: false,
    octaveShift: 0
  },
  {
    id: 'laser-glitch',
    name: '06. LASER GLITCH X',
    mode: 'ADVANCED',
    bands: 32,
    formantShift: 6.0,
    filterQ: 24,
    attack: 0.002,
    release: 0.02,
    sibilance: 0.85,
    carrierWave: 'FM_METAL',
    subOctave: 0.3,
    noiseMix: 0.2,
    drive: 0.55,
    bitcrush: 0.48,
    sampleRateRed: 5,
    ringMod: 0.52,
    ringFreq: 430,
    chorus: 0.65,
    reverbMix: 0.28,
    dryWet: 1.0,
    modGain: 1.8,
    gateThresh: -46,
    freeze: false,
    octaveShift: 1
  }
];

// Formants de voyelles (F1, F2, F3 en Hz) pour le générateur vocal synthétique intégré
const VOWEL_FORMANTS = [
  { name: 'A', f1: 730, f2: 1090, f3: 2440, sibilant: 0.05 },
  { name: 'E', f1: 530, f2: 1840, f3: 2480, sibilant: 0.12 },
  { name: 'I', f1: 270, f2: 2290, f3: 3010, sibilant: 0.55 },
  { name: 'O', f1: 570, f2: 840, f3: 2410, sibilant: 0.04 },
  { name: 'U', f1: 300, f2: 870, f3: 2240, sibilant: 0.08 },
  { name: 'S-T', f1: 420, f2: 1950, f3: 3400, sibilant: 0.95 },
  { name: 'OU', f1: 350, f2: 720, f3: 2300, sibilant: 0.06 },
  { name: 'AI', f1: 660, f2: 1720, f3: 2550, sibilant: 0.25 }
];

// Riffs automatiques du synthétiseur Carrier (accords / arpèges)
const RIFF_PATTERNS = {
  ROBOT_FUNK: [
    [45, 57, 60, 64], // Am7
    [45, 57, 60, 64],
    [48, 60, 64, 67], // Cmaj
    [50, 62, 65, 69], // Dm7
    [43, 55, 59, 62], // G
    [41, 53, 57, 60], // Fmaj
    [40, 52, 56, 59], // E7
    [45, 52, 57, 64]
  ],
  CYBER_BASS: [
    [36, 48],
    [36, 48],
    [39, 51],
    [41, 53],
    [36, 48],
    [43, 55],
    [41, 53],
    [39, 51]
  ],
  CHORD_PAD: [
    [48, 55, 60, 63, 67], // Cm9
    [48, 55, 60, 63, 67],
    [44, 51, 56, 60, 63], // Abmaj7
    [44, 51, 56, 60, 63],
    [41, 48, 53, 56, 60], // Fm7
    [41, 48, 53, 56, 60],
    [43, 50, 55, 59, 62], // G7
    [43, 50, 55, 59, 62]
  ]
};

// Notes du clavier 2 octaves (C3 à C5) + raccourcis AZERTY / QWERTY universels
const KEYBOARD_NOTES = [
  { midi: 48, label: 'C3', black: false, keyHint: 'Q/A' },
  { midi: 49, label: 'C#', black: true, keyHint: 'Z/W' },
  { midi: 50, label: 'D3', black: false, keyHint: 'S' },
  { midi: 51, label: 'D#', black: true, keyHint: 'E' },
  { midi: 52, label: 'E3', black: false, keyHint: 'D' },
  { midi: 53, label: 'F3', black: false, keyHint: 'F' },
  { midi: 54, label: 'F#', black: true, keyHint: 'T' },
  { midi: 55, label: 'G3', black: false, keyHint: 'G' },
  { midi: 56, label: 'G#', black: true, keyHint: 'Y' },
  { midi: 57, label: 'A3', black: false, keyHint: 'H' },
  { midi: 58, label: 'A#', black: true, keyHint: 'U' },
  { midi: 59, label: 'B3', black: false, keyHint: 'J' },
  { midi: 60, label: 'C4', black: false, keyHint: 'K' },
  { midi: 61, label: 'C#', black: true, keyHint: 'O' },
  { midi: 62, label: 'D4', black: false, keyHint: 'L' },
  { midi: 63, label: 'D#', black: true, keyHint: 'P' },
  { midi: 64, label: 'E4', black: false, keyHint: 'M/;' },
  { midi: 65, label: 'F4', black: false, keyHint: '!' }
];

// Mapping KeyboardEvent.code (compatible AZERTY français ET QWERTY sans conflit)
const CODE_TO_MIDI = {
  KeyA: 48,
  KeyW: 49,
  KeyS: 50,
  KeyE: 51,
  KeyD: 52,
  KeyF: 53,
  KeyT: 54,
  KeyG: 55,
  KeyY: 56,
  KeyH: 57,
  KeyU: 58,
  KeyJ: 59,
  KeyK: 60,
  KeyO: 61,
  KeyL: 62,
  KeyP: 63,
  Semicolon: 64,
  Quote: 65
};

const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// Génération de courbe de saturation analogique / tube (Float32Array pré-alloué)
function createTubeDistortionCurve(driveAmount = 0.3) {
  const samples = 2048;
  const curve = new Float32Array(samples);
  const k = driveAmount * 140 + 1;
  for (let i = 0; i < samples; ++i) {
    const x = (i * 2) / samples - 1;
    // Asymétrie type lampe chaude + soft clipping
    const asym = x + 0.12 * driveAmount * x * x;
    curve[i] = ((3 + k) * asym * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(asym));
  }
  return curve;
}

// Génération d'une réponse impulsionnelle stéréo courte (Cyber Room Reverb sans fichier externe)
function createImpulseResponse(ctx, duration = 1.4, decay = 3.2) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      channelData[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

// ============================================================================
// CODE INLINE DE L'AUDIOWORKLET BASSE LATENCE (DSP ENVELOPPES + BITCRUSHER)
// ============================================================================
const WORKLET_CODE = `
class PixelCrushProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'bitDepth', defaultValue: 16, minValue: 2, maxValue: 16, automationRate: 'k-rate' },
      { name: 'downsample', defaultValue: 1, minValue: 1, maxValue: 28, automationRate: 'k-rate' },
      { name: 'mix', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' }
    ];
  }
  constructor() {
    super();
    this.phase = 0;
    this.lastL = 0;
    this.lastR = 0;
  }
  process(inputs, outputs, parameters) {
    const input = inputs[0];
    const output = outputs[0];
    if (!input || !input.length) return true;

    const bits = parameters.bitDepth[0];
    const stepFactor = Math.pow(2, bits) * 0.5;
    const ds = Math.max(1, Math.floor(parameters.downsample[0]));
    const mix = parameters.mix[0];

    const inL = input[0];
    const inR = input.length > 1 ? input[1] : input[0];
    const outL = output[0];
    const outR = output.length > 1 ? output[1] : null;

    for (let i = 0; i < inL.length; i++) {
      this.phase++;
      if (this.phase >= ds) {
        this.phase = 0;
        this.lastL = Math.round(inL[i] * stepFactor) / stepFactor;
        this.lastR = Math.round(inR[i] * stepFactor) / stepFactor;
      }
      outL[i] = inL[i] * (1 - mix) + this.lastL * mix;
      if (outR) {
        outR[i] = inR[i] * (1 - mix) + this.lastR * mix;
      }
    }
    return true;
  }
}

class EnvelopeFollowerProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'attack', defaultValue: 0.006, minValue: 0.001, maxValue: 0.25, automationRate: 'k-rate' },
      { name: 'release', defaultValue: 0.05, minValue: 0.005, maxValue: 0.9, automationRate: 'k-rate' },
      { name: 'gate', defaultValue: 0.004, minValue: 0.0, maxValue: 0.2, automationRate: 'k-rate' },
      { name: 'freeze', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' }
    ];
  }
  constructor() {
    super();
    this.env = 0;
  }
  process(inputs, outputs, parameters) {
    const input = inputs[0];
    const output = outputs[0];
    if (!output || !output[0]) return true;
    const out = output[0];
    const freeze = parameters.freeze[0] > 0.5;

    if (freeze) {
      out.fill(this.env);
      return true;
    }

    if (!input || !input[0]) {
      out.fill(0);
      return true;
    }

    const inp = input[0];
    const sr = sampleRate;
    const attCoeff = Math.exp(-1 / (Math.max(0.0008, parameters.attack[0]) * sr));
    const relCoeff = Math.exp(-1 / (Math.max(0.004, parameters.release[0]) * sr));
    const gate = parameters.gate[0];
    let env = this.env;

    for (let i = 0; i < inp.length; i++) {
      let absVal = Math.abs(inp[i]) * 2.4;
      if (absVal < gate) absVal = 0;
      if (absVal > env) {
        env = attCoeff * env + (1 - attCoeff) * absVal;
      } else {
        env = relCoeff * env + (1 - relCoeff) * absVal;
      }
      out[i] = env > 1.35 ? 1.35 : env;
    }
    this.env = env;
    return true;
  }
}

registerProcessor('pixel-crush-processor', PixelCrushProcessor);
registerProcessor('env-follower-processor', EnvelopeFollowerProcessor);
`;

// ============================================================================
// SOUS-COMPOSANTS UI PIXEL ART (POTENTIOMÈTRES, SWITCHES, TOOLTIPS)
// ============================================================================

const PixelKnob = ({
  label,
  subLabel,
  value,
  min,
  max,
  step = 0.01,
  defaultValue,
  onChange,
  unit = '',
  color = '#22c55e',
  size = 58,
  formatValue
}) => {
  const dragRef = useRef({ active: false, startY: 0, startVal: value });

  const handlePointerDown = (e) => {
    e.preventDefault();
    dragRef.current = {
      active: true,
      startY: e.clientY,
      startVal: value
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = useCallback(
    (e) => {
      if (!dragRef.current.active) return;
      const deltaY = dragRef.current.startY - e.clientY;
      const range = max - min;
      const sensitivity = e.shiftKey ? 450 : 150;
      let next = dragRef.current.startVal + (deltaY / sensitivity) * range;
      next = Math.max(min, Math.min(max, next));
      if (step) {
        next = Math.round(next / step) * step;
      }
      onChange(Number(next.toFixed(4)));
    },
    [min, max, step, onChange]
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current.active = false;
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  }, [handlePointerMove]);

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  const handleDoubleClick = () => {
    if (defaultValue !== undefined) onChange(defaultValue);
  };

  const norm = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const angleDeg = -135 + norm * 270;
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const cx = 16;
  const cy = 16;
  const px = Math.round(cx + Math.cos(rad) * 8);
  const py = Math.round(cy + Math.sin(rad) * 8);

  const displayVal = formatValue
    ? formatValue(value)
    : `${step >= 1 ? Math.round(value) : value.toFixed(2)}${unit}`;

  // 11 LEDs pixelisées autour du bouton
  const totalLeds = 11;
  const activeLeds = Math.round(norm * totalLeds);

  return (
    <div
      className="flex flex-col items-center select-none group cursor-ns-resize"
      onPointerDown={handlePointerDown}
      onDoubleClick={handleDoubleClick}
      title={`${label} : Glisser Haut/Bas (Shift = Précis, Double-clic = Reset)`}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          viewBox="0 0 32 32"
          width={size}
          height={size}
          style={{ imageRendering: 'pixelated' }}
          shapeRendering="crispEdges"
        >
          {/* Couronne de LEDs Pixel */}
          {Array.from({ length: totalLeds }).map((_, idx) => {
            const ledAngle = ((-135 + (idx / (totalLeds - 1)) * 270 - 90) * Math.PI) / 180;
            const lx = Math.round(16 + Math.cos(ledAngle) * 14) - 1;
            const ly = Math.round(16 + Math.sin(ledAngle) * 14) - 1;
            const isLit = idx < activeLeds || (idx === 0 && norm > 0);
            return (
              <rect
                key={idx}
                x={lx}
                y={ly}
                width="2"
                height="2"
                fill={isLit ? color : '#1e293b'}
              />
            );
          })}

          {/* Ombre portée Pixel */}
          <rect x="7" y="8" width="18" height="18" fill="#090d16" />
          {/* Bordure extérieure crantée du potentiomètre */}
          <rect x="8" y="6" width="16" height="20" fill="#0f172a" />
          <rect x="6" y="8" width="20" height="16" fill="#0f172a" />
          {/* Corps métallique 16-bit */}
          <rect x="9" y="7" width="14" height="18" fill="#334155" />
          <rect x="7" y="9" width="18" height="14" fill="#334155" />
          {/* Reflet supérieur pixelisé */}
          <rect x="9" y="7" width="14" height="2" fill="#64748b" />
          <rect x="8" y="9" width="2" height="4" fill="#64748b" />
          {/* Capuchon central sombre */}
          <rect x="10" y="10" width="12" height="12" fill="#1e293b" />
          <rect x="11" y="11" width="10" height="10" fill="#0f172a" />
          {/* Curseur lumineux Pixel (2x2) */}
          <rect x={px - 1} y={py - 1} width="3" height="3" fill={color} />
          <rect x="15" y="15" width="2" height="2" fill="#475569" />
        </svg>
      </div>

      <span className="text-[10px] font-bold tracking-wider uppercase text-slate-200 mt-0.5 leading-tight text-center">
        {label}
      </span>
      {subLabel && (
        <span className="text-[8px] text-slate-400 uppercase tracking-tight leading-none">
          {subLabel}
        </span>
      )}
      <span
        className="mt-0.5 px-1.5 py-0.5 text-[9px] font-mono bg-black/80 border border-slate-700"
        style={{ color }}
      >
        {displayVal}
      </span>
    </div>
  );
};

// ============================================================================
// COMPOSANT PRINCIPAL : PIXEL-VOX // PV-88
// ============================================================================

export default function App() {
  // État système Audio
  const [audioReady, setAudioReady] = useState(false);
  const [workletActive, setWorkletActive] = useState(false);
  const [pedalEngaged, setPedalEngaged] = useState(true); // Stompbox ON / BYPASS
  const [statusMsg, setStatusMsg] = useState(
    'SYSTÈME PRÊT — CLIQUEZ SUR « ACTIVER LE MOTEUR AUDIO » OU JOUEZ UNE NOTE'
  );

  // Paramètres du patch actuel (basés sur le Preset 1)
  const [params, setParams] = useState(FACTORY_PRESETS[0]);
  const [activePresetId, setActivePresetId] = useState(FACTORY_PRESETS[0].id);

  // Sources Modulateur (Voix) & Porteuse (Synthé)
  const [modSource, setModSource] = useState('SYNTH_VOICE'); // 'SYNTH_VOICE' | 'MIC' | 'SAMPLE'
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState(null);
  const [sampleName, setSampleName] = useState(null);
  const [roboSpeed, setRoboSpeed] = useState(3.8); // Vitesse syllabes robotiques Hz
  const [roboPitch, setRoboPitch] = useState(115); // Pitch glotte synthétique

  // Séquenceur Carrier & Clavier
  const [autoRiff, setAutoRiff] = useState(true);
  const [riffType, setRiffType] = useState('ROBOT_FUNK');
  const [riffBpm, setRiffBpm] = useState(114);
  const [activeNotes, setActiveNotes] = useState([48, 60, 64, 67]);
  const [midiConnected, setMidiConnected] = useState(false);
  const [rackOpen, setRackOpen] = useState(true);

  // Références Web Audio (Zéro ré-allocation pendant le rendu)
  const engineRef = useRef(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  const pedalEngagedRef = useRef(pedalEngaged);
  pedalEngagedRef.current = pedalEngaged;

  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const fileInputRef = useRef(null);
  const heldKeysRef = useRef(new Set());

  // ==========================================================================
  // INITIALISATION DU MOTEUR DSP WEB AUDIO HAUTE PERFORMANCE (32 BANDES MAX)
  // ==========================================================================
  const initAudioEngine = useCallback(async () => {
    if (engineRef.current) {
      if (engineRef.current.ctx.state === 'suspended') {
        await engineRef.current.ctx.resume();
      }
      setAudioReady(true);
      return engineRef.current;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx({ latencyHint: 'interactive' });

    let hasWorklet = false;
    try {
      if (ctx.audioWorklet) {
        const blob = new Blob([WORKLET_CODE], { type: 'application/javascript' });
        const url = URL.createObjectURL(blob);
        await ctx.audioWorklet.addModule(url);
        URL.revokeObjectURL(url);
        hasWorklet = true;
        setWorkletActive(true);
      }
    } catch (err) {
      console.warn('Fallback DSP natif activé (AudioWorklet restreint):', err);
      hasWorklet = false;
      setWorkletActive(false);
    }

    // ------------------------------------------------------------------------
    // 1. BUS MODULATEUR (VOIX : MICRO / SYNTH-VOIX FORMANT / SAMPLE AUDIO)
    // ------------------------------------------------------------------------
    const modPreGain = ctx.createGain();
    modPreGain.gain.value = paramsRef.current.modGain;

    const modCompressor = ctx.createDynamicsCompressor();
    modCompressor.threshold.value = -26;
    modCompressor.knee.value = 12;
    modCompressor.ratio.value = 8;
    modCompressor.attack.value = 0.002;
    modCompressor.release.value = 0.08;

    const modAnalyser = ctx.createAnalyser();
    modAnalyser.fftSize = 256;

    modPreGain.connect(modCompressor);
    modCompressor.connect(modAnalyser);

    // Générateur Vocal Formant intégré (pour tester immédiatement sans micro !)
    const glottalOsc = ctx.createOscillator();
    glottalOsc.type = 'sawtooth';
    glottalOsc.frequency.value = roboPitch;

    const glottalSub = ctx.createOscillator();
    glottalSub.type = 'square';
    glottalSub.frequency.value = roboPitch * 0.5;
    const glottalSubGain = ctx.createGain();
    glottalSubGain.gain.value = 0.25;

    // Bruit blanc pour consonnes / aspiration synthétique
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }
    const synthVocalNoise = ctx.createBufferSource();
    synthVocalNoise.buffer = noiseBuffer;
    synthVocalNoise.loop = true;

    const synthConsonantGain = ctx.createGain();
    synthConsonantGain.gain.value = 0.08;

    // 3 Filtres de Formants (F1, F2, F3) animés par le séquenceur de syllabes
    const f1Filter = ctx.createBiquadFilter();
    const f2Filter = ctx.createBiquadFilter();
    const f3Filter = ctx.createBiquadFilter();
    [f1Filter, f2Filter, f3Filter].forEach((f, idx) => {
      f.type = 'bandpass';
      f.Q.value = idx === 0 ? 7 : 10;
    });
    f1Filter.frequency.value = 730;
    f2Filter.frequency.value = 1090;
    f3Filter.frequency.value = 2440;

    const syllableVca = ctx.createGain();
    syllableVca.gain.value = 0.6;

    const synthVoiceGate = ctx.createGain();
    synthVoiceGate.gain.value = modSource === 'SYNTH_VOICE' ? 1.0 : 0.0;

    glottalOsc.connect(f1Filter);
    glottalOsc.connect(f2Filter);
    glottalOsc.connect(f3Filter);
    glottalSub.connect(glottalSubGain);
    glottalSubGain.connect(f1Filter);
    synthVocalNoise.connect(synthConsonantGain);
    synthConsonantGain.connect(f3Filter);
    synthConsonantGain.connect(syllableVca);

    f1Filter.connect(syllableVca);
    f2Filter.connect(syllableVca);
    f3Filter.connect(syllableVca);
    syllableVca.connect(synthVoiceGate);
    synthVoiceGate.connect(modPreGain);

    glottalOsc.start();
    glottalSub.start();
    synthVocalNoise.start();

    // ------------------------------------------------------------------------
    // 2. BUS PORTEUSE (CARRIER SYNTH POLYPHONIQUE + SUB + BRUIT + RING MOD)
    // ------------------------------------------------------------------------
    const carrierBus = ctx.createGain();
    carrierBus.gain.value = 0.9;

    // Bruit continu injecté dans le Carrier (souffle air / chœur)
    const carrierNoiseSrc = ctx.createBufferSource();
    carrierNoiseSrc.buffer = noiseBuffer;
    carrierNoiseSrc.loop = true;
    const carrierNoiseGain = ctx.createGain();
    carrierNoiseGain.gain.value = paramsRef.current.noiseMix * 0.35;
    carrierNoiseSrc.connect(carrierNoiseGain);
    carrierNoiseGain.connect(carrierBus);
    carrierNoiseSrc.start();

    // Ring Modulator sur le Carrier (effet Dalek / Robot Métallique extrême)
    const ringOsc = ctx.createOscillator();
    ringOsc.type = 'sine';
    ringOsc.frequency.value = paramsRef.current.ringFreq;
    const ringModNode = ctx.createGain();
    ringModNode.gain.value = 0;
    ringOsc.connect(ringModNode.gain);
    ringOsc.start();

    const carrierDryGain = ctx.createGain();
    carrierDryGain.gain.value = 1 - paramsRef.current.ringMod;
    const carrierRingWet = ctx.createGain();
    carrierRingWet.gain.value = paramsRef.current.ringMod;

    carrierBus.connect(carrierDryGain);
    carrierBus.connect(ringModNode);
    ringModNode.connect(carrierRingWet);

    const carrierPostRing = ctx.createGain();
    carrierDryGain.connect(carrierPostRing);
    carrierRingWet.connect(carrierPostRing);

    // ------------------------------------------------------------------------
    // 3. MATRICE VOCODER 32 BANDES (ANALYSE + ENVELOPPE + SYNTHÈSE)
    // ------------------------------------------------------------------------
    const MAX_BANDS = 32;
    const vocoderSum = ctx.createGain();
    vocoderSum.gain.value = 3.2;

    const bands = [];

    // Courbe de redressement absolu (fallback natif sans Worklet)
    const absCurve = new Float32Array(1025);
    for (let i = 0; i <= 1024; i++) {
      const x = (i * 2) / 1024 - 1;
      absCurve[i] = Math.min(1.4, Math.abs(x) * 2.4);
    }

    for (let i = 0; i < MAX_BANDS; i++) {
      // Filtre Analyse (Modulateur) - Double étage pour pente 24dB/oct ultra-précise
      const modFilter1 = ctx.createBiquadFilter();
      modFilter1.type = 'bandpass';
      const modFilter2 = ctx.createBiquadFilter();
      modFilter2.type = 'bandpass';

      // Filtre Synthèse (Porteuse) - Double étage
      const carFilter1 = ctx.createBiquadFilter();
      carFilter1.type = 'bandpass';
      const carFilter2 = ctx.createBiquadFilter();
      carFilter2.type = 'bandpass';

      // VCA de bande piloté par l'enveloppe vocale
      const bandVca = ctx.createGain();
      bandVca.gain.value = 0;

      // Gain d'activation de la bande (permet de basculer entre 8, 12, 16, 24, 32 bandes sans clic)
      const bandActiveGain = ctx.createGain();
      bandActiveGain.gain.value = 1;

      // Analyseur léger ou lecture RMS pour le CRT Visualizer 60fps
      const bandMeter = ctx.createAnalyser();
      bandMeter.fftSize = 32;

      modCompressor.connect(modFilter1);
      modFilter1.connect(modFilter2);

      let envNode = null;
      let smoothFilter = null;

      if (hasWorklet) {
        envNode = new AudioWorkletNode(ctx, 'env-follower-processor');
        modFilter2.connect(envNode);
        envNode.connect(bandVca.gain);
        envNode.connect(bandMeter);
      } else {
        // Fallback natif 100% Web Audio pur (WaveShaper Abs + Lowpass Envelope)
        const rectifier = ctx.createWaveShaper();
        rectifier.curve = absCurve;
        smoothFilter = ctx.createBiquadFilter();
        smoothFilter.type = 'lowpass';
        smoothFilter.frequency.value = 25;
        modFilter2.connect(rectifier);
        rectifier.connect(smoothFilter);
        smoothFilter.connect(bandVca.gain);
        smoothFilter.connect(bandMeter);
      }

      carrierPostRing.connect(carFilter1);
      carFilter1.connect(carFilter2);
      carFilter2.connect(bandVca);
      bandVca.connect(bandActiveGain);
      bandActiveGain.connect(vocoderSum);

      bands.push({
        modFilter1,
        modFilter2,
        carFilter1,
        carFilter2,
        bandVca,
        bandActiveGain,
        envNode,
        smoothFilter,
        bandMeter,
        meterBuf: new Float32Array(32)
      });
    }

    // ------------------------------------------------------------------------
    // 4. BYPASS HAUTE-FRÉQUENCE SIBILANCE ('S', 'T', 'CH' ULTRA INTELLIGIBLES)
    // ------------------------------------------------------------------------
    const sibilanceHp = ctx.createBiquadFilter();
    sibilanceHp.type = 'highpass';
    sibilanceHp.frequency.value = 4400;
    sibilanceHp.Q.value = 1.2;

    const sibilanceGain = ctx.createGain();
    sibilanceGain.gain.value = paramsRef.current.sibilance * 0.45;

    modCompressor.connect(sibilanceHp);
    sibilanceHp.connect(sibilanceGain);
    sibilanceGain.connect(vocoderSum);

    // ------------------------------------------------------------------------
    // 5. CHAÎNE D'EFFETS EXTRÊMES ("POUSSÉ À BLOC")
    //    Tube Overdrive -> Pixel Bitcrusher -> BBD Stereo Chorus -> Reverb -> Master
    // ------------------------------------------------------------------------
    // Tube Overdrive / Talkbox Throat Resonance
    const throatFilter = ctx.createBiquadFilter();
    throatFilter.type = 'peaking';
    throatFilter.frequency.value = 1350;
    throatFilter.Q.value = 2.2;
    throatFilter.gain.value = 0;

    const tubeShaper = ctx.createWaveShaper();
    tubeShaper.curve = createTubeDistortionCurve(paramsRef.current.drive);
    tubeShaper.oversample = '2x';

    // Bitcrusher & Sample-Rate Reducer (AudioWorklet ou WaveShaper Quantizer)
    let crusherNode = null;
    if (hasWorklet) {
      crusherNode = new AudioWorkletNode(ctx, 'pixel-crush-processor');
    } else {
      crusherNode = ctx.createGain();
    }

    // BBD Dimension Stereo Chorus (Double ligne à retard modulée en opposition de phase)
    const chorusSplit = ctx.createGain();
    const chorusDry = ctx.createGain();
    const chorusWet = ctx.createGain();
    chorusDry.gain.value = 0.8;
    chorusWet.gain.value = paramsRef.current.chorus * 0.7;

    const delayL = ctx.createDelay(0.05);
    const delayR = ctx.createDelay(0.05);
    delayL.delayTime.value = 0.014;
    delayR.delayTime.value = 0.019;

    const chorusLfo = ctx.createOscillator();
    chorusLfo.type = 'sine';
    chorusLfo.frequency.value = 0.85;
    const lfoDepthL = ctx.createGain();
    const lfoDepthR = ctx.createGain();
    lfoDepthL.gain.value = 0.0035;
    lfoDepthR.gain.value = -0.0038;

    chorusLfo.connect(lfoDepthL);
    chorusLfo.connect(lfoDepthR);
    lfoDepthL.connect(delayL.delayTime);
    lfoDepthR.connect(delayR.delayTime);
    chorusLfo.start();

    const stereoMerger = ctx.createChannelMerger(2);
    delayL.connect(stereoMerger, 0, 0);
    delayR.connect(stereoMerger, 0, 1);

    // Cyber Reverb
    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulseResponse(ctx, 1.35, 3.0);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = paramsRef.current.reverbMix * 0.65;

    // Câblage FX
    vocoderSum.connect(throatFilter);
    throatFilter.connect(tubeShaper);
    tubeShaper.connect(crusherNode);
    crusherNode.connect(chorusSplit);

    chorusSplit.connect(chorusDry);
    chorusSplit.connect(delayL);
    chorusSplit.connect(delayR);
    stereoMerger.connect(chorusWet);

    const postChorusBus = ctx.createGain();
    chorusDry.connect(postChorusBus);
    chorusWet.connect(postChorusBus);

    postChorusBus.connect(convolver);
    convolver.connect(reverbWet);

    const wetMasterGain = ctx.createGain();
    wetMasterGain.gain.value = paramsRef.current.dryWet;
    postChorusBus.connect(wetMasterGain);
    reverbWet.connect(wetMasterGain);

    // Dry / Bypass Routing (Stompbox Footswitch)
    const drySignalGain = ctx.createGain();
    drySignalGain.gain.value = 0;
    modCompressor.connect(drySignalGain);
    carrierPostRing.connect(drySignalGain);

    // Master Brickwall Limiter + Oscilloscope Analyser
    const masterLimiter = ctx.createDynamicsCompressor();
    masterLimiter.threshold.value = -2.0;
    masterLimiter.knee.value = 0.0;
    masterLimiter.ratio.value = 20.0;
    masterLimiter.attack.value = 0.001;
    masterLimiter.release.value = 0.06;

    const masterAnalyser = ctx.createAnalyser();
    masterAnalyser.fftSize = 512;

    wetMasterGain.connect(masterLimiter);
    drySignalGain.connect(masterLimiter);
    masterLimiter.connect(masterAnalyser);
    masterAnalyser.connect(ctx.destination);

    const engine = {
      ctx,
      hasWorklet,
      modPreGain,
      modCompressor,
      modAnalyser,
      glottalOsc,
      glottalSub,
      synthConsonantGain,
      f1Filter,
      f2Filter,
      f3Filter,
      syllableVca,
      synthVoiceGate,
      micStream: null,
      micSource: null,
      sampleBuffer: null,
      sampleSource: null,
      carrierBus,
      carrierNoiseGain,
      ringOsc,
      carrierDryGain,
      carrierRingWet,
      bands,
      vocoderSum,
      sibilanceGain,
      throatFilter,
      tubeShaper,
      crusherNode,
      chorusWet,
      chorusLfo,
      reverbWet,
      wetMasterGain,
      drySignalGain,
      masterAnalyser,
      voices: new Map(), // midiNote -> { oscs, gains, masterGain }
      vowelIndex: 0
    };

    engineRef.current = engine;
    applyDspParameters(engine, paramsRef.current, pedalEngagedRef.current);
    setAudioReady(true);
    setStatusMsg(
      hasWorklet
        ? 'MOTEUR DSP AUDIOWORKLET ACTIF (LATENCE ULTRA-BASSE // 60 FPS)'
        : 'MOTEUR DSP WEB AUDIO NATIF ACTIF (MODE COMPATIBILITÉ HAUTE VITESSE)'
    );
    return engine;
  }, [modSource, roboPitch]);

  // ==========================================================================
  // RECALCUL ZÉRO-ALLOCATION DE LA BANQUE DE FILTRES & PARAMÈTRES DSP
  // ==========================================================================
  const applyDspParameters = useCallback((engine, p, isEngaged) => {
    if (!engine) return;
    const { ctx, bands } = engine;
    const now = ctx.currentTime;
    const tc = 0.018; // Constante de lissage anti-zipper noise

    // 1. Calcul logarithmique des bandes de fréquences + Mode + Formant Shift
    const activeCount = Math.min(32, Math.max(8, p.bands));
    let fMin = 95;
    let fMax = 7600;
    let modeQMult = 1.0;
    let driveBoost = 0;

    if (p.mode === 'VINTAGE') {
      fMin = 120;
      fMax = 4800;
      modeQMult = 0.75;
      driveBoost = 0.15;
      engine.throatFilter.gain.setTargetAtTime(2.5, now, tc);
    } else if (p.mode === 'ADVANCED') {
      fMin = 85;
      fMax = 8800;
      modeQMult = 1.2;
      engine.throatFilter.gain.setTargetAtTime(0, now, tc);
    } else if (p.mode === 'TALKBOX') {
      fMin = 150;
      fMax = 5600;
      modeQMult = 0.9;
      driveBoost = 0.25;
      // Bosse résonante du tube laryngé Talk-Box
      engine.throatFilter.frequency.setTargetAtTime(
        1400 * Math.pow(2, p.formantShift / 24),
        now,
        tc
      );
      engine.throatFilter.gain.setTargetAtTime(9.5, now, tc);
    } else if (p.mode === 'CHOIR') {
      fMin = 100;
      fMax = 7200;
      modeQMult = 1.05;
      engine.throatFilter.gain.setTargetAtTime(3.0, now, tc);
    }

    const formantRatio = Math.pow(2, p.formantShift / 12);
    const gateLinear = Math.pow(10, p.gateThresh / 20);

    for (let i = 0; i < 32; i++) {
      const b = bands[i];
      if (i < activeCount) {
        const frac = activeCount === 1 ? 0.5 : i / (activeCount - 1);
        const modFreq = fMin * Math.pow(fMax / fMin, frac);
        const carFreq = Math.min(15500, Math.max(55, modFreq * formantRatio));
        const qVal = Math.max(2.0, p.filterQ * modeQMult);

        b.modFilter1.frequency.setTargetAtTime(modFreq, now, tc);
        b.modFilter2.frequency.setTargetAtTime(modFreq, now, tc);
        b.modFilter1.Q.setTargetAtTime(qVal * 0.85, now, tc);
        b.modFilter2.Q.setTargetAtTime(qVal * 0.85, now, tc);

        b.carFilter1.frequency.setTargetAtTime(carFreq, now, tc);
        b.carFilter2.frequency.setTargetAtTime(carFreq, now, tc);
        b.carFilter1.Q.setTargetAtTime(qVal, now, tc);
        b.carFilter2.Q.setTargetAtTime(qVal, now, tc);

        // Compensation de gain selon le nombre de bandes et le Q
        const bandGainComp = (16 / activeCount) * (1 + qVal * 0.11);
        b.bandActiveGain.gain.setTargetAtTime(bandGainComp, now, tc);

        if (b.envNode) {
          b.envNode.parameters.get('attack').setValueAtTime(p.attack, now);
          b.envNode.parameters.get('release').setValueAtTime(p.release, now);
          b.envNode.parameters.get('gate').setValueAtTime(gateLinear, now);
          b.envNode.parameters.get('freeze').setValueAtTime(p.freeze ? 1 : 0, now);
        } else if (b.smoothFilter) {
          const cutoff = Math.max(1.5, 1 / (2 * Math.PI * Math.max(0.004, p.release * 0.45)));
          b.smoothFilter.frequency.setTargetAtTime(cutoff, now, tc);
        }
      } else {
        b.bandActiveGain.gain.setTargetAtTime(0, now, tc);
      }
    }

    // 2. Niveaux Modulateur, Sibilance & Porteuse
    engine.modPreGain.gain.setTargetAtTime(p.modGain, now, tc);
    engine.sibilanceGain.gain.setTargetAtTime(p.sibilance * 0.55, now, tc);
    engine.carrierNoiseGain.gain.setTargetAtTime(p.noiseMix * 0.38, now, tc);

    // 3. Ring Modulator
    engine.ringOsc.frequency.setTargetAtTime(p.ringFreq, now, tc);
    engine.carrierDryGain.gain.setTargetAtTime(1 - p.ringMod, now, tc);
    engine.carrierRingWet.gain.setTargetAtTime(p.ringMod * 1.35, now, tc);

    // 4. Tube Drive, Bitcrusher, Chorus & Reverb
    const totalDrive = Math.min(1, p.drive + driveBoost);
    engine.tubeShaper.curve = createTubeDistortionCurve(totalDrive);

    if (engine.hasWorklet && engine.crusherNode.parameters) {
      const bitDepth = Math.max(3, 16 - p.bitcrush * 13);
      const crushActive = p.bitcrush > 0.01 || p.sampleRateRed > 1 ? 1 : 0;
      engine.crusherNode.parameters.get('bitDepth').setValueAtTime(bitDepth, now);
      engine.crusherNode.parameters.get('downsample').setValueAtTime(p.sampleRateRed, now);
      engine.crusherNode.parameters.get('mix').setValueAtTime(crushActive, now);
    }

    const choirChorusBoost = p.mode === 'CHOIR' ? 0.35 : 0;
    engine.chorusWet.gain.setTargetAtTime(
      Math.min(1.0, (p.chorus + choirChorusBoost) * 0.8),
      now,
      tc
    );
    engine.chorusLfo.frequency.setTargetAtTime(p.mode === 'CHOIR' ? 1.25 : 0.75, now, tc);
    engine.reverbWet.gain.setTargetAtTime(p.reverbMix * 0.7, now, tc);

    // 5. Stompbox Engage / Bypass & Mix Dry/Wet
    if (isEngaged) {
      engine.wetMasterGain.gain.setTargetAtTime(p.dryWet, now, tc);
      engine.drySignalGain.gain.setTargetAtTime((1 - p.dryWet) * 0.45, now, tc);
    } else {
      // Bypass matériel : laisse passer le signal direct sans vocodage
      engine.wetMasterGain.gain.setTargetAtTime(0, now, tc);
      engine.drySignalGain.gain.setTargetAtTime(0.55, now, tc);
    }
  }, []);

  // Synchronisation temps réel dès qu'un potentiomètre bouge
  useEffect(() => {
    if (engineRef.current) {
      applyDspParameters(engineRef.current, params, pedalEngaged);
    }
  }, [params, pedalEngaged, applyDspParameters]);

  // ==========================================================================
  // SYNTHÉTISEUR CARRIER POLYPHONIQUE (SUPERSAW / PULSE / FM METAL / SUB)
  // ==========================================================================
  const startCarrierNote = useCallback((engine, midiNote) => {
    if (!engine || engine.voices.has(midiNote)) return;
    const { ctx, carrierBus } = engine;
    const p = paramsRef.current;
    const now = ctx.currentTime;

    const shiftedMidi = midiNote + (p.octaveShift || 0) * 12;
    const baseFreq = midiToFreq(shiftedMidi);

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.28, now + 0.012);
    voiceGain.connect(carrierBus);

    const oscs = [];

    if (p.carrierWave === 'SUPERSAW' || p.mode === 'CHOIR') {
      // SuperSaw 5 oscillateurs désaccordés riches en harmoniques pour un vocodage massif
      const detunes = p.mode === 'CHOIR' ? [-26, -12, 0, 13, 27] : [-18, -7, 0, 8, 19];
      detunes.forEach((det) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.detune.setValueAtTime(det, now);
        const g = ctx.createGain();
        g.gain.value = 0.26;
        osc.connect(g);
        g.connect(voiceGain);
        osc.start(now);
        oscs.push(osc);
      });
    } else if (p.carrierWave === 'PULSE') {
      // Pseudo-PWM riche (deux dents de scie inversées légèrement déphasées)
      const osc1 = ctx.createOscillator();
      osc1.type = 'square';
      osc1.frequency.setValueAtTime(baseFreq, now);
      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(baseFreq, now);
      osc2.detune.setValueAtTime(6, now);
      const g = ctx.createGain();
      g.gain.value = 0.55;
      osc1.connect(g);
      osc2.connect(g);
      g.connect(voiceGain);
      osc1.start(now);
      osc2.start(now);
      oscs.push(osc1, osc2);
    } else if (p.carrierWave === 'FM_METAL') {
      // Synthèse FM 2-Opérateurs métallique ultra-riche en hautes fréquences
      const carrierOsc = ctx.createOscillator();
      carrierOsc.type = 'sawtooth';
      carrierOsc.frequency.setValueAtTime(baseFreq, now);

      const modOsc = ctx.createOscillator();
      modOsc.type = 'sine';
      modOsc.frequency.setValueAtTime(baseFreq * 2.01, now);

      const fmIndex = ctx.createGain();
      fmIndex.gain.value = baseFreq * 1.85;

      modOsc.connect(fmIndex);
      fmIndex.connect(carrierOsc.frequency);
      carrierOsc.connect(voiceGain);
      modOsc.start(now);
      carrierOsc.start(now);
      oscs.push(carrierOsc, modOsc);
    } else {
      // SAWTOOTH classique ultra-tranchante (idéale Talk-Box)
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.connect(voiceGain);
      osc.start(now);
      oscs.push(osc);
    }

    // Sub-Octave dédiée (-1 octave)
    if (p.subOctave > 0.01) {
      const subOsc = ctx.createOscillator();
      subOsc.type = 'square';
      subOsc.frequency.setValueAtTime(baseFreq * 0.5, now);
      const subGain = ctx.createGain();
      subGain.gain.value = p.subOctave * 0.65;
      subOsc.connect(subGain);
      subGain.connect(voiceGain);
      subOsc.start(now);
      oscs.push(subOsc);
    }

    engine.voices.set(midiNote, { oscs, voiceGain });
  }, []);

  const stopCarrierNote = useCallback((engine, midiNote) => {
    if (!engine) return;
    const voice = engine.voices.get(midiNote);
    if (!voice) return;
    const { ctx } = engine;
    const now = ctx.currentTime;

    voice.voiceGain.gain.cancelScheduledValues(now);
    voice.voiceGain.gain.setTargetAtTime(0.0001, now, 0.02);
    voice.oscs.forEach((osc) => {
      try {
        osc.stop(now + 0.09);
      } catch (_) {}
    });
    engine.voices.delete(midiNote);
  }, []);

  // Synchroniser les notes actives vers le moteur Carrier
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    // Couper les voix qui ne sont plus dans activeNotes
    Array.from(engine.voices.keys()).forEach((midi) => {
      if (!activeNotes.includes(midi)) {
        stopCarrierNote(engine, midi);
      }
    });
    // Démarrer les nouvelles notes
    activeNotes.forEach((midi) => {
      if (!engine.voices.has(midi)) {
        startCarrierNote(engine, midi);
      }
    });
  }, [activeNotes, startCarrierNote, stopCarrierNote]);

  // Relancer les voix actives si l'onde porteuse ou l'octave change
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    Array.from(engine.voices.keys()).forEach((midi) => stopCarrierNote(engine, midi));
    activeNotes.forEach((midi) => startCarrierNote(engine, midi));
  }, [
    params.carrierWave,
    params.octaveShift,
    params.subOctave,
    params.mode,
    startCarrierNote,
    stopCarrierNote
  ]);

  // ==========================================================================
  // SÉQUENCEUR DE PHRASES FORMANTS SYNTHÉTIQUES (TEST SANS MICRO)
  // ==========================================================================
  useEffect(() => {
    if (!audioReady || modSource !== 'SYNTH_VOICE') return;
    const intervalMs = Math.max(95, Math.round(1000 / roboSpeed));

    const timer = setInterval(() => {
      const engine = engineRef.current;
      if (!engine) return;
      const { ctx } = engine;
      const now = ctx.currentTime;

      engine.vowelIndex = (engine.vowelIndex + 1) % VOWEL_FORMANTS.length;
      const v = VOWEL_FORMANTS[engine.vowelIndex];

      // Transitions de formants réalistes ("WE ARE PIXEL ROBOTS")
      engine.f1Filter.frequency.setTargetAtTime(v.f1, now, 0.022);
      engine.f2Filter.frequency.setTargetAtTime(v.f2, now, 0.022);
      engine.f3Filter.frequency.setTargetAtTime(v.f3, now, 0.022);
      engine.synthConsonantGain.gain.setTargetAtTime(v.sibilant * 0.45, now, 0.015);

      // Enveloppe syllabique rythmée pour bien faire ressortir l'Attack/Release du Vocoder
      engine.syllableVca.gain.cancelScheduledValues(now);
      engine.syllableVca.gain.setValueAtTime(0.08, now);
      engine.syllableVca.gain.linearRampToValueAtTime(0.95, now + 0.025);
      engine.syllableVca.gain.exponentialRampToValueAtTime(0.14, now + (intervalMs / 1000) * 0.85);

      // Légère inflexion prosodique de la voix source
      const pitchInflect = roboPitch * (1 + Math.sin(engine.vowelIndex * 1.4) * 0.08);
      engine.glottalOsc.frequency.setTargetAtTime(pitchInflect, now, 0.03);
      engine.glottalSub.frequency.setTargetAtTime(pitchInflect * 0.5, now, 0.03);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [audioReady, modSource, roboSpeed, roboPitch]);

  // ==========================================================================
  // SÉQUENCEUR DE RIFFS CARRIER AUTOMATIQUE (ACCORDS SYNTH / GUITARE)
  // ==========================================================================
  useEffect(() => {
    if (!autoRiff) return;
    const pattern = RIFF_PATTERNS[riffType] || RIFF_PATTERNS.ROBOT_FUNK;
    let step = 0;
    const stepMs = (60 / riffBpm / 2) * 1000; // Croches

    const timer = setInterval(() => {
      if (heldKeysRef.current.size === 0) {
        const chord = pattern[step % pattern.length];
        setActiveNotes(chord);
        step++;
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [autoRiff, riffType, riffBpm]);

  // ==========================================================================
  // GESTION DES SOURCES MODULATEUR : MICROPHONE LIVE & UPLOAD AUDIO SAMPLE
  // ==========================================================================
  const switchModulatorSource = async (targetSource) => {
    const engine = await initAudioEngine();
    const { ctx } = engine;
    const now = ctx.currentTime;
    setMicError(null);

    // Couper le générateur synthétique par défaut si une autre source est choisie
    if (targetSource === 'SYNTH_VOICE') {
      if (engine.sampleSource) {
        try {
          engine.sampleSource.stop();
        } catch (_) {}
        engine.sampleSource = null;
      }
      engine.synthVoiceGate.gain.setTargetAtTime(1.0, now, 0.02);
      setModSource('SYNTH_VOICE');
      setMicActive(false);
      setStatusMsg('MODULATEUR : VOIX SYNTHÉTIQUE FORMANT INTÉGRÉE ACTIVE');
      return;
    }

    if (targetSource === 'MIC') {
      try {
        engine.synthVoiceGate.gain.setTargetAtTime(0.0, now, 0.02);
        if (engine.sampleSource) {
          try {
            engine.sampleSource.stop();
          } catch (_) {}
          engine.sampleSource = null;
        }
        if (!engine.micStream) {
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: false,
              noiseSuppression: false,
              autoGainControl: false,
              latency: 0
            }
          });
          engine.micStream = stream;
          engine.micSource = ctx.createMediaStreamSource(stream);
          engine.micSource.connect(engine.modPreGain);
        }
        setMicActive(true);
        setModSource('MIC');
        setStatusMsg('MICROPHONE LIVE ACTIF — PARLEZ OU CHANTEZ (CASQUE RECOMMANDÉ !)');
      } catch (err) {
        setMicError('Accès micro refusé ou indisponible. Retour à la voix synthétique.');
        engine.synthVoiceGate.gain.setTargetAtTime(1.0, now, 0.02);
        setModSource('SYNTH_VOICE');
        setMicActive(false);
      }
      return;
    }

    if (targetSource === 'SAMPLE') {
      if (!engine.sampleBuffer) {
        fileInputRef.current?.click();
        return;
      }
      engine.synthVoiceGate.gain.setTargetAtTime(0.0, now, 0.02);
      if (engine.sampleSource) {
        try {
          engine.sampleSource.stop();
        } catch (_) {}
      }
      const src = ctx.createBufferSource();
      src.buffer = engine.sampleBuffer;
      src.loop = true;
      src.connect(engine.modPreGain);
      src.start();
      engine.sampleSource = src;
      setMicActive(false);
      setModSource('SAMPLE');
      setStatusMsg(`LECTURE EN BOUCLE DU SAMPLE : ${sampleName || 'AUDIO'}`);
    }
  };

  const handleSampleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const engine = await initAudioEngine();
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await engine.ctx.decodeAudioData(arrayBuf);
      engine.sampleBuffer = decoded;
      setSampleName(file.name.slice(0, 18));

      engine.synthVoiceGate.gain.setTargetAtTime(0.0, engine.ctx.currentTime, 0.02);
      if (engine.sampleSource) {
        try {
          engine.sampleSource.stop();
        } catch (_) {}
      }
      const src = engine.ctx.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      src.connect(engine.modPreGain);
      src.start();
      engine.sampleSource = src;
      setMicActive(false);
      setModSource('SAMPLE');
      setStatusMsg(`SAMPLE VOCAL CHARGÉ : ${file.name}`);
    } catch (err) {
      setStatusMsg('ERREUR DE DÉCODAGE DU FICHIER AUDIO');
    }
  };

  // ==========================================================================
  // CLAVIER D'ORDINATEUR (AZERTY/QWERTY) & WEB MIDI API
  // ==========================================================================
  useEffect(() => {
    const onKeyDown = async (e) => {
      if (e.repeat || e.target.tagName === 'INPUT') return;
      const midi = CODE_TO_MIDI[e.code];
      if (midi !== undefined) {
        if (!engineRef.current) await initAudioEngine();
        heldKeysRef.current.add(midi);
        setAutoRiff(false);
        setActiveNotes(Array.from(heldKeysRef.current));
      }
    };

    const onKeyUp = (e) => {
      const midi = CODE_TO_MIDI[e.code];
      if (midi !== undefined) {
        heldKeysRef.current.delete(midi);
        setActiveNotes(Array.from(heldKeysRef.current));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [initAudioEngine]);

  // Web MIDI API (si un clavier maître MIDI USB est branché)
  useEffect(() => {
    if (!navigator.requestMIDIAccess) return;
    let midiAccessRef = null;

    navigator
      .requestMIDIAccess()
      .then((midiAccess) => {
        midiAccessRef = midiAccess;
        const attachInputs = () => {
          let count = 0;
          midiAccess.inputs.forEach((input) => {
            count++;
            input.onmidimessage = async (msg) => {
              const [status, note, velocity] = msg.data;
              const cmd = status & 0xf0;
              if (cmd === 0x90 && velocity > 0) {
                if (!engineRef.current) await initAudioEngine();
                heldKeysRef.current.add(note);
                setAutoRiff(false);
                setActiveNotes(Array.from(heldKeysRef.current));
              } else if (cmd === 0x80 || (cmd === 0x90 && velocity === 0)) {
                heldKeysRef.current.delete(note);
                setActiveNotes(Array.from(heldKeysRef.current));
              }
            };
          });
          setMidiConnected(count > 0);
        };
        attachInputs();
        midiAccess.onstatechange = attachInputs;
      })
      .catch(() => {});

    return () => {
      if (midiAccessRef) {
        midiAccessRef.inputs.forEach((inp) => {
          inp.onmidimessage = null;
        });
      }
    };
  }, [initAudioEngine]);

  // ==========================================================================
  // VISUALISEUR CRT PIXEL-ART 60 FPS (ANALYSEUR DE BANDES + OSCILLOSCOPE)
  // ==========================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    const waveData = new Uint8Array(256);

    // Résolution interne volontairement basse (192x72) étirée en CSS pixelated !
    const W = 192;
    const H = 72;
    canvas.width = W;
    canvas.height = H;

    const render = () => {
      // Fond d'écran CRT Phosphore Sombre
      ctx2d.fillStyle = '#050a0e';
      ctx2d.fillRect(0, 0, W, H);

      // Grille Pixel discrète
      ctx2d.fillStyle = '#0d1b24';
      for (let x = 0; x < W; x += 12) {
        ctx2d.fillRect(x, 0, 1, H);
      }
      for (let y = 0; y < H; y += 12) {
        ctx2d.fillRect(0, y, W, 1);
      }

      const engine = engineRef.current;
      const p = paramsRef.current;
      const bandCount = p.bands;

      // Couleur phosphore selon le Mode actif
      let barLow = '#10b981';
      let barMid = '#34d399';
      let barPeak = '#fef08a';
      if (p.mode === 'VINTAGE') {
        barLow = '#ea580c';
        barMid = '#fb923c';
        barPeak = '#fef08a';
      } else if (p.mode === 'TALKBOX') {
        barLow = '#eab308';
        barMid = '#facc15';
        barPeak = '#ffffff';
      } else if (p.mode === 'CHOIR') {
        barLow = '#06b6d4';
        barMid = '#a855f7';
        barPeak = '#f0abfc';
      }

      if (!pedalEngagedRef.current) {
        barLow = '#475569';
        barMid = '#64748b';
      }

      const marginX = 6;
      const availW = W - marginX * 2;
      const slotW = Math.floor(availW / bandCount);
      const barW = Math.max(2, slotW - 1);

      for (let i = 0; i < bandCount; i++) {
        let level = 0.06;
        if (engine && engine.bands[i]) {
          const b = engine.bands[i];
          b.bandMeter.getFloatTimeDomainData(b.meterBuf);
          let sum = 0;
          for (let k = 0; k < b.meterBuf.length; k++) {
            sum += Math.abs(b.meterBuf[k]);
          }
          level = Math.min(1.0, (sum / b.meterBuf.length) * 2.2);
        } else {
          // Animation de veille en pixel art avant activation
          level = 0.12 + 0.08 * Math.sin(Date.now() * 0.004 + i * 0.45);
        }

        const totalBlocks = 13;
        const litBlocks = Math.max(1, Math.round(level * totalBlocks));
        const bx = marginX + i * slotW;

        for (let blk = 0; blk < litBlocks; blk++) {
          const by = H - 6 - blk * 4;
          if (blk >= 10) ctx2d.fillStyle = barPeak;
          else if (blk >= 6) ctx2d.fillStyle = barMid;
          else ctx2d.fillStyle = barLow;

          ctx2d.fillRect(bx, by, barW, 3);
        }
      }

      // Oscilloscope Waveform en surimpression supérieure
      if (engine) {
        engine.masterAnalyser.getByteTimeDomainData(waveData);
        ctx2d.fillStyle = pedalEngagedRef.current ? '#38bdf8' : '#94a3b8';
        for (let x = 0; x < W; x++) {
          const idx = Math.floor((x / W) * waveData.length);
          const v = (waveData[idx] - 128) / 128;
          const y = Math.round(15 + v * 12);
          ctx2d.fillRect(x, Math.max(1, Math.min(H - 2, y)), 1, 1);
        }
      }

      // Effet Scanlines CRT
      ctx2d.fillStyle = 'rgba(0, 0, 0, 0.22)';
      for (let y = 0; y < H; y += 2) {
        ctx2d.fillRect(0, y, W, 1);
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Nettoyage complet du cycle de vie Audio à la fermeture du composant
  useEffect(() => {
    return () => {
      if (engineRef.current) {
        if (engineRef.current.micStream) {
          engineRef.current.micStream.getTracks().forEach((t) => t.stop());
        }
        engineRef.current.ctx.close().catch(() => {});
        engineRef.current = null;
      }
    };
  }, []);

  // ==========================================================================
  // HELPERS DE PRESETS, RANDOMISATION "CHAOS" & IMPORT/EXPORT JSON
  // ==========================================================================
  const updateParam = useCallback((key, val) => {
    setParams((prev) => ({ ...prev, [key]: val }));
  }, []);

  const loadPreset = async (preset) => {
    setParams({ ...preset });
    setActivePresetId(preset.id);
    setStatusMsg(`PRESET CHARGÉ : ${preset.name} [${preset.mode} // ${preset.bands} BANDES]`);
    if (!engineRef.current) await initAudioEngine();
  };

  const randomizeChaosPatch = async () => {
    if (!engineRef.current) await initAudioEngine();
    const modes = ['VINTAGE', 'ADVANCED', 'TALKBOX', 'CHOIR'];
    const bandChoices = [8, 12, 16, 24, 32];
    const waves = ['SUPERSAW', 'SAWTOOTH', 'PULSE', 'FM_METAL'];

    const chaos = {
      ...params,
      id: 'chaos-patch',
      name: 'CHAOS PATCH',
      mode: modes[Math.floor(Math.random() * modes.length)],
      bands: bandChoices[Math.floor(Math.random() * bandChoices.length)],
      formantShift: Number((Math.random() * 18 - 9).toFixed(1)),
      filterQ: Number((5 + Math.random() * 19).toFixed(1)),
      attack: Number((0.002 + Math.random() * 0.04).toFixed(3)),
      release: Number((0.02 + Math.random() * 0.18).toFixed(3)),
      sibilance: Number(Math.random().toFixed(2)),
      carrierWave: waves[Math.floor(Math.random() * waves.length)],
      subOctave: Number(Math.random().toFixed(2)),
      noiseMix: Number((Math.random() * 0.3).toFixed(2)),
      drive: Number((Math.random() * 0.85).toFixed(2)),
      bitcrush: Math.random() > 0.45 ? Number((Math.random() * 0.75).toFixed(2)) : 0,
      sampleRateRed: Math.random() > 0.5 ? Math.floor(1 + Math.random() * 10) : 1,
      ringMod: Math.random() > 0.55 ? Number((Math.random() * 0.55).toFixed(2)) : 0,
      ringFreq: Math.floor(70 + Math.random() * 380),
      chorus: Number(Math.random().toFixed(2)),
      reverbMix: Number((Math.random() * 0.55).toFixed(2)),
      dryWet: 1.0,
      freeze: false
    };
    setParams(chaos);
    setActivePresetId('chaos');
    setStatusMsg('PATCH ALÉATOIRE « CHAOS » GÉNÉRÉ — EXPLORATION EXTRÊME !');
  };

  const exportPresetJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(params, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `pixel-vox-${params.mode.toLowerCase()}-patch.json`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatusMsg('PATCH EXPORTÉ EN JSON AVEC SUCCÈS');
  };

  const importPresetJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.mode && parsed.bands) {
          setParams((prev) => ({ ...prev, ...parsed }));
          setActivePresetId('custom');
          setStatusMsg(`PATCH JSON IMPORTÉ : ${parsed.name || 'CUSTOM'}`);
        }
      } catch (_) {
        setStatusMsg('FICHIER JSON INVALIDE');
      }
    };
    reader.readAsText(file);
  };

  // Couleur thématique dynamique du mode
  const modeTheme = {
    VINTAGE: { accent: '#f97316', label: 'ANALOG 12-CH GRIT' },
    ADVANCED: { accent: '#10b981', label: 'ULTRA-HD 32-CH MATRIX' },
    TALKBOX: { accent: '#eab308', label: 'TUBE THROAT RESONATOR' },
    CHOIR: { accent: '#c084fc', label: 'POLY ENSEMBLE FORMANT' }
  }[params.mode] || { accent: '#10b981', label: 'DIGITAL VOCODER' };

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100 font-mono selection:bg-emerald-500 selection:text-black pb-12">
      {/* Styles CSS Pixel-Art 16-bit : Bordures en escalier, Dithering & Ombres franches */}
      <style>{`
        .pixel-box {
          box-shadow:
            0 -3px 0 0 #334155,
            0 3px 0 0 #020617,
            -3px 0 0 0 #1e293b,
            3px 0 0 0 #020617,
            0 0 0 3px #0f172a;
        }
        .pixel-pedal-chassis {
          background-color: #7f1d1d;
          background-image:
            radial-gradient(#991b1b 1px, transparent 1px),
            radial-gradient(#450a0a 1px, #7f1d1d 1px);
          background-size: 4px 4px;
          background-position: 0 0, 2px 2px;
          box-shadow:
            inset 0 4px 0 #ef4444,
            inset 0 -6px 0 #450a0a,
            inset 4px 0 0 #b91c1c,
            inset -4px 0 0 #450a0a,
            0 10px 0 #020617,
            0 14px 28px rgba(0,0,0,0.85);
        }
        .pixel-rack-chassis {
          background-color: #111827;
          background-image:
            linear-gradient(90deg, rgba(255,255,255,0.02) 50%, transparent 50%),
            linear-gradient(rgba(255,255,255,0.02) 50%, transparent 50%);
          background-size: 4px 4px;
          box-shadow:
            inset 0 3px 0 #374151,
            inset 0 -4px 0 #030712,
            0 8px 0 #020617;
        }
        .pixel-btn {
          box-shadow:
            inset 0 2px 0 rgba(255,255,255,0.25),
            inset 0 -2px 0 rgba(0,0,0,0.5),
            0 3px 0 #020617;
          transition: transform 0.05s steps(2);
        }
        .pixel-btn:active {
          transform: translateY(2px);
          box-shadow:
            inset 0 2px 0 rgba(0,0,0,0.4),
            0 1px 0 #020617;
        }
        .crt-screen {
          image-rendering: pixelated;
          box-shadow:
            inset 0 0 18px rgba(16, 185, 129, 0.22),
            inset 0 3px 0 #000000,
            0 2px 0 #475569;
        }
      `}</style>

      {/* ====================================================================
          BARRE SUPÉRIEURE : BRANDING ORIGINAL + ACTIVATION MOTEUR + PRESETS
      ==================================================================== */}
      <header className="border-b-4 border-slate-800 bg-[#0b101b] px-3 py-3 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Logo 16-bit Original */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-700 border-2 border-red-400 flex items-center justify-center shadow-[3px_3px_0_#000]">
              <Cpu className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-widest text-white">
                  PIXEL-VOX <span className="text-amber-400">//</span> PV-88
                </h1>
                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-600">
                  16-BIT DSP
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wide">
                SYNTHÉTISEUR VOCAL &amp; PÉDALE VOCODER 32 BANDES HAUTE PERFORMANCE
              </p>
            </div>
          </div>

          {/* Bouton de démarrage rapide AudioContext (Autoplay Browser Unlock) */}
          <div className="flex flex-wrap items-center gap-2">
            {!audioReady ? (
              <button
                onClick={initAudioEngine}
                className="pixel-btn px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs tracking-wider uppercase flex items-center gap-2 animate-pulse border-2 border-emerald-200"
              >
                <Power className="w-4 h-4" />
                ACTIVER LE MOTEUR AUDIO
              </button>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border-2 border-emerald-600 text-[10px]">
                <span className="w-2.5 h-2.5 bg-emerald-400 inline-block shadow-[0_0_8px_#34d399]" />
                <span className="text-emerald-300 font-bold">
                  {workletActive ? 'WORKLET DSP: ON' : 'NATIVE DSP: ON'}
                </span>
                {midiConnected && (
                  <span className="ml-1 px-1.5 bg-cyan-900 text-cyan-200 border border-cyan-500">
                    MIDI USB
                  </span>
                )}
              </div>
            )}

            {/* Bouton CHAOS Randomizer */}
            <button
              onClick={randomizeChaosPatch}
              className="pixel-btn px-3 py-2 bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs uppercase flex items-center gap-1.5 border-2 border-purple-400"
              title="Générer un patch extrême aléatoire"
            >
              <Shuffle className="w-3.5 h-3.5" />
              CHAOS
            </button>

            {/* Export / Import JSON */}
            <button
              onClick={exportPresetJson}
              className="pixel-btn p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border-2 border-slate-600"
              title="Exporter le preset en JSON"
            >
              <Download className="w-4 h-4" />
            </button>
            <label
              className="pixel-btn p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border-2 border-slate-600 cursor-pointer"
              title="Importer un preset JSON"
            >
              <Upload className="w-4 h-4" />
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={importPresetJson}
              />
            </label>
          </div>
        </div>

        {/* Barre de Presets d'Usine */}
        <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-800/90 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] text-slate-400 uppercase mr-1 font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" /> PRESETS :
          </span>
          {FACTORY_PRESETS.map((pr) => {
            const active = activePresetId === pr.id;
            return (
              <button
                key={pr.id}
                onClick={() => loadPreset(pr)}
                className={`pixel-btn px-2.5 py-1 text-[10px] font-bold uppercase border ${
                  active
                    ? 'bg-amber-400 text-black border-white'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {pr.name}
              </button>
            );
          })}
        </div>
      </header>

      {/* Bandeau de Statut & Alerte Micro */}
      <div className="max-w-7xl mx-auto px-3 mt-3">
        <div className="bg-black border-2 border-slate-800 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="text-amber-400 font-bold">&gt;_</span>
            <span>{statusMsg}</span>
          </div>
          {micError && (
            <div className="flex items-center gap-1.5 text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{micError}</span>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          ZONE PRINCIPALE : PÉDALE STOMPBOX PIXEL ART (GAUCHE) + RACK DSP (DROITE)
      ==================================================================== */}
      <main className="max-w-7xl mx-auto px-3 mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ==================================================================
            COLONNE GAUCHE (5 cols) : LA PÉDALE STOMPBOX PIXEL-VOX PV-88
        ================================================================== */}
        <section className="lg:col-span-5 flex flex-col items-center">
          {/* Jacks Latéraux Simulés + Châssis Métal Rouge Dithered */}
          <div className="relative w-full max-w-md">
            {/* Connecteurs Jack 6.35mm / XLR Pixelisés sur les flancs */}
            <div
              className="hidden sm:block absolute -right-3 top-16 w-3 h-10 bg-slate-400 border-2 border-slate-900"
              title="ENTRÉE MIC / SYNTH IN"
            />
            <div
              className="hidden sm:block absolute -right-3 top-32 w-3 h-10 bg-slate-500 border-2 border-slate-900"
              title="ENTRÉE CARRIER / GUITAR IN"
            />
            <div
              className="hidden sm:block absolute -left-3 top-24 w-3 h-12 bg-amber-400 border-2 border-slate-900"
              title="SORTIE STÉRÉO MASTER OUT"
            />

            <div className="pixel-pedal-chassis p-4 sm:p-5 border-4 border-black">
              {/* Vis d'angle Pixel */}
              <div className="flex justify-between items-center mb-2">
                <div className="w-3 h-3 bg-slate-400 border border-black" />
                <div className="flex items-center gap-2 bg-black/80 px-3 py-0.5 border border-red-950">
                  <span
                    className={`w-3 h-3 inline-block border border-black ${
                      pedalEngaged
                        ? 'bg-red-500 shadow-[0_0_10px_#ef4444]'
                        : 'bg-red-950'
                    }`}
                  />
                  <span className="text-[10px] font-black tracking-widest text-slate-200">
                    {pedalEngaged ? 'CHECK // ENGAGED' : 'BYPASS'}
                  </span>
                </div>
                <div className="w-3 h-3 bg-slate-400 border border-black" />
              </div>

              {/* ÉCRAN CRT PIXEL-ART 60 FPS */}
              <div className="bg-[#05080c] p-2 border-4 border-slate-900 mb-4">
                <div className="flex justify-between items-center text-[9px] text-emerald-400 mb-1 px-1">
                  <span className="font-bold" style={{ color: modeTheme.accent }}>
                    MODE: {params.mode} ({params.bands}B)
                  </span>
                  <span>
                    SHIFT: {params.formantShift > 0 ? '+' : ''}
                    {params.formantShift} ST
                  </span>
                </div>
                <canvas
                  ref={canvasRef}
                  className="w-full h-28 crt-screen block bg-black"
                />
                <div className="flex justify-between items-center text-[8px] text-slate-400 mt-1 px-1">
                  <span>95Hz ──────── SPECTRE FORMANT ──────── 8.8kHz</span>
                  <span className={params.freeze ? 'text-cyan-300 font-bold animate-pulse' : ''}>
                    {params.freeze ? '[FREEZE ON]' : 'LIVE'}
                  </span>
                </div>
              </div>

              {/* SÉLECTEUR DES 4 MODES VOCODER ICONIQUES */}
              <div className="bg-black/65 p-2.5 border-2 border-red-950 mb-4">
                <div className="text-[9px] text-amber-300 font-bold uppercase tracking-wider mb-1.5 flex justify-between">
                  <span>SÉLECTEUR DE MODE VOCODER</span>
                  <span className="text-slate-400">{modeTheme.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'VINTAGE', label: 'VINTAGE', desc: 'Analog 8-12B' },
                    { id: 'ADVANCED', label: 'ADVANCED', desc: ' Précis 32B' },
                    { id: 'TALKBOX', label: 'TALK-BOX', desc: 'Tube Funk' },
                    { id: 'CHOIR', label: 'CHOIR', desc: 'Ensemble' }
                  ].map((m) => {
                    const isSel = params.mode === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={async () => {
                          if (!engineRef.current) await initAudioEngine();
                          updateParam('mode', m.id);
                        }}
                        className={`pixel-btn py-2 px-1 text-center border-2 ${
                          isSel
                            ? 'bg-amber-400 text-black border-white font-black'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        <div className="text-[10px] leading-tight">{m.label}</div>
                        <div
                          className={`text-[8px] ${
                            isSel ? 'text-slate-900' : 'text-slate-500'
                          }`}
                        >
                          {m.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* LES 4 POTENTIOMÈTRES PRINCIPAUX DE LA PÉDALE (COLOR/TONE/BLEND/LEVEL) */}
              <div className="bg-[#131722] p-3 border-2 border-black mb-4">
                <div className="grid grid-cols-4 gap-2">
                  <PixelKnob
                    label="FORMANT"
                    subLabel="COLOR"
                    value={params.formantShift}
                    min={-12}
                    max={12}
                    step={0.5}
                    defaultValue={0}
                    unit="st"
                    color={modeTheme.accent}
                    onChange={(v) => updateParam('formantShift', v)}
                  />
                  <PixelKnob
                    label="SHARPNESS"
                    subLabel="TONE / Q"
                    value={params.filterQ}
                    min={3}
                    max={26}
                    step={0.5}
                    defaultValue={14}
                    color="#38bdf8"
                    onChange={(v) => updateParam('filterQ', v)}
                  />
                  <PixelKnob
                    label="SIBILANCE"
                    subLabel="CONSONNES"
                    value={params.sibilance}
                    min={0}
                    max={1}
                    step={0.01}
                    defaultValue={0.5}
                    color="#facc15"
                    formatValue={(v) => `${Math.round(v * 100)}%`}
                    onChange={(v) => updateParam('sibilance', v)}
                  />
                  <PixelKnob
                    label="BLEND"
                    subLabel="DRY / WET"
                    value={params.dryWet}
                    min={0}
                    max={1}
                    step={0.01}
                    defaultValue={1}
                    color="#4ade80"
                    formatValue={(v) => `${Math.round(v * 100)}%`}
                    onChange={(v) => updateParam('dryWet', v)}
                  />
                </div>
              </div>

              {/* FOOTSWITCH STOMPBOX MASSIF (ENGAGE / BYPASS + FREEZE VOCAL) */}
              <div className="bg-[#0b0e14] p-4 border-4 border-black flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-3">
                  <span className="text-xs font-black tracking-widest text-slate-300">
                    PIXEL-VOX // PV-88
                  </span>
                  <button
                    onClick={async () => {
                      if (!engineRef.current) await initAudioEngine();
                      updateParam('freeze', !params.freeze);
                    }}
                    className={`pixel-btn px-2.5 py-1 text-[10px] font-black border-2 ${
                      params.freeze
                        ? 'bg-cyan-400 text-black border-white'
                        : 'bg-slate-800 text-cyan-300 border-slate-600'
                    }`}
                    title="Geler les formants vocaux actuels en nappe infinie"
                  >
                    {params.freeze ? '❄ FREEZE ACTIF' : '❄ VOCAL FREEZE'}
                  </button>
                </div>

                {/* Pédale Caoutchouc Stomp */}
                <button
                  onClick={async () => {
                    if (!engineRef.current) await initAudioEngine();
                    setPedalEngaged((prev) => !prev);
                  }}
                  className="w-full py-5 bg-slate-900 hover:bg-slate-800 active:translate-y-1 border-4 border-slate-700 flex flex-col items-center justify-center gap-1.5 shadow-[inset_0_-6px_0_#020617]"
                >
                  {/* Écrou métallique 3D Pixel du switch */}
                  <div className="w-12 h-12 bg-slate-400 border-4 border-slate-950 flex items-center justify-center shadow-[0_4px_0_#000]">
                    <div className="w-6 h-6 bg-slate-200 border-2 border-slate-600" />
                  </div>
                  <span className="text-[10px] font-black tracking-[0.25em] text-slate-400 mt-1">
                    {pedalEngaged ? 'APPUYER POUR BYPASS' : 'APPUYER POUR ACTIVER'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            COLONNE DROITE (7 cols) : CYBER-RACK "POUSSÉ À BLOC" & CLAVIER
        ================================================================== */}
        <section className="lg:col-span-7 flex flex-col gap-5">
          {/* ----------------------------------------------------------------
              MODULE 1 : ROUTAGE DOUBLE ENTRÉE (MODULATEUR VOIX + PORTEUSE SYNTH)
          ---------------------------------------------------------------- */}
          <div className="pixel-rack-chassis p-4 border-4 border-black">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-slate-800">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-amber-400" />
                <h2 className="text-xs sm:text-sm font-black tracking-wider uppercase text-amber-300">
                  1. ENTRÉE MODULATEUR (SOURCE VOCALE)
                </h2>
              </div>
              <span className="text-[10px] text-slate-400">
                TEST IMMÉDIAT SANS MICRO OU MICRO LIVE BASSE LATENCE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Sélecteur des 3 sources Modulateur */}
              <div className="md:col-span-7 flex flex-col gap-2">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => switchModulatorSource('SYNTH_VOICE')}
                    className={`pixel-btn p-2.5 border-2 text-left flex flex-col gap-1 ${
                      modSource === 'SYNTH_VOICE'
                        ? 'bg-emerald-500 text-black border-white font-black'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    <Radio className="w-4 h-4" />
                    <span className="text-[10px] leading-tight">ROBO-VOIX</span>
                    <span className="text-[8px] opacity-80">Formants Auto</span>
                  </button>

                  <button
                    onClick={() => switchModulatorSource('MIC')}
                    className={`pixel-btn p-2.5 border-2 text-left flex flex-col gap-1 ${
                      modSource === 'MIC'
                        ? 'bg-red-500 text-white border-white font-black'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    <span className="text-[10px] leading-tight">MICRO LIVE</span>
                    <span className="text-[8px] opacity-80">Voix Réelle</span>
                  </button>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`pixel-btn p-2.5 border-2 text-left flex flex-col gap-1 ${
                      modSource === 'SAMPLE'
                        ? 'bg-amber-400 text-black border-white font-black'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    <Upload className="w-4 h-4" />
                    <span className="text-[10px] leading-tight">SAMPLE WAV</span>
                    <span className="text-[8px] opacity-80 truncate">
                      {sampleName || 'Charger Audio'}
                    </span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={handleSampleUpload}
                  />
                </div>

                {/* Réglages dédiés à la Robo-Voix quand elle est sélectionnée */}
                {modSource === 'SYNTH_VOICE' && (
                  <div className="bg-black/60 border border-slate-800 p-2 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <span className="text-emerald-400 font-bold">CADENCE SYLLABES :</span>
                    <input
                      type="range"
                      min="1.2"
                      max="9"
                      step="0.2"
                      value={roboSpeed}
                      onChange={(e) => setRoboSpeed( parseFloat(e.target.value) )}
                      className="w-24 accent-emerald-400"
                    />
                    <span className="text-slate-300">{roboSpeed.toFixed(1)} Hz</span>

                    <span className="text-emerald-400 font-bold ml-1">TIMBRE :</span>
                    <input
                      type="range"
                      min="75"
                      max="220"
                      step="1"
                      value={roboPitch}
                      onChange={(e) => setRoboPitch(parseInt(e.target.value, 10))}
                      className="w-20 accent-emerald-400"
                    />
                  </div>
                )}
              </div>

              {/* Contrôles Gain Micro, Gate & Enveloppes Attack/Release */}
              <div className="md:col-span-5 grid grid-cols-4 gap-1.5 bg-black/50 p-2.5 border border-slate-800">
                <PixelKnob
                  label="MIC GAIN"
                  value={params.modGain}
                  min={0.4}
                  max={3.5}
                  step={0.05}
                  defaultValue={1.6}
                  size={48}
                  color="#f43f5e"
                  formatValue={(v) => `x${v.toFixed(1)}`}
                  onChange={(v) => updateParam('modGain', v)}
                />
                <PixelKnob
                  label="GATE"
                  value={params.gateThresh}
                  min={-65}
                  max={-18}
                  step={1}
                  defaultValue={-48}
                  size={48}
                  unit="dB"
                  color="#fb923c"
                  onChange={(v) => updateParam('gateThresh', v)}
                />
                <PixelKnob
                  label="ATTACK"
                  value={params.attack}
                  min={0.001}
                  max={0.12}
                  step={0.001}
                  defaultValue={0.006}
                  size={48}
                  color="#38bdf8"
                  formatValue={(v) => `${Math.round(v * 1000)}ms`}
                  onChange={(v) => updateParam('attack', v)}
                />
                <PixelKnob
                  label="RELEASE"
                  value={params.release}
                  min={0.01}
                  max={0.45}
                  step={0.005}
                  defaultValue={0.05}
                  size={48}
                  color="#a78bfa"
                  formatValue={(v) => `${Math.round(v * 1000)}ms`}
                  onChange={(v) => updateParam('release', v)}
                />
              </div>
            </div>
          </div>

          {/* ----------------------------------------------------------------
              MODULE 2 : MATRICE DE MODIFICATION SONORE EXTRÊME ("POUSSÉ À BLOC")
          ---------------------------------------------------------------- */}
          <div className="pixel-rack-chassis p-4 border-4 border-black">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-slate-800">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <h2 className="text-xs sm:text-sm font-black tracking-wider uppercase text-purple-300">
                  2. MATRICE DSP EXTRÊME // FX POUSSÉS À BLOC
                </h2>
              </div>

              {/* Sélecteur du nombre de bandes de filtres */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-400 mr-1">BANDES :</span>
                {[8, 12, 16, 24, 32].map((bCount) => (
                  <button
                    key={bCount}
                    onClick={() => updateParam('bands', bCount)}
                    className={`px-2 py-0.5 text-[10px] font-bold border ${
                      params.bands === bCount
                        ? 'bg-emerald-400 text-black border-white'
                        : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {bCount}
                  </button>
                ))}
              </div>
            </div>

            {/* Grille des 8 Potentiomètres d'Effets Extrêmes */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 bg-black/50 p-3 border border-slate-800">
              <PixelKnob
                label="TUBE"
                subLabel="DRIVE"
                value={params.drive}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.28}
                size={50}
                color="#ef4444"
                formatValue={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => updateParam('drive', v)}
              />
              <PixelKnob
                label="8-BIT"
                subLabel="CRUSH"
                value={params.bitcrush}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0}
                size={50}
                color="#f97316"
                formatValue={(v) =>
                  v < 0.02 ? '16b' : `${Math.max(3, Math.round(16 - v * 13))}b`
                }
                onChange={(v) => updateParam('bitcrush', v)}
              />
              <PixelKnob
                label="DECIMATE"
                subLabel="SRATE"
                value={params.sampleRateRed}
                min={1}
                max={20}
                step={1}
                defaultValue={1}
                size={50}
                color="#eab308"
                formatValue={(v) => `/${Math.round(v)}`}
                onChange={(v) => updateParam('sampleRateRed', v)}
              />
              <PixelKnob
                label="RING MOD"
                subLabel="ROBOT"
                value={params.ringMod}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0}
                size={50}
                color="#ec4899"
                formatValue={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => updateParam('ringMod', v)}
              />
              <PixelKnob
                label="RING Hz"
                subLabel="FREQ"
                value={params.ringFreq}
                min={40}
                max={800}
                step={5}
                defaultValue={180}
                size={50}
                unit="Hz"
                color="#f472b6"
                onChange={(v) => updateParam('ringFreq', v)}
              />
              <PixelKnob
                label="SUB-OCT"
                subLabel="BASS -1"
                value={params.subOctave}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.45}
                size={50}
                color="#06b6d4"
                formatValue={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => updateParam('subOctave', v)}
              />
              <PixelKnob
                label="CHORUS"
                subLabel="BBD WIDE"
                value={params.chorus}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.45}
                size={50}
                color="#a855f7"
                formatValue={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => updateParam('chorus', v)}
              />
              <PixelKnob
                label="SPACE"
                subLabel="REVERB"
                value={params.reverbMix}
                min={0}
                max={1}
                step={0.01}
                defaultValue={0.22}
                size={50}
                color="#60a5fa"
                formatValue={(v) => `${Math.round(v * 100)}%`}
                onChange={(v) => updateParam('reverbMix', v)}
              />
            </div>
          </div>

          {/* ----------------------------------------------------------------
              MODULE 3 : SYNTHÉTISEUR PORTEUSE (CARRIER) + RIFF SEQUENCER + CLAVIER PIXEL
          ---------------------------------------------------------------- */}
          <div className="pixel-rack-chassis p-4 border-4 border-black">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-slate-800">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-cyan-400" />
                <h2 className="text-xs sm:text-sm font-black tracking-wider uppercase text-cyan-300">
                  3. SYNTHÉTISEUR CARRIER INTERNE &amp; SÉQUENCEUR DE RIFFS
                </h2>
              </div>

              <button
                onClick={() => setRackOpen((v) => !v)}
                className="text-[10px] text-slate-400 hover:text-white underline"
              >
                {rackOpen ? 'Masquer Clavier' : 'Afficher Clavier'}
              </button>
            </div>

            {/* Sélection Forme d'Onde Porteuse + Octave + Bruit + Riff Auto */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              {/* Formes d'onde */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'SUPERSAW', label: 'SUPERSAW (5x)' },
                  { id: 'SAWTOOTH', label: 'SAW LEAD' },
                  { id: 'PULSE', label: 'PULSE PWM' },
                  { id: 'FM_METAL', label: 'FM MÉTAL' }
                ].map((w) => (
                  <button
                    key={w.id}
                    onClick={() => updateParam('carrierWave', w.id)}
                    className={`pixel-btn px-2.5 py-1.5 text-[10px] font-bold border ${
                      params.carrierWave === w.id
                        ? 'bg-cyan-400 text-black border-white'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>

              {/* Sélecteur d'Octave (-1, 0, +1) + Souffle Noise */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400">OCT :</span>
                {[-1, 0, 1].map((oct) => (
                  <button
                    key={oct}
                    onClick={() => updateParam('octaveShift', oct)}
                    className={`px-2 py-1 text-[10px] font-bold border ${
                      params.octaveShift === oct
                        ? 'bg-amber-400 text-black border-white'
                        : 'bg-slate-900 text-slate-400 border-slate-700'
                    }`}
                  >
                    {oct > 0 ? `+${oct}` : oct}
                  </button>
                ))}
                <div className="ml-2">
                  <PixelKnob
                    label="BREATH"
                    value={params.noiseMix}
                    min={0}
                    max={0.8}
                    step={0.02}
                    defaultValue={0.08}
                    size={42}
                    color="#94a3b8"
                    formatValue={(v) => `${Math.round(v * 100)}%`}
                    onChange={(v) => updateParam('noiseMix', v)}
                  />
                </div>
              </div>
            </div>

            {/* Barre Auto-Riff Sequencer (permet d'avoir un accord/riff qui tourne tout seul pendant qu'on parle !) */}
            <div className="bg-black/70 p-2.5 border-2 border-slate-800 mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={async () => {
                    if (!engineRef.current) await initAudioEngine();
                    const next = !autoRiff;
                    setAutoRiff(next);
                    if (!next) setActiveNotes([]);
                  }}
                  className={`pixel-btn px-3 py-1.5 text-[10px] font-black uppercase flex items-center gap-1.5 border-2 ${
                    autoRiff
                      ? 'bg-emerald-400 text-black border-white'
                      : 'bg-slate-800 text-slate-200 border-slate-600'
                  }`}
                >
                  {autoRiff ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {autoRiff ? 'AUTO-RIFF : ON' : 'AUTO-RIFF : OFF'}
                </button>

                {[
                  { id: 'ROBOT_FUNK', label: 'FUNK CHORDS' },
                  { id: 'CYBER_BASS', label: 'OCTAVE BASS' },
                  { id: 'CHORD_PAD', label: 'LUSH PAD' }
                ].map((rf) => (
                  <button
                    key={rf.id}
                    onClick={() => {
                      setRiffType(rf.id);
                      setAutoRiff(true);
                    }}
                    className={`px-2 py-1 text-[10px] font-bold border ${
                      riffType === rf.id && autoRiff
                        ? 'bg-purple-600 text-white border-purple-300'
                        : 'bg-slate-900 text-slate-400 border-slate-700'
                    }`}
                  >
                    {rf.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[10px]">
                <span className="text-slate-400">TEMPO :</span>
                <input
                  type="range"
                  min="70"
                  max="165"
                  value={riffBpm}
                  onChange={(e) => setRiffBpm(parseInt(e.target.value, 10))}
                  className="w-20 accent-cyan-400"
                />
                <span className="text-cyan-300 font-bold w-14">{riffBpm} BPM</span>
              </div>
            </div>

            {/* Clavier Pixel-Art Interactif (Souris, Tactile + Clavier AZERTY/QWERTY) */}
            {rackOpen && (
              <div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Keyboard className="w-3.5 h-3.5 text-cyan-400" />
                    CLAVIER POLYPHONIQUE (CLIQUEZ OU UTILISEZ LES TOUCHES Q-S-D-F-G-H-J-K-L-M)
                  </span>
                  <button
                    onClick={async () => {
                      if (!engineRef.current) await initAudioEngine();
                      setAutoRiff(false);
                      // Accord Daft Robot instantané (Am7)
                      setActiveNotes((prev) =>
                        prev.length === 4 ? [] : [45, 57, 60, 64]
                      );
                    }}
                    className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-600 font-bold"
                  >
                    MAINTENIR ACCORD (HOLD)
                  </button>
                </div>

                <div className="grid grid-cols-9 sm:grid-cols-18 gap-1 bg-black p-2 border-2 border-slate-800 select-none">
                  {KEYBOARD_NOTES.map((n) => {
                    const isPressed = activeNotes.includes(n.midi);
                    return (
                      <button
                        key={n.midi}
                        onPointerDown={async (e) => {
                          e.preventDefault();
                          if (!engineRef.current) await initAudioEngine();
                          setAutoRiff(false);
                          setActiveNotes((prev) =>
                            prev.includes(n.midi) ? prev : [...prev, n.midi]
                          );
                        }}
                        onPointerUp={() => {
                          setActiveNotes((prev) => prev.filter((m) => m !== n.midi));
                        }}
                        onPointerLeave={() => {
                          if (heldKeysRef.current.size === 0 && !autoRiff) {
                            setActiveNotes((prev) => prev.filter((m) => m !== n.midi));
                          }
                        }}
                        className={`h-20 flex flex-col justify-between items-center p-1 border-2 transition-none ${
                          isPressed
                            ? 'bg-cyan-400 text-black border-white translate-y-0.5'
                            : n.black
                            ? 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                            : 'bg-slate-200 text-slate-900 border-slate-400 hover:bg-white'
                        }`}
                      >
                        <span className="text-[8px] font-bold opacity-70">{n.keyHint}</span>
                        <span className="text-[9px] font-black">{n.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}