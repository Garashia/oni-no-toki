// The chant is keyed by the game clock. The backing percussion runs on the
// audio clock, so a slow frame can't slow down or pile up the drum pattern.
const scale = [0, 1, 5, 7, 8, 12]
const chant = [3, 4, 3, 2, 1, 0, 1, 3, 4, 0]
const pitch = (n, root = 293.665) => root * 2 ** (n / 12)
const unit = n => Math.max(0, Math.min(1, n || 0))
const cooldowns = {
  select: .055, slash: .055, hit: .062, kill: .09, heavy: .16,
  starhit: .085, wheel: .12, tell: .115, claw: .085, evade: .18
}

export function createSound() {
  let ctx, output, rain, rhythm, fx, bells, noise
  let muted = false, mode = 'menu', watching = false
  let tick = 0, foot = 0, nextTick = 0, nextFoot = 0, nextHeart = 0, nextDrip = 0
  let watchedAt = 0, warning = 0
  let nextSpin = 0, nextThreat = 0, spin = 0, threat = 0
  let held = false, hushUntil = 0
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
    fade(rain, mode === 'run' ? (watching ? .051 : held ? .012 : .076) : .025, held ? .012 : .15)
    fade(rhythm, mode === 'run' && !watching ? (held ? .045 : 1) : 0, held || watching ? .006 : .04)
  }
  // Leave the blade's metallic tail audible in the space between impacts.
  function hold(value) {
    if (held === value) return
    held = value
    mix()
  }
  function hush(t, length) {
    hushUntil = Math.max(hushUntil, t + length)
    hold(true)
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
      if (typeof pan === 'number') position.pan.value = pan
      else {
        position.pan.setValueAtTime(pan.from, pan.t)
        position.pan.linearRampToValueAtTime(pan.to, pan.t + pan.duration)
      }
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
  function arc(t, from, duration) {
    return { t, from, to: -from, duration }
  }
  function steel(t, f, volume, length, pan = 0, bus = bells) {
    // Short, inharmonic partials give the edge a different sound from the chant.
    tone(t, f * 1.08, f, length, volume, 'sine', bus, pan, .001)
    tone(t, f * 1.72, f * 1.69, length * .49, volume * .53, 'sine', bus, pan, .001)
    tone(t, f * 2.43, f * 2.35, length * .22, volume * .24, 'sine', bus, pan, .001)
  }
  function cut(t, n) {
    const side = n === 1 ? .72 : -.72
    const width = [.09, .076, .146][n]
    const sweep = arc(t, side, width)
    noiseSweep(t, [740, 1460, 460][n], [5480, 7300, 3950][n], width * 1.6, .39, .76, fx, sweep, width * .37)
    noiseSweep(t + width * .44, 4900, 195, width * 2.6, .3, .69, fx, sweep)
    if (n === 0) {
      // First cut: bright, short and level.
      tone(t + .018, 1100, 470, .235, .065, 'triangle', fx, sweep)
      steel(t + .033, 1380, .045, .29, .42)
      tone(t + .04, 189, 67, .22, .13)
    } else if (n === 1) {
      // Reverse cut, with an ascending whistle and a second flick of the wrist.
      tone(t, 495, 1780, .26, .068, 'triangle', fx, sweep, .036)
      noiseSweep(t + .085, 3050, 820, .19, .24, 1.6, fx, -.39)
      steel(t + .09, 1775, .046, .39, -.48)
      tone(t, 123, 61, .235, .125)
    } else {
      // Wide descending cut: weight before the edge reaches its target.
      tone(t, 236, 48, .46, .15, 'triangle', fx, 0, .029)
      noiseSweep(t + .025, 1060, 160, .41, .42, .66, fx, sweep, .047)
      steel(t + .061, 832, .061, .61, .34)
    }
  }
  function impact(t, kind) {
    const kill = kind === 'kill', heavy = kind === 'heavy'
    // A finisher or a kill may be emitted alongside the ordinary hit.
    const stacked = ['kill', 'hit', 'heavy', 'burst', 'starhit'].some(key =>
      key !== kind && t - (last.get(key) ?? -1) < .055)
    if (!stacked) {
      noiseSweep(t, 5840, 1730, .071, .37, .78, fx, 0, .001)
      noiseSweep(t + .008, 1690, 275, .195, .36, .75)
      tone(t, 208, 48, .245, .185, 'triangle')
    }
    if (heavy) {
      hush(t, .125)
      steel(t + .008, 960, .084, 1.18)
      tone(t, 113, 42, .51, stacked ? .15 : .21)
      noiseSweep(t + .117, 1060, 88, .75, .36, .64)
      tone(t + .124, 88, 41, .62, .139)
    } else if (kill) {
      noiseSweep(t + .016, 958, 138, .63, .32, .83, fx, arc(t, -.39, .22))
      tone(t + .022, 810, 156, .4, .057, 'triangle', bells)
      steel(t + .056, 1120, .043, .5, .3)
    } else if (!stacked) {
      tone(t, 1180, 820, .145, .065, 'sine', fx, 0, .001)
    }
  }
  function combatAmbience(t, state) {
    const wheel = unit(state.wheel / 2.6)
    if (wheel > 0 && t >= nextSpin) {
      const side = spin++ % 2 ? -.79 : .79
      const sweep = arc(t, side, .14)
      const f = (side > 0 ? 1770 : 1450) * (.82 + .18 * wheel)
      noiseSweep(t, 3650, 580, .29, .136, 1.87, watching ? fx : rhythm, sweep, .048)
      tone(t, f, f * .63, .244, .031, 'sine', watching ? fx : rhythm, sweep, .037)
      nextSpin = t + .123 + (1 - wheel) * .051
    }
    if (watching) return
    const danger = unit(state.danger)
    if (danger > .12 && t >= nextThreat) {
      // Uneven low pulses accelerate as the threat draws closer. Keep the
      // final tones of the sung countdown clear in the higher register.
      const hz = pitch(8 * danger, 75)
      const level = (.035 + .052 * danger) * (warning > 0 ? .63 : 1)
      tone(t, hz, hz * 1.45, .42, level, 'triangle', rhythm, -.16, .093)
      tone(t, hz * 2.08, hz * 2.88, .37, level * .39, 'sine', rhythm, .16, .106)
      nextThreat = t + .56 - .36 * danger + (threat++ % 2 ? .055 : 0)
    }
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
      tick = foot = warning = spin = threat = 0
      last.clear()
    }
    mode = value
    held = false
    nextFoot = nextTick = nextHeart = nextDrip = nextSpin = nextThreat = hushUntil = 0
    mix()
  }
  function update(_dt, state) {
    if (!ctx || mode !== 'run') return
    watch(!!state.watching)
    if (muted || ctx.state !== 'running') return
    const t = ctx.currentTime
    hold(!watching && (state.hitstop > 0 || t < hushUntil))
    const speed = unit(state.speed), progress = unit(state.progress / 160)
    if (t >= nextDrip) {
      const f = 550 + Math.random() * 650
      tone(t, f, f * 1.7, .09, .022, 'sine', fx, Math.random() * 1.8 - .9)
      nextDrip = t + .29 + Math.random() * .88
    }
    if (watching) {
      if (state.wheel > 0) combatAmbience(t, state)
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
      tone(t, 231, 585, 1.08, .047, 'sine', rhythm, arc(t, -.57, .94), .88)
    }
    warning = unit(state.warning)
    if (!held) combatAmbience(t, state)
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
    if (t - (last.get(name) ?? -1) < (cooldowns[name] || 0)) return
    last.set(name, t)
    const n = Math.max(0, Math.min(2, param | 0))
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
        cut(t, n)
        break
      case 'launch':
      case 'burst': {
        const special = name === 'burst', up = name === 'launch'
        const side = param % 2 ? -.47 : .47
        const f = up ? 1520 : 840
        const len = special ? .5 : .35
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
      case 'heavy':
        impact(t, name)
        break
      case 'wheel':
        spin = 0
        nextSpin = t + .095
        steel(t, 1530, .069, .57, arc(t, -.55, .12))
        noiseSweep(t, 740, 4940, .34, .325, 1.05, fx, arc(t, -.78, .16), .062)
        tone(t + .018, 620, 1420, .36, .058, 'triangle', fx, .5)
        break
      case 'starhit': {
        const side = spin % 2 ? .45 : -.45
        steel(t, 1440 + (spin % 3) * 115, .047, .221, side, fx)
        noiseSweep(t, 5340, 970, .116, .265, .71, fx, side, .001)
        tone(t, 254, 81, .14, .114, 'triangle')
        break
      }
      case 'tell': {
        // Each claw in the chain has its own warning pitch and direction.
        const side = [-.46, .46, 0][n], f = [173, 218, 291][n]
        const length = [.41, .285, .43][n]
        tone(t, f, f * 1.63, length, .086, 'triangle', rhythm, side, length * .54)
        tone(t, f * 1.09, f * 1.66, length, .042, 'sawtooth', rhythm, -side, length * .52)
        noiseSweep(t, 710, 2250, length, .19, 1.45, rhythm, side, length * .49)
        if (n === 2) tone(t, 103, 151, .4, .1, 'sine', rhythm, 0, .087)
        break
      }
      case 'claw': {
        const sweep = arc(t, n === 1 ? .63 : -.63, .107)
        const f = [298, 376, 190][n]
        noiseSweep(t, 3250, 240, n === 2 ? .42 : .24, .34, 1.36, fx, sweep, .02)
        tone(t, f, f * .32, .26, .068, 'sawtooth', fx, sweep, .011)
        noiseSweep(t + .037, 1050, 162, .19, .26, .65)
        if (n === 2) tone(t + .022, 126, 45, .371, .152)
        break
      }
      case 'fall':
        hush(t, .22)
        noiseSweep(t, 900, 210, .38, .25, .71, fx, arc(t, -.35, .195), .031)
        stomp(t + .13, 1.23, -.22, fx)
        tone(t + .122, 98, 37, .59, .172)
        noiseSweep(t + .19, 3750, 1320, .53, .18, 1.04, fx, .25)
        break
      case 'rise':
        noiseSweep(t, 460, 2140, .35, .212, 1.3, fx, .26, .103)
        stomp(t + .085, .66, .21, fx)
        steel(t + .131, 924, .043, .44, -.24)
        break
      case 'evade':
        hush(t, .185)
        noiseSweep(t, 5880, 120, .553, .37, 1.05, fx, arc(t, -.94, .12), .02)
        tone(t, 125, 53, .45, .185)
        steel(t + .021, 1319, .084, .93, .39)
        bell(t + .107, 880, .078, 1.37, -.44)
        bell(t + .181, 1318.51, .073, 1.08, .44)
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
        notes.forEach((n, i) => bell(t + .095 + i * (win ? .14 : .27), pitch(n), .116, 2.32, i % 2 ? -.31 : .31))
        tone(t, win ? 146.83 : 112, win ? 146.83 : 37, 2.75, .151, 'triangle')
        if (win) {
          noiseSweep(t, 294, 4100, 1.14, .184, 1.24, fx, 0, .59)
          stomp(t + .65, 1.05, 0, fx)
          for (const n of [-12, -5, 0, 7]) {
            tone(t + .59, pitch(n) * .991, pitch(n), 2.63, .066, 'triangle', bells, n / 19, .184)
          }
        } else {
          noiseSweep(t + .04, 1850, 91, 1.96, .24, 1.18, fx, 0, .209)
          for (const side of [-1, 1]) {
            tone(t + .21, 157 + side * 4, 57, 2.29, .045, 'sawtooth', bells, side * .48, .25)
          }
          tone(t + .902, 107, 38, 1.11, .172)
        }
        break
      }
    }
  }

  return { unlock, setMuted(value) { muted = !!value; mix() }, setMode, update, play }
}
