"use client"

import { useEffect, useRef } from "react"

export function FallbackGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width
      canvas.height = height
    }
    
    resize()
    window.addEventListener('resize', resize)

    // Draw a simple globe
    const drawGlobe = () => {
      if (!ctx || !canvas) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw globe
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const radius = Math.min(centerX, centerY) * 0.8

      // Draw globe background
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius
      )
      gradient.addColorStop(0, '#10b981') // green-500 at center
      gradient.addColorStop(0.7, '#047857') // green-700
      gradient.addColorStop(1, '#064e3b') // green-800
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
      ctx.fillStyle = gradient
      ctx.fill()

      // Draw grid lines (latitude)
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1;
      
      for (let i = 1; i <= 8; i++) {
        const latRadius = (radius / 8) * i;
        ctx.beginPath();
        ctx.arc(centerX, centerY, latRadius, 0, 2 * Math.PI);
        ctx.stroke();
      }

      // Draw longitude lines
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
          centerX + radius * Math.cos(angle),
          centerY + radius * Math.sin(angle)
        );
        ctx.stroke();
      }

      // Draw markers
      const markers = [
        { lat: 19.076, lng: 72.8777 }, // Mumbai
        { lat: 40.7128, lng: -74.006 }, // New York
        { lat: 51.5074, lng: -0.1278 }, // London
        { lat: 35.6762, lng: 139.6503 }, // Tokyo
        { lat: -33.8688, lng: 151.2093 }, // Sydney
        { lat: -23.5505, lng: -46.6333 }, // São Paulo
        { lat: 30.0444, lng: 31.2357 } // Cairo
      ]

      markers.forEach(marker => {
        // Convert lat/lng to x,y on sphere
        const phi = (90 - marker.lat) * (Math.PI / 180)
        const theta = (marker.lng + 180) * (Math.PI / 180)
        
        const x = -radius * Math.sin(phi) * Math.cos(theta)
        const y = radius * Math.cos(phi)
        
        // Draw marker
        ctx.beginPath();
        ctx.arc(centerX + x * 0.5, centerY - y * 0.5, 5, 0, 2 * Math.PI);
        ctx.fillStyle = '#34d399' // green marker color
        ctx.fill();
        
        // Glow effect
        ctx.beginPath();
        ctx.arc(centerX + x * 0.5, centerY - y * 0.5, 8, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.3)';
        ctx.fill();
      })

      // Make canvas visible
      canvas.style.opacity = '1'
    }

    // Add rotation animation
    let rotation = 0;
    const speed = 0.005;
    
    // Animation
    let animationFrame: number
    const animate = () => {
      rotation += speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGlobe();
      animationFrame = requestAnimationFrame(animate);
    }
    
    animate()

    // Cleanup
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        style={{ 
          width: '100%', 
          height: '100%', 
          opacity: 0,
          transition: 'opacity 1s ease'
        }}
      />
    </div>
  )
}
