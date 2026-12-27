import type { Ground } from '../components/orion-identity/Scene'

/* The grounds the case studies put behind their screens, and their covers on the home page.

   One colour in, one ground out: makeGround(colour, seed) derives every shade from the colour and lays them out with
   a seeded random generator, so the same seed always draws the same ground and a new seed draws a new one.
   The look is a long-exposure blur with film grain: a few large soft shapes, heavily blurred, over a dark base,
   painted once on a canvas and used as an image (needs background-size: cover where it's painted).
   - a mass of the colour filling most of the frame, so the colour dominates and black only holds one side
   - a light side, picked at random, where long streaks sweep across at a shared random angle
   - a near-white bloom inside the light side
   - a shadow on the opposite side, for depth
   - film grain over everything
   Then every ground is levelled to the same perceived brightness (TARGET), whatever its colour.
   A new case study only needs its colour: GROUNDS.x = makeGround('#hex', 'x'). */

type Rng = () => number

// A small seeded generator (mulberry32 over a string hash): the same seed always gives the same ground
function seeded(seed: string): Rng {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v))
const between = (r: Rng, lo: number, hi: number) => lo + r() * (hi - lo)
const round = (v: number, d = 1) => Number(v.toFixed(d))

function hexToHsl(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l * 100]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s * 100, l * 100]
}

const W = 1200
const H = 900

// The perceived lightness every ground is brought to: CIE L* plus a fifth of its chroma (saturated colours look
// lighter than their L*), averaged over the frame. Raise it for lighter grounds everywhere, lower it for darker ones
const TARGET = 55

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const labF = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)

function perceived(rgb: number[]) {
  const [R, G, B] = rgb.map(toLinear)
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.9505
  const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B
  const Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.089
  const L = 116 * labF(Y) - 16
  return L + 0.2 * Math.hypot(500 * (labF(X) - labF(Y)), 200 * (labF(Y) - labF(Z)))
}

