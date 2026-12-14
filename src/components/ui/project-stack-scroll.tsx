"use client"

/**
 * Project Stack Scroll: projects filed up and back like folders in a drawer.
 * The nearest card faces you, the ones behind it show only their top strip.
 * Wheel (over the cards), drag, swipe or arrow keys roll the stack; hovering a
 * card lifts it out to face you; clicking it opens its GitHub repo.
 *
 * Every card is painted in z-order under one shared perspective (the stage is
 * not preserve-3d), so neighbouring planes never cut through each other.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import gsap from "gsap"
import { Github } from "lucide-react"

export type ProjectTheme = {
  /** card background */
  bg: string
  /** text colour */
  fg: string
  /** button + category colour */
  accent: string
  /** text colour on top of the accent */
  on: string
}

export type ProjectCard = {
  title: string
  subtitle: string
  description: string
  tech: string[]
  github: string
  theme: ProjectTheme
}

export type ProjectStackScrollProps = {
  projects: ProjectCard[]
  /** Two short lines bottom-left. */
  tagline?: [string, string]
  ctaLabel?: string
  ctaHref?: string
  /** Label after the card count, right side of the stack. */
  countLabel?: string
  cursorLabel?: string
  /** Must be a definite length: percentages collapse on a page with no height chain. */
  height?: string
  fontHref?: string | null
  className?: string
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"

/** Design size of a card face; the face is drawn at this size and scaled to the card. */
const FACE_W = 1280
const FACE_H = 800

// #region stack-layout
/** How far a card falls past the front before it wraps round to the back of the stack. */
const FALL = 0.6

/** Card k's slot behind the front one, wrapped so the stack loops both ways. */
export const slotOf = (k: number, roll: number, n: number) => ((((k - roll + FALL) % n) + n) % n) - FALL

/**
 * Where card k of n sits when the stack is rolled to `roll` and card `hover` is
 * lifted by `lift` (0..1). y and z are in card heights and rot in degrees, so the
 * same numbers work at any size.
 */
export function cardPose(k: number, roll: number, hover: number, lift: number, n: number) {
  const s = slotOf(k, roll, n)
  let y: number
  let z: number
  let rot: number
  if (s >= 0) {
    // filed up and back along an incline: even strips, shrinking with depth
    y = -s * 0.13 - s * s * 0.003
    z = -s * 0.15
    rot = Math.min(s, 1) * 13
  } else {
    // past the front a card drops out of the bottom, face on
    y = -s * 2
    z = -s * 0.1
    rot = 0
  }
  if (hover >= 0 && lift > 0) {
    // the lifted card turns to face you; the cards in front slide down out of its way
    if (k === hover) {
      rot *= 1 - lift
      y -= lift * 0.1
      z += lift * 0.08
    } else if (s < slotOf(hover, roll, n)) y += lift * 0.62
    else y -= lift * 0.05
  }
  // both ends fade to nothing before the wrap, so no card ever jumps in view
  const back = Math.min(13, n - FALL)
  const opacity = s < -0.375 ? Math.max(0, (s + FALL) / 0.225) : s > back - 0.5 ? Math.max(0, (back - s) / 0.5) : 1
  return { y, z, rot, opacity, slot: s }
}
// #endregion

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

export default function ProjectStackScroll({
  projects,
  tagline = ["Scroll or drag", "to browse projects."],
  ctaLabel = "More on GitHub",
  ctaHref = "https://github.com/Jiyaa04",
  countLabel = "projects",
  cursorLabel = "View code",
  height = "100svh",
  fontHref = FONT_HREF,
  className = "",
}: ProjectStackScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const cursorRef = useRef<HTMLDivElement>(null)
  const state = useRef({ roll: 0, target: 0, hover: -1, lifts: [] as number[], ch: 300, cw: 480, front: 0 })
  const [front, setFront] = useState(0)
  const [hover, setHover] = useState(-1)
  const n = projects.length

  useIsoLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const st = state.current
    st.lifts = projects.map((_, i) => st.lifts[i] ?? 0)

    const size = () => {
      const w = root.clientWidth
      const h = root.clientHeight
      const narrow = w < 720
      // the card's width follows the stage, but never so tall the stack can't breathe
      st.cw = Math.min(narrow ? w * 0.84 : w * 0.46, (h * 0.62 * FACE_W) / FACE_H)
      st.ch = (st.cw * FACE_H) / FACE_W
      root.style.setProperty("--ps-cw", st.cw + "px")
      root.style.setProperty("--ps-ch", st.ch + "px")
      root.style.setProperty("--ps-k", String(st.cw / FACE_W))
    }

    const place = () => {
      for (let k = 0; k < n; k++) {
        const el = cardRefs.current[k]
        if (!el) continue
        const p = cardPose(k, st.roll, st.hover, st.hover >= 0 ? st.lifts[st.hover] : 0, n)
        el.style.transform =
          "translate3d(-50%," + (p.y * st.ch).toFixed(2) + "px," + (p.z * st.ch).toFixed(2) + "px) rotateX(" + (-p.rot).toFixed(2) + "deg)"
        el.style.opacity = p.opacity.toFixed(3)
        el.style.zIndex = String(Math.round(1000 - p.slot * 10))
        el.style.visibility = p.opacity <= 0 ? "hidden" : "visible"
        // cards deep in the drawer sit a touch in shadow
        el.style.setProperty("--ps-shade", Math.min(0.22, Math.max(0, (p.slot - 3) * 0.025)).toFixed(3))
      }
    }

    const tick = () => {
      const ease = reduced() ? 1 : 0.085
      st.roll += (st.target - st.roll) * ease
      if (Math.abs(st.target - st.roll) < 0.0005) st.roll = st.target
      for (let k = 0; k < n; k++) {
        const goal = k === st.hover ? 1 : 0
        st.lifts[k] += (goal - st.lifts[k]) * (reduced() ? 1 : 0.12)
      }
      const f = ((Math.round(st.roll) % n) + n) % n
      if (f !== st.front) {
        st.front = f
        setFront(f)
      }
      place()
    }

    size()
    place()
    const ro = new ResizeObserver(() => {
      size()
      place()
    })
    ro.observe(root)
    gsap.ticker.add(tick)
    return () => {
      ro.disconnect()
      gsap.ticker.remove(tick)
    }
  }, [n])

  // wheel, drag and swipe roll the stack, which loops both ways
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const st = state.current
    let snap = 0
    const onWheel = (e: WheelEvent) => {
      // On a full page the stack must not trap the scroll: only the column of cards
      // rolls it. Over the side margins the wheel scrolls the page as normal.
      const r = root.getBoundingClientRect()
      const narrow = r.width < 720
      if (!narrow && Math.abs(e.clientX - (r.left + r.width / 2)) > st.cw / 2 + 24) return
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      e.preventDefault()
      const px = e.deltaMode === 1 ? d * 32 : d
      st.target += px / 420
      // once the wheel rests, settle on a whole card
      clearTimeout(snap)
      snap = window.setTimeout(() => (st.target = Math.round(st.target)), 160)
    }
    let drag: { id: number; y: number; t: number; moved: boolean } | null = null
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return
      drag = { id: e.pointerId, y: e.clientY, t: st.target, moved: false }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      const d = drag.y - e.clientY
      if (!drag.moved && Math.abs(d) > 6) {
        drag.moved = true
        root.setPointerCapture(e.pointerId)
      }
      if (drag.moved) st.target = drag.t + d / (st.ch * 0.42)
    }
    const onUp = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      if (drag.moved) {
        st.target = Math.round(st.target)
        // a drag is not a click on the card under the finger
        root.addEventListener("click", (c) => c.stopPropagation(), { capture: true, once: true })
      }
      drag = null
    }
    root.addEventListener("wheel", onWheel, { passive: false })
    root.addEventListener("pointerdown", onDown)
    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerup", onUp)
    root.addEventListener("pointercancel", onUp)
    return () => {
      root.removeEventListener("wheel", onWheel)
      root.removeEventListener("pointerdown", onDown)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerup", onUp)
      root.removeEventListener("pointercancel", onUp)
      clearTimeout(snap)
    }
  }, [n])

  // the "View code" disc trails the pointer while a card is lifted
  useEffect(() => {
    const root = rootRef.current
    const cur = cursorRef.current
    if (!root || !cur) return
    const x = gsap.quickTo(cur, "x", { duration: reduced() ? 0 : 0.35, ease: "power3.out" })
    const y = gsap.quickTo(cur, "y", { duration: reduced() ? 0 : 0.35, ease: "power3.out" })
    const onMove = (e: PointerEvent) => {
      // checked per event, not once: a touch screen can grow a mouse later
      if (e.pointerType !== "mouse") return
      const r = root.getBoundingClientRect()
      x(e.clientX - r.left)
      y(e.clientY - r.top)
    }
    root.addEventListener("pointermove", onMove)
    return () => root.removeEventListener("pointermove", onMove)
  }, [])

  const setLift = (k: number) => {
    state.current.hover = k
    setHover(k)
  }

  const go = (d: number) => {
    const st = state.current
    st.target = Math.round(st.target) + d
  }

  const open = (p: ProjectCard) => window.open(p.github, "_blank", "noopener,noreferrer")

  const shown = hover >= 0 ? hover : front
  const card = projects[shown]

  return (
    <div
      ref={rootRef}
      className={"ps-root" + (hover >= 0 ? " ps-lifting" : "") + (className ? " " + className : "")}
      style={{ "--ps-h": height } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") (e.preventDefault(), go(1))
        else if (e.key === "ArrowUp" || e.key === "PageUp") (e.preventDefault(), go(-1))
      }}
    >
      <style>{CSS}</style>
      {fontHref && <link rel="stylesheet" href={fontHref} />}

      <div className="ps-stage">
        {projects.map((p, k) => (
          <div
            key={p.title}
            ref={(el) => {
              cardRefs.current[k] = el
            }}
            role="link"
            className={"ps-card" + (k === hover ? " ps-on" : "")}
            aria-label={p.title + ": " + p.subtitle + ". Opens GitHub."}
            tabIndex={k === front ? 0 : -1}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLift(k)}
            onPointerLeave={(e) => e.pointerType === "mouse" && state.current.hover === k && setLift(-1)}
            onFocus={() => setLift(k)}
            onBlur={() => setLift(-1)}
            onKeyDown={(e) => {
              if (e.key === "Enter") open(p)
            }}
            onClick={() => {
              // touch: the first tap lifts, the second opens
              if (hover !== k) return setLift(k)
              open(p)
            }}
          >
            <span className="ps-card-in">
              <span
                className="ps-face"
                style={
                  {
                    "--bg": p.theme.bg,
                    "--fg": p.theme.fg,
                    "--ac": p.theme.accent,
                    "--on": p.theme.on,
                  } as CSSProperties
                }
              >
                <span className="ps-top">
                  <span className="ps-sub">{p.subtitle}</span>
                  <span className="ps-idx">
                    {String(k + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  </span>
                </span>
                <span className="ps-mid">
                  <b className="ps-title">{p.title}</b>
                  <span className="ps-desc">{p.description}</span>
                </span>
                <span className="ps-bot">
                  <span className="ps-tech">
                    {p.tech.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </span>
                  <span className="ps-btn">
                    <Github size={28} strokeWidth={2} aria-hidden="true" />
                    GitHub
                  </span>
                </span>
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="ps-label ps-left" aria-live="polite">
        <span className="ps-mono">{hover >= 0 ? card?.subtitle : shown + 1 + " / " + n}</span>
        <span className="ps-big">{card?.title}</span>
      </div>
      <div className="ps-label ps-right">
        <span className="ps-big">
          {n} {countLabel}
        </span>
      </div>
      <div className="ps-mono ps-tag">
        {tagline[0]}
        <br />
        {tagline[1]}
      </div>
      <a className="ps-mono ps-cta" href={ctaHref} target="_blank" rel="noopener noreferrer">
        {ctaLabel}
      </a>

      <div ref={cursorRef} className="ps-cursor" aria-hidden="true">
        <span>
          {cursorLabel}
          <svg viewBox="0 0 12 12" width="12" height="12">
            <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  )
}

const CSS = `
.ps-root{position:relative;height:var(--ps-h);min-height:420px;width:100%;overflow:hidden;background:transparent;color:inherit;font-family:"Inter Tight",ui-sans-serif,system-ui,sans-serif;container:ps/inline-size;user-select:none;-webkit-user-select:none}
.ps-stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 0%;touch-action:pan-x}
.ps-card{position:absolute;left:50%;top:88%;width:var(--ps-cw);height:var(--ps-ch);margin-top:calc(var(--ps-ch) / -2);padding:0;border:0;background:#111;cursor:pointer;transform-origin:50% 50%;backface-visibility:hidden;will-change:transform;outline:none;box-shadow:0 -1px 0 rgb(0 0 0 / .08),0 18px 40px -22px rgb(0 0 0 / .55)}
.ps-card::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--ps-shade,0);pointer-events:none;transition:opacity .2s}
.ps-card:focus-visible{outline:2px solid hsl(var(--primary,220 90% 56%));outline-offset:4px}
.ps-card-in{position:absolute;inset:0;overflow:hidden;display:block}
.ps-root.ps-lifting .ps-card.ps-on{cursor:none}
.ps-label{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.35rem;pointer-events:none;z-index:2000;max-width:22cqw}
.ps-left{left:clamp(16px,2.4cqw,36px)}
.ps-right{right:clamp(16px,2.4cqw,36px);text-align:right}
.ps-big{font-size:clamp(15px,1.35cqw,22px);font-weight:500;letter-spacing:-.01em;line-height:1.1}
.ps-mono{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:clamp(9px,.68cqw,11px);letter-spacing:.04em;line-height:1.45}
.ps-tag{position:absolute;left:clamp(16px,2.4cqw,36px);bottom:clamp(16px,2.6cqw,34px);z-index:2000;pointer-events:none;opacity:.7}
.ps-cta{position:absolute;right:clamp(16px,2.4cqw,36px);bottom:clamp(14px,2.4cqw,30px);z-index:2000;color:inherit;text-decoration:none;padding:.5em .85em;background:color-mix(in srgb,currentColor 9%,transparent);border-radius:3px;transition:background-color .2s}
.ps-cta:hover{background:color-mix(in srgb,currentColor 18%,transparent)}
.ps-cursor{position:absolute;left:0;top:0;z-index:3000;pointer-events:none;width:0;height:0}
.ps-cursor span{position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:50%;background:#2a2df4;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;text-align:center;line-height:1.2;padding:0 14px;transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1);box-shadow:0 10px 30px -10px rgb(42 45 244 / .7)}
.ps-root.ps-lifting .ps-cursor span{transform:scale(1)}
@media (hover: none){.ps-cursor{display:none}}

.ps-face{position:absolute;left:0;top:0;width:1280px;height:800px;transform:scale(var(--ps-k,.4));transform-origin:0 0;overflow:hidden;text-align:left;display:flex;flex-direction:column;justify-content:space-between;padding:56px 64px 60px;background:var(--bg);color:var(--fg)}
.ps-top{display:flex;justify-content:space-between;align-items:baseline;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:24px;letter-spacing:.02em;padding-bottom:22px;border-bottom:3px solid var(--fg)}
.ps-sub{color:var(--ac);font-weight:700;filter:brightness(.95)}
.ps-idx{opacity:.6}
.ps-mid{display:grid;grid-template-columns:1.2fr 1fr;gap:72px;align-items:start;margin-top:52px}
.ps-title{font-weight:600;font-size:104px;line-height:.94;letter-spacing:-.045em;overflow-wrap:anywhere}
.ps-desc{font-size:32px;line-height:1.36;letter-spacing:-.005em;opacity:.82;padding-top:10px}
.ps-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:40px}
.ps-tech{display:flex;flex-wrap:wrap;gap:14px;max-width:760px}
.ps-tech i{font-style:normal;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:23px;padding:10px 20px;border:2px solid color-mix(in srgb,var(--fg) 40%,transparent);border-radius:999px}
.ps-btn{display:inline-flex;align-items:center;gap:14px;background:var(--ac);color:var(--on);font-size:30px;font-weight:600;padding:20px 34px;border-radius:14px;white-space:nowrap}

@container ps (max-width: 720px){
  .ps-stage{top:64px;bottom:72px;overflow:hidden}
  .ps-card{top:82%}
  .ps-label{top:clamp(16px,4cqw,28px);transform:none;max-width:48cqw}
  .ps-big{font-size:15px}
}
@media (prefers-reduced-motion: reduce){
  .ps-cursor span,.ps-card::after,.ps-cta{transition:none}
}
`