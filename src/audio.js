// The chant is keyed by the game clock. The backing percussion runs on the
// audio clock, so a slow frame can't slow down or pile up the drum pattern.
const scale = [0, 1, 5, 7, 8, 12]
const chant = [3, 4, 3, 2, 1, 0, 1, 3, 4, 0]
const pitch = (n, root = 293.665) => root * 2 ** (n / 12)
const unit = n => Math.max(0, Math.min(1, n || 0))

export function createSound() {
  let ctx, output, rain, rhythm, fx, bells, noise
  let muted = false, mode = 'menu', watching = false
  let tick = 0, foot = 0, nextTick = 0, nextFoot = 0, nextHeart = 0, nextDrip = 0
  let watchedAt = 0, warning = 0
  const last = new Map()

  function gain(destination, volume) {
    const node = ctx.createGain()
    node.gain.value = volume
    node.connect(destination)
    return node
  }
  function fade(node, value, speed = .018) {
    const t = ctx.currentTime
    node.gain.cancelScheduledValues(t)
    node.gain.setTargetAtTime(value, t, speed)
  }
  function mix() {
    if (!ctx) return
    fade(output, muted || mode === 'pause' ? 0 : .68)
    fade(rain, mode === 'run' ? (watching ? .051 : .076) : .025, .15)
    fade(rhythm, mode === 'run' && !watching ? 1 : 0, .009)
  }

  function unlock() {
    try {
      if (!ctx) {
        const Context = globalThis.AudioContext || globalThis.webkitAudioContext
        if (!Context) return
        ctx = new Context()
        output = gain(ctx.destination, 0)
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -14
        limiter.knee.value = 10
        limiter.ratio.value = 8
        limiter.attack.value = .003
        limiter.release.value = .16
        limiter.connect(output)
        fx = gain(limiter, .88)
        rhythm = gain(limiter, 0)
        rain = gain(limiter, 0)
        bells = gain(fx, 1)

        // Reflections of the warning bells between the buildings.
        const echo = ctx.createDelay(1)
        echo.delayTime.value = .21
        const tail = ctx.createBiquadFilter()
        tail.frequency.value = 2150
        bells.connect(echo)
        echo.connect(tail)
        tail.connect(gain(fx, .18))
        tail.connect(gain(echo, .26))

        noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
        const channel = noise.getChannelData(0)
        for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1
        for (const side of [-1, 1]) {
          const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter()
          source.buffer = noise
          source.loop = true
          filter.type = 'bandpass'
          filter.frequency.value = side < 0 ? 1730 : 2170
          filter.Q.value = .62
          source.connect(filter)
          route(filter, rain, side * .76)
          source.start(0, side < 0 ? .5 : 2.7)
        }
        mix()
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {})
    } catch {
      // Embedded browsers may deny audio entirely. All cues also have visuals.
      ctx?.close?.().catch(() => {})
      ctx = null
    }
  }

  function route(node, bus, pan) {
    if (pan && ctx.createStereoPanner) {
      const position = ctx.createStereoPanner()
      position.pan.value = pan
      node.connect(position)
      position.connect(bus)
    } else node.connect(bus)
  }
  function envelope(t, duration, volume, attack, bus, pan) {
    const env = ctx.createGain()
    route(env, bus, pan)
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(volume, t + attack)
    env.gain.exponentialRampToValueAtTime(.0001, t + duration)
    return env
  }
  function tone(t, from, to, duration, volume, shape = 'sine', bus = fx, pan = 0, attack = .004) {
    const osc = ctx.createOscillator()
    osc.type = shape
    osc.frequency.setValueAtTime(from, t)
    osc.frequency.exponentialRampToValueAtTime(to, t + duration * .82)
    osc.connect(envelope(t, duration, volume, attack, bus, pan))
    osc.start(t)
    osc.stop(t + duration)
  }
  function noiseSweep(t, from, to, duration, volume, q = .9, bus = fx, pan = 0, attack = .004) {
    const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter()
    source.buffer = noise
    filter.type = 'bandpass'
    filter.Q.value = q
    filter.frequency.setValueAtTime(from, t)
    filter.frequency.exponentialRampToValueAtTime(to, t + duration * .78)
    source.connect(filter)
    filter.connect(envelope(t, duration, volume, attack, bus, pan))
    source.start(t, Math.random() * 2)
    source.stop(t + duration)
  }
  function bell(t, hz, power, duration = 1.16, pan = 0) {
    for (const [ratio, amp, len] of [[1, 1, 1], [2.007, .43, .63], [3.18, .18, .36]]) {
      tone(t, hz * ratio * 1.009, hz * ratio, duration * len, amp * power, 'sine', bells, pan)
    }
    noiseSweep(t, 4300, 900, .04, power * .38, 2.5, bells, pan)
  }
  function stomp(t, level, side, bus) {
    tone(t, 131, 48, .18, .13 * level, 'sine', bus, side)
    noiseSweep(t, 620, 120, .18, .42 * level, .7, bus, side)
    noiseSweep(t + .02, 3180, 5200, .14, .105 * level, .85, bus, side, .014)
  }
  function drum(t, i, progress) {
    const k = i % 16
    if ([0, 6, 10].includes(k) || (progress > .6 && k === 15)) {
      tone(t, 158, 40, .24, .21, 'sine', rhythm)
      noiseSweep(t, 1900, 410, .07, .11, .8, rhythm)
    }
    if (k === 4 || k === 12) {
      noiseSweep(t, 2450, 460, .22, .20, .68, rhythm, .15)
      tone(t, 216, 110, .16, .087, 'triangle', rhythm)
    }
    if (i % 2 === 0 || progress > .72) {
      noiseSweep(t, 6850, 4900, k === 14 ? .12 : .055, i % 4 === 2 ? .067 : .031, 1.4, rhythm, k < 8 ? -.42 : .42)
    }
    if ([0, 3, 6, 8, 10, 14].includes(k)) {
      const bass = pitch([0, 0, 1, -2][Math.floor(i / 16) % 4] + (k === 14 ? 12 : 0), 73.416)
      tone(t, bass, bass * .985, k === 0 ? .49 : .24, .115, 'triangle', rhythm)
      tone(t, bass * 2, bass * 2.01, .13, .029, 'sawtooth', rhythm)
    }
    if (i % 32 === 0) noiseSweep(t, 240, 1800, 1.62, .098, 1.7, rhythm, -.28, .68)
  }

  function watch(value) {
    if (watching === value) return
    watching = value
    const t = ctx.currentTime
    watchedAt = t
    nextHeart = t + .09
    nextFoot = t + .25
    nextTick = t
    tick = 0
    mix()
  }
  function setMode(value) {
    if (mode === value) return
    if (value === 'run' && mode !== 'pause') {
      watching = false
      tick = foot = warning = 0
      last.clear()
    }
    mode = value
    nextFoot = nextTick = nextHeart = nextDrip = 0
    mix()
  }
  function update(_dt, state) {
    if (!ctx || mode !== 'run') return
    watch(!!state.watching)
    if (muted || ctx.state !== 'running') return
    const t = ctx.currentTime
    const speed = unit(state.speed), progress = unit(state.progress / 160)
    if (t >= nextDrip) {
      const f = 550 + Math.random() * 650
      tone(t, f, f * 1.7, .09, .022, 'sine', fx, Math.random() * 1.8 - .9)
      nextDrip = t + .29 + Math.random() * .88
    }
    if (watching) {
      const tense = unit((t - watchedAt) / 1.65)
      if (t >= nextHeart) {
        tone(t, 94, 42, .265, .235, 'sine', fx, 0, .022)
        tone(t + .145, 119, 52, .17, .135, 'sine', fx, 0, .016)
        nextHeart = t + .73 - tense * .19
      }
      if (t >= nextFoot) {
        stomp(t, .52 + tense * .7, (foot++ % 2 ? .5 : -.5) * (1 - tense * .72), fx)
        nextFoot = t + .53 - tense * .22
      }
      return
    }
    if (state.warning > 0 && warning === 0) {
      noiseSweep(t, 185, 2900, 1.06, .19, 2.2, rhythm, 0, .76)
      tone(t, 117, 286, 1.02, .053, 'sawtooth', rhythm, 0, .79)
    }
    warning = unit(state.warning)
    if (nextTick < t - .06) nextTick = t
    while (nextTick <= t + .055) {
      drum(Math.max(t, nextTick), tick++, progress)
      nextTick += 15 / (130 + 18 * progress)
    }
    if (speed > .16 && t >= nextFoot) {
      stomp(t, .22 + .25 * speed, foot++ % 2 ? -.19 : .19, rhythm)
      nextFoot = t + .31 - .111 * speed
    }
  }

  function play(name, param = 0) {
    if (!ctx || muted) return
    const t = ctx.currentTime
    // A single wide attack can hit a crowd on the very same frame.
    if (['hit', 'kill', 'select', 'slash'].includes(name) && t - (last.get(name) ?? -1) < .055) return
    last.set(name, t)
    switch (name) {
      case 'select':
        tone(t, 960, 710, .091, .073)
        noiseSweep(t, 1260, 3400, .086, .078)
        break
      case 'start':
        noiseSweep(t, 680, 4700, .39, .27, .78, fx, 0, .135)
        bell(t + .1, 293.665, .14, 1.9)
        tone(t + .11, 144, 41, .53, .25)
        break
      case 'beat': {
        const n = Math.min(9, Math.max(0, param | 0))
        const f = pitch(scale[chant[n]], n === 9 ? 293.665 : 587.33)
        bell(t, f, n >= 7 ? .126 : .096, n === 9 ? 1.6 : .76)
        tone(t, f / 2, f / 2 * .988, .36, .068, 'triangle', bells, 0, .046)
        if (n >= 7) tone(t, f * 1.019, f * 1.012, .41, .042, 'sine', bells)
        break
      }
      case 'stop':
        watch(true)
        noiseSweep(t, 4950, 170, .54, .32)
        tone(t, 197, 38, .47, .29)
        tone(t, 701, 381, .46, .069, 'sawtooth', bells)
        break
      case 'go':
        watch(false)
        noiseSweep(t, 160, 2800, .27, .23, .75, fx, 0, .06)
        tone(t, 194, 584, .29, .13, 'triangle')
        break
      case 'perfect':
        bell(t, 880, .113, 1.03, -.23)
        bell(t + .075, 1174.66, .113, 1.18, .23)
        break
      case 'slash':
      case 'launch':
      case 'burst': {
        const special = name === 'burst', up = name === 'launch'
        const side = param % 2 ? -.47 : .47
        const f = up ? 1520 : [1080, 1280, 840][param % 3] || 1080
        const len = special ? .5 : up ? .35 : .25
        noiseSweep(t, 630, 5700, len * .74, .38, .85, fx, side, .042)
        noiseSweep(t + .04, 5400, 280, len, .31, .7, fx, -side)
        tone(t + .032, f, f * (up ? 1.85 : .73), len * 1.42, .075, 'triangle', bells, -side)
        tone(t + .05, 154, up ? 252 : 45, len, .16)
        if (special) {
          bell(t + .075, 440, .15, 1.78)
          noiseSweep(t + .07, 2250, 120, 1.18, .49, .6)
          tone(t + .075, 102, 36, .86, .29)
        }
        break
      }
      case 'dash':
        noiseSweep(t, 240, 2100, .35, .49, .85, fx, 0, .062)
        tone(t, 178, 48, .31, .125)
        break
      case 'hit':
      case 'kill':
        noiseSweep(t, 2980, 440, .18, .35, .55)
        tone(t, 213, 53, .19, .176, 'triangle')
        if (name === 'kill') {
          noiseSweep(t, 825, 120, .75, .34, 1.02)
          tone(t, 975, 305, .34, .053, 'triangle', bells)
        }
        break
      case 'hurt':
      case 'caught':
        tone(t, 153, 42, .52, .195, 'triangle')
        noiseSweep(t, 880, 160, .65, .36)
        if (name === 'caught') {
          for (const pan of [-.5, .5]) {
            tone(t, 275 + pan * 14, 65, .86, .086, 'sawtooth', bells, pan, .056)
            noiseSweep(t, 2740, 390, .78, .32, 3, fx, pan, .08)
          }
        }
        break
      case 'win':
      case 'lose': {
        const win = name === 'win'
        const notes = win ? [0, 5, 7, 12, 19] : [1, 0, -5, -12]
        notes.forEach((n, i) => bell(t + i * (win ? .124 : .25), pitch(n), .126, 2.32))
        tone(t, win ? 146.83 : 112, win ? 146.83 : 37, 2.75, .16, 'triangle')
        break
      }
    }
  }

  return { unlock, setMuted(value) { muted = !!value; mix() }, setMode, update, play }
}