// The gamma that brings the frame's average to TARGET, found by halving the range over a sample of the pixels
function levelGamma(d: Uint8ClampedArray) {
  const sample: number[][] = []
  for (let i = 0; i < d.length; i += 4 * 37) sample.push([d[i] / 255, d[i + 1] / 255, d[i + 2] / 255])
  const mean = (g: number) => sample.reduce((sum, p) => sum + perceived(p.map((v) => v ** g)), 0) / sample.length
  let lo = 0.5
  let hi = 3
  for (let k = 0; k < 16; k++) {
    const mid = (lo + hi) / 2
    if (mean(mid) > TARGET) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

type Shape = { cx: number; cy: number; rx: number; ry: number; rot: number; fill: string; blur: number; alpha: number }

/* One blurred shape for browsers whose canvas has no filter (Safari, so every browser on an iPhone). Drawn at an eighth
   of the size, then its alpha goes through three box blurs each way, which comes out as a Gaussian of the same radius */
function softShape(sh: Shape, M: number) {
  const q = 1 / 8
  const cw = Math.round((W + M * 2) * q)
  const ch = Math.round((H + M * 2) * q)
  const canvas = document.createElement('canvas')
  canvas.width = cw
  canvas.height = ch
  const c = canvas.getContext('2d')!
  c.fillStyle = sh.fill
  c.fillRect(0, 0, cw, ch)
  const img = c.getImageData(0, 0, cw, ch)
  c.clearRect(0, 0, cw, ch)
  c.beginPath()
  c.ellipse((sh.cx + M) * q, (sh.cy + M) * q, sh.rx * q, sh.ry * q, (sh.rot * Math.PI) / 180, 0, Math.PI * 2)
  c.fill()
  const drawn = c.getImageData(0, 0, cw, ch).data
  let a = new Float32Array(cw * ch)
  for (let i = 0; i < a.length; i++) a[i] = drawn[i * 4 + 3]

  // Half the width of a box that, run three times, blurs like a Gaussian of this radius
  const half = Math.max(1, Math.round((Math.sqrt(4 * (sh.blur * q) ** 2 + 1) - 1) / 2))
  const pass = (src: Float32Array, n: number, lines: number, step: number, line: number) => {
    const to = new Float32Array(src.length)
    for (let j = 0; j < lines; j++) {
      let sum = 0
      for (let i = 0; i < Math.min(half, n); i++) sum += src[j * line + i * step]
      for (let i = 0; i < n; i++) {
        if (i + half < n) sum += src[j * line + (i + half) * step]
        if (i - half - 1 >= 0) sum -= src[j * line + (i - half - 1) * step]
        to[j * line + i * step] = sum / (half * 2 + 1)
      }
    }
    return to
  }
  for (let k = 0; k < 3; k++) a = pass(pass(a, cw, ch, 1, cw), ch, cw, cw, 1)
  for (let i = 0; i < a.length; i++) img.data[i * 4 + 3] = a[i]
  c.putImageData(img, 0, 0)
  return canvas
}

/* Paints the shapes on a canvas and returns it as an image. Canvas, not an SVG filter: Chrome renders big SVG blurs in
   tiles, which leaves rectangular seams. The shapes are blurred on a canvas with a margin around the frame, so the blur
   doesn't darken toward the edges, at half size (a blur this soft loses nothing), then grain goes on at full size. */
function paint(base: string, shapes: Shape[], r: Rng) {
  const M = 360
  const k = 0.5
  const work = document.createElement('canvas')
  work.width = (W + M * 2) * k
  work.height = (H + M * 2) * k
  const w = work.getContext('2d')!
  w.fillStyle = base
  w.fillRect(0, 0, work.width, work.height)
  // Asked before it's set: where the property is missing, setting it would only add a plain field that does nothing
  const native = 'filter' in CanvasRenderingContext2D.prototype
  for (const sh of shapes) {
    w.globalAlpha = sh.alpha
    if (!native) {
      w.drawImage(softShape(sh, M), 0, 0, work.width, work.height)
      continue
    }
    w.filter = `blur(${sh.blur * k}px)`
    w.fillStyle = sh.fill
    w.beginPath()
    w.ellipse((sh.cx + M) * k, (sh.cy + M) * k, sh.rx * k, sh.ry * k, (sh.rot * Math.PI) / 180, 0, Math.PI * 2)
    w.fill()
  }

  const out = document.createElement('canvas')
  out.width = W
  out.height = H
  const o = out.getContext('2d')!
  o.imageSmoothingQuality = 'high'
  o.drawImage(work, M * k, M * k, W * k, H * k, 0, 0, W, H)

  const img = o.getImageData(0, 0, W, H)
  const d = img.data

  // The same brightness for every colour: a curve (a gamma on every channel) brings the ground's average perceived
  // lightness to one target, so a hot red doesn't end up lighter than a violet. Saturated colours look lighter than
  // their lightness says, so chroma counts toward it too
  const g = levelGamma(d)
  if (Math.abs(g - 1) > 0.01) {
    const curve = Array.from({ length: 256 }, (_, v) => Math.round(255 * (v / 255) ** g))
    for (let i = 0; i < d.length; i += 4) {
      d[i] = curve[d[i]]
      d[i + 1] = curve[d[i + 1]]
      d[i + 2] = curve[d[i + 2]]
    }
  }

  // Film grain: every pixel nudged lighter or darker by the same amount on all three channels, so it stays colourless
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() + r() - 1) * 26
    d[i] += n
    d[i + 1] += n
    d[i + 2] += n
  }
  o.putImageData(img, 0, 0)
  return out.toDataURL('image/jpeg', 0.9)
}

