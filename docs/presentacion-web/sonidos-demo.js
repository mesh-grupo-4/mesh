// Sonidos del viaje en vivo grabado (video-bau-manu.html): Web Audio, sin archivos.
// Mismo estilo que los del cierre en index.html (sonidoUnion, sonidoToque).
// Lo cargan las dos páginas: embebido, el video le pide el sonido a index.html con
// postMessage({ mesh: 'sonido', tipo }); abierto solo, suena en el propio video.
;(() => {
  let audio = null
  function ctx() {
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)() } catch { return null } }
    if (audio.state === 'suspended') audio.resume().catch(() => {})
    return audio
  }
  // El navegador solo deja sonar después de un clic o una tecla.
  addEventListener('mousedown', ctx, true)
  addEventListener('keydown', ctx, true)

  function nota(frec, cuando, dur, vol, tipo = 'sine') {
    const a = ctx(); if (!a) return
    const t = a.currentTime + cuando
    const o = a.createOscillator(), g = a.createGain()
    o.type = tipo; o.frequency.value = frec
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g).connect(a.destination)
    o.start(t); o.stop(t + dur + 0.05)
  }

  /** Ráfaga corta de ruido filtrado: el toque de un dedo en la pantalla. */
  function golpecito(frec, vol) {
    const a = ctx(); if (!a) return
    const buf = a.createBuffer(1, a.sampleRate * 0.03, a.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3)
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain()
    src.buffer = buf; f.type = 'bandpass'; f.frequency.value = frec; f.Q.value = 1.2
    g.gain.value = vol
    src.connect(f).connect(g).connect(a.destination)
    src.start(a.currentTime)
  }

  /** Soplido que sube: el aviso cruzando de un celular al otro (dura lo mismo que el punto, 650 ms). */
  function soplido(seg) {
    const a = ctx(); if (!a) return
    const t = a.currentTime
    const buf = a.createBuffer(1, a.sampleRate * (seg + 0.1), a.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain()
    src.buffer = buf
    f.type = 'bandpass'; f.Q.value = 2
    f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(2600, t + seg)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.05, t + seg * 0.5)
    g.gain.exponentialRampToValueAtTime(0.0001, t + seg)
    src.connect(f).connect(g).connect(a.destination)
    src.start(t); src.stop(t + seg + 0.1)
  }

  const SONIDOS = {
    /** Sale un aviso de un celular hacia el otro. */
    envio() { golpecito(1800, 0.18); soplido(0.65) },
    /** Llega un aviso (parada, lugar propuesto, ruta recalculada…): "pi-pip" que sube. */
    aviso() {
      nota(659.25, 0, 0.3, 0.2)
      nota(987.77, 0.1, 0.5, 0.17)
      nota(1975.5, 0.1, 0.25, 0.025, 'triangle')
    },
    /** El motor de eventos detecta algo (desvío, atraso): "pip-pip" parejo, tipo radar. */
    motor() {
      for (const t of [0, 0.16]) {
        nota(880, t, 0.14, 0.15, 'triangle')
        nota(1760, t, 0.08, 0.03)
      }
    },
    /** Urgente (peligro, posible incidente, pedido de ayuda): alarma corta de tres tonos. */
    urgente() {
      ;[1046.5, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => {
        nota(f, i * 0.13, 0.12, 0.13, 'triangle')
        nota(f / 2, i * 0.13, 0.1, 0.06)
      })
    },
    /** "Está bien": arpegio que sube y resuelve. */
    bien() {
      ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => nota(f, i * 0.08, 0.6 - i * 0.08, 0.15))
    },
    /** Un dedo toca la pantalla del celular. */
    toque() { golpecito(2400, 0.3) },
    /** Aparecen los anillos que resaltan el aviso en la foto. */
    anillo() { nota(1318.51, 0, 0.22, 0.08); nota(659.25, 0, 0.18, 0.05, 'triangle') },
  }

  window.MeshSonidos = { sonar(tipo) { const f = SONIDOS[tipo]; if (f) f() } }
})()
