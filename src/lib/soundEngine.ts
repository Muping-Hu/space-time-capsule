type SoundName =
  | 'click'
  | 'hover'
  | 'dataStream'
  | 'capsuleForm'
  | 'lockSeal'
  | 'launchIgnite'
  | 'launchThrust'
  | 'warpWhoosh'
  | 'starTwinkle'
  | 'returnSonic'
  | 'doorUnlock'
  | 'haloBurst'
  | 'letterReveal'
  | 'countdownTick'

let audioCtx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

function createGain(ctx: AudioContext, dest: AudioNode, volume: number) {
  const g = ctx.createGain()
  g.gain.value = volume
  g.connect(dest)
  return g
}

const sounds: Record<SoundName, (ctx: AudioContext) => void> = {
  click(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.15)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(800, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08)
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.08)
  },

  hover(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.05)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(1200, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.06)
    gain.gain.setValueAtTime(0.05, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.06)
  },

  dataStream(ctx) {
    for (let i = 0; i < 5; i++) {
      const osc = ctx.createOscillator()
      const gain = createGain(ctx, ctx.destination, 0.06)
      const t = ctx.currentTime + i * 0.07
      osc.type = 'sine'
      osc.frequency.setValueAtTime(2000 + i * 400, t)
      osc.frequency.exponentialRampToValueAtTime(600, t + 0.15)
      gain.gain.setValueAtTime(0.06, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
      osc.connect(gain)
      osc.start(t)
      osc.stop(t + 0.15)
    }
  },

  capsuleForm(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.12)
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(150, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.4)
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.8)
    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.setValueAtTime(0.12, ctx.currentTime + 0.5)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 1.0)

    const osc2 = ctx.createOscillator()
    const gain2 = createGain(ctx, ctx.destination, 0.05)
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(450, ctx.currentTime + 0.2)
    osc2.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.6)
    gain2.gain.setValueAtTime(0.05, ctx.currentTime + 0.2)
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    osc2.connect(gain2)
    osc2.start(ctx.currentTime + 0.2)
    osc2.stop(ctx.currentTime + 0.8)
  },

  lockSeal(ctx) {
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator()
      const gain = createGain(ctx, ctx.destination, 0.18)
      const t = ctx.currentTime + i * 0.1
      osc.type = 'square'
      osc.frequency.setValueAtTime(1200, t)
      osc.frequency.exponentialRampToValueAtTime(300, t + 0.04)
      gain.gain.setValueAtTime(0.18, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06)
      osc.connect(gain)
      osc.start(t)
      osc.stop(t + 0.06)
    }

    const noise = ctx.createBufferSource()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3
    }
    noise.buffer = buf
    const ng = createGain(ctx, ctx.destination, 0.15)
    ng.gain.setValueAtTime(0.15, ctx.currentTime + 0.3)
    ng.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45)
    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 3000
    noise.connect(filter)
    filter.connect(ng)
    noise.start(ctx.currentTime + 0.3)
    noise.stop(ctx.currentTime + 0.45)
  },

  launchIgnite(ctx) {
    const noise = ctx.createBufferSource()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.8, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1)
    }
    noise.buffer = buf
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(200, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + 0.3)
    filter.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.8)
    const gain = createGain(ctx, ctx.destination, 0.2)
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.2, ctx.currentTime + 0.4)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    noise.connect(filter)
    filter.connect(gain)
    noise.start(ctx.currentTime)
    noise.stop(ctx.currentTime + 0.8)

    const osc = ctx.createOscillator()
    const og = createGain(ctx, ctx.destination, 0.1)
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(60, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.5)
    og.gain.setValueAtTime(0.001, ctx.currentTime)
    og.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.15)
    og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    osc.connect(og)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.6)
  },

  launchThrust(ctx) {
    const noise = ctx.createBufferSource()
    const dur = 3.5
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1)
    }
    noise.buffer = buf
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 500
    filter.Q.value = 0.5
    const gain = createGain(ctx, ctx.destination, 0.08)
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.3)
    gain.gain.setValueAtTime(0.08, ctx.currentTime + 2.5)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur)
    noise.connect(filter)
    filter.connect(gain)
    noise.start(ctx.currentTime)
    noise.stop(ctx.currentTime + dur)
  },

  warpWhoosh(ctx) {
    const noise = ctx.createBufferSource()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1)
    }
    noise.buffer = buf
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(200, ctx.currentTime + 1.5)
    filter.frequency.exponentialRampToValueAtTime(6000, ctx.currentTime + 2.5)
    filter.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 3.5)
    filter.Q.value = 2
    const gain = createGain(ctx, ctx.destination, 0.12)
    gain.gain.setValueAtTime(0.001, ctx.currentTime + 1.5)
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2.2)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.5)
    noise.connect(filter)
    filter.connect(gain)
    noise.start(ctx.currentTime)
    noise.stop(ctx.currentTime + 3.5)
  },

  starTwinkle(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.08)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(2000, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + 0.3)
    osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.8)
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.1)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.8)
  },

  returnSonic(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.06)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(4000, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 2.0)
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.5)
    gain.gain.setValueAtTime(0.06, ctx.currentTime + 1.5)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.2)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 2.2)
  },

  doorUnlock(ctx) {
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator()
      const gain = createGain(ctx, ctx.destination, 0.12)
      const t = ctx.currentTime + i * 0.08
      osc.type = 'sine'
      osc.frequency.setValueAtTime(800 + i * 400, t)
      osc.frequency.exponentialRampToValueAtTime(400, t + 0.12)
      gain.gain.setValueAtTime(0.12, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
      osc.connect(gain)
      osc.start(t)
      osc.stop(t + 0.15)
    }

    const noise = ctx.createBufferSource()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.2
    }
    noise.buffer = buf
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 2000
    filter.Q.value = 1
    const ng = createGain(ctx, ctx.destination, 0.12)
    ng.gain.setValueAtTime(0.12, ctx.currentTime + 0.2)
    ng.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
    noise.connect(filter)
    filter.connect(ng)
    noise.start(ctx.currentTime + 0.2)
    noise.stop(ctx.currentTime + 0.5)
  },

  haloBurst(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.15)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(300, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.3)
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 1.0)
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 1.0)

    const osc2 = ctx.createOscillator()
    const gain2 = createGain(ctx, ctx.destination, 0.06)
    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(800, ctx.currentTime + 0.1)
    osc2.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.4)
    osc2.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.8)
    gain2.gain.setValueAtTime(0.06, ctx.currentTime + 0.1)
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    osc2.connect(gain2)
    osc2.start(ctx.currentTime + 0.1)
    osc2.stop(ctx.currentTime + 0.8)
  },

  letterReveal(ctx) {
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator()
      const gain = createGain(ctx, ctx.destination, 0.04)
      const t = ctx.currentTime + i * 0.2
      osc.type = 'sine'
      osc.frequency.setValueAtTime(500 + i * 150, t)
      osc.frequency.exponentialRampToValueAtTime(700 + i * 200, t + 0.4)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.04, t + 0.15)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
      osc.connect(gain)
      osc.start(t)
      osc.stop(t + 0.5)
    }
  },

  countdownTick(ctx) {
    const osc = ctx.createOscillator()
    const gain = createGain(ctx, ctx.destination, 0.08)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(1000, ctx.currentTime)
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
    osc.connect(gain)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.05)
  },
}

export function playSound(name: SoundName) {
  try {
    const ctx = getCtx()
    sounds[name](ctx)
  } catch {
    // silently fail - audio is non-critical
  }
}

export function initAudio() {
  try {
    getCtx()
  } catch {
    // silently fail
  }
}