function draw(colour: string, seed: string): Ground {
  const r = seeded(seed)
  const [h, s, l] = hexToHsl(colour)
  // A shade of the colour: hue turned by dh degrees, saturation set to sat, lightness to lit
  const shade = (dh: number, sat: number, lit: number) => `hsl(${round((h + dh + 360) % 360)} ${round(clamp(sat))}% ${round(clamp(lit))}%)`

  // The light side: a point on the frame's edge, anywhere around it; the shadow sits across from it
  const turn = between(r, 0, Math.PI * 2)
  const lx = W / 2 + Math.cos(turn) * W * 0.5
  const ly = H / 2 + Math.sin(turn) * H * 0.55
  // The streaks run across the line from shadow to light, tilted a little at random
  const angle = (turn * 180) / Math.PI + 90 + between(r, -28, 28)
  const toward = (t: number) => [W / 2 + (lx - W / 2) * t, H / 2 + (ly - H / 2) * t] as const
  const shapes: Shape[] = []

  // The mass: the colour itself, filling most of the frame, a little toward the light
  const [mx, my] = toward(between(r, 0.15, 0.35))
  const massShape = { cx: mx, cy: my, rx: between(r, 640, 780), ry: between(r, 520, 620), rot: angle, fill: shade(0, s, clamp(l, 40, 58)), blur: 120, alpha: 1 }
  // A deeper body of the colour under the mass, hue turned slightly, so it isn't one flat tone
  const [bx, by] = toward(between(r, -0.2, 0.1))
  shapes.push({ cx: bx, cy: by, rx: between(r, 520, 700), ry: between(r, 380, 520), rot: 0, fill: shade(between(r, -14, -6), s, clamp(l - 16, 22, 40)), blur: 120, alpha: 1 })
  shapes.push(massShape)

  // The streaks: long thin ellipses at the shared angle, stepped toward the light, lighter as they go
  for (let i = 0; i < 5; i++) {
    const [cx, cy] = toward(0.35 + i * between(r, 0.1, 0.16))
    const fill = shade(between(r, -6, 10), clamp(s + 5), clamp(l + 4 + i * 5, 0, 80))
    const rot = angle + between(r, -7, 7)
    const alpha = between(r, 0.55, 0.9)
    shapes.push({ cx, cy, rx: between(r, 620, 980), ry: between(r, 34, 110), rot, fill, blur: i % 2 ? 46 : 70, alpha })
  }

  // The bloom: near-white tinted with the colour, at the light side's edge
  const [hx, hy] = toward(between(r, 0.95, 1.15))
  const bloomFill = shade(between(r, 0, 14), 90, 90)
  shapes.push({ cx: hx, cy: hy, rx: between(r, 260, 380), ry: between(r, 140, 220), rot: angle, fill: bloomFill, blur: 120, alpha: 0.75 })

  // The shadow: across from the light, deep but still tinted, never pure black
  const rx = between(r, 420, 560)
  const ry = between(r, 320, 440)
  shapes.push({ cx: W - lx, cy: H - ly, rx, ry, rot: 0, fill: shade(between(r, -10, 0), clamp(s - 20), 5), blur: 120, alpha: between(r, 0.75, 0.95) })

  const base = shade(-6, clamp(s - 10), 12)
  // Outside a browser (no canvas) fall back to the colour as a plain glow
  if (typeof document === 'undefined') return { image: `radial-gradient(60% 45% at 50% 55%, ${massShape.fill}, transparent 72%)`, color: base }
  return { image: `url(${paint(base, shapes, r)})`, color: base }
}

// Drawn once per colour and seed, the first time a page asks for it
const cache = new Map<string, Ground>()
export function makeGround(colour: string, seed: string = colour): Ground {
  const key = `${colour}|${seed}`
  if (!cache.has(key)) cache.set(key, draw(colour, seed))
  return cache.get(key)!
}

// Each case study's colour
export const COLOURS = { orion: '#7c4dff', drifthub: '#ff4d3d', change: '#3f96eb' }

// Its ground, and the seed its ground is drawn with: change the seed for another layout of the same colour.
// Getters, so a page only draws the ground it shows.
export const GROUNDS = {
  get orion() { return makeGround(COLOURS.orion, 'orion') },
  get drifthub() { return makeGround(COLOURS.drifthub, 'drifthub') },
  get change() { return makeGround(COLOURS.change, 'change') },
} satisfies Record<string, Ground>
