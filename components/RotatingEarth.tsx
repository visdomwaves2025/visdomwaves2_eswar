"use client"

import { useEffect, useRef, useState } from "react"

interface RotatingEarthProps {
  width?: number
  height?: number
  className?: string
}

export default function RotatingEarth({ width = 800, height = 600, className = "" }: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    // Set up responsive dimensions
    const containerWidth = Math.min(width, 400)
    const containerHeight = Math.min(height, 400)
    const radius = Math.min(containerWidth, containerHeight) / 2.2

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    context.scale(dpr, dpr)

    const centerX = containerWidth / 2
    const centerY = containerHeight / 2

    const render = () => {
      // Clear canvas
      context.clearRect(0, 0, containerWidth, containerHeight)

      // Draw ocean (globe background)
      context.beginPath()
      context.arc(centerX, centerY, radius, 0, 2 * Math.PI)
      context.fillStyle = "#1a1a1a"
      context.fill()
      context.strokeStyle = "#333"
      context.lineWidth = 2
      context.stroke()

      // Draw simple continents as shapes
      context.save()
      context.translate(centerX, centerY)
      context.rotate((rotation * Math.PI) / 180)

      // Draw simplified continent shapes
      const continents = [
        // North America
        { x: -radius * 0.6, y: -radius * 0.3, width: radius * 0.4, height: radius * 0.5 },
        // South America
        { x: -radius * 0.5, y: radius * 0.1, width: radius * 0.3, height: radius * 0.4 },
        // Europe/Africa
        { x: -radius * 0.1, y: -radius * 0.2, width: radius * 0.3, height: radius * 0.6 },
        // Asia
        { x: radius * 0.2, y: -radius * 0.4, width: radius * 0.4, height: radius * 0.5 },
        // Australia
        { x: radius * 0.4, y: radius * 0.3, width: radius * 0.2, height: radius * 0.15 }
      ]

      context.fillStyle = "#4a5568"
      continents.forEach(continent => {
        context.fillRect(continent.x, continent.y, continent.width, continent.height)
      })

      // Draw grid lines
      context.strokeStyle = "#2d3748"
      context.lineWidth = 1
      context.globalAlpha = 0.3

      // Vertical lines
      for (let i = -2; i <= 2; i++) {
        context.beginPath()
        context.moveTo(i * (radius / 3), -radius)
        context.lineTo(i * (radius / 3), radius)
        context.stroke()
      }

      // Horizontal lines
      for (let i = -2; i <= 2; i++) {
        context.beginPath()
        context.moveTo(-radius, i * (radius / 3))
        context.lineTo(radius, i * (radius / 3))
        context.stroke()
      }

      context.globalAlpha = 1
      context.restore()
    }

    render()

    // Auto-rotation
    const rotationTimer = setInterval(() => {
      setRotation(prev => (prev + 0.5) % 360)
    }, 50)

    return () => {
      clearInterval(rotationTimer)
    }
  }, [width, height, rotation])

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-2xl bg-gray-900"
        style={{ maxWidth: "100%", height: "auto" }}
      />
      <div className="absolute bottom-4 left-4 text-xs text-gray-400 px-2 py-1 rounded-md bg-gray-800/80">
        Interactive Globe
      </div>
    </div>
  )
}
