"use client"

import { useEffect, useRef } from "react"

interface DottedGlobeProps {
  width?: number
  height?: number
  className?: string
}

export default function DottedGlobe({ width = 450, height = 450, className = "" }: DottedGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = width
    const h = height
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const radius = Math.min(w, h) / 2 - 6
    const cx = w / 2
    const cy = h / 2

    let rot = 0
    let raf = 0 as unknown as number

    function draw(ctx: CanvasRenderingContext2D) {
      ctx.clearRect(0, 0, w, h)

      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.clip()

      ctx.fillStyle = "#0f172a"
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)

      const dotColor = "#94a3b8"
      ctx.fillStyle = dotColor

      const longLines = 48
      const latLines = 24

      for (let i = 0; i <= latLines; i++) {
        const v = -Math.PI / 2 + (i / latLines) * Math.PI
        const r = Math.cos(v) * radius
        const y = cy + Math.sin(v) * radius

        const density = Math.max(12, Math.floor((r / radius) * 48))
        for (let j = 0; j < density; j++) {
          const u = ((j / density) * Math.PI * 2 + rot) % (Math.PI * 2)
          const x = cx + Math.cos(u) * r
          const yy = y
          const alpha = 0.5 + 0.5 * (r / radius)
          ctx.globalAlpha = alpha * 0.85
          ctx.beginPath()
          ctx.arc(x, yy, 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.globalAlpha = 1

      ctx.strokeStyle = "#1f2937"
      ctx.lineWidth = 1
      for (let k = 0; k < longLines; k += 6) {
        const a = k * (Math.PI * 2 / longLines) + rot
        const x = Math.cos(a) * radius
        const y = Math.sin(a) * radius
        ctx.beginPath()
        for (let t = -1; t <= 1; t += 0.02) {
          const px = cx + x * Math.cos(Math.asin(t))
          const py = cy + y * t
          if (t === -1) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.stroke()
      }

      ctx.restore()

      ctx.strokeStyle = "#0b1220"
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = "#111827"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.stroke()
    }

    function loop(ctx: CanvasRenderingContext2D) {
      rot += 0.01
      draw(ctx)
      raf = requestAnimationFrame(() => loop(ctx))
    }

    draw(ctx)
    raf = requestAnimationFrame(() => loop(ctx))

    return () => cancelAnimationFrame(raf)
  }, [width, height])

  return (
    <div className={`relative ${className}`}>
      <canvas ref={canvasRef} className="w-full h-auto rounded-2xl bg-slate-900" />
    </div>
  )
}
