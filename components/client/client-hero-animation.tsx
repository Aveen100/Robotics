"use client"

import { useEffect, useRef } from "react"

export default function ClientHeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Particle class - simplified
    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 1 // Reduced size
        this.speedX = (Math.random() - 0.5) * 0.5 // Reduced speed
        this.speedY = (Math.random() - 0.5) * 0.5 // Reduced speed

        // Simplified color - no random generation
        this.color = "rgba(0, 150, 255, 0.5)"
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width) this.x = 0
        else if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        else if (this.y < 0) this.y = canvas.height
      }

      draw() {
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Create particles - reduced count
    const particlesArray: Particle[] = []
    const numberOfParticles = 50 // Significantly reduced from 150

    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle())
    }

    // Animation loop - optimized
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections - only for particles that are close
      for (let i = 0; i < particlesArray.length; i++) {
        for (let j = i + 1; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x
          const dy = particlesArray[i].y - particlesArray[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 80) {
            // Reduced distance check
            const opacity = 1 - distance / 80
            ctx.strokeStyle = `rgba(0, 150, 255, ${opacity * 0.2})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y)
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y)
            ctx.stroke()
          }
        }
      }

      // Update and draw particles
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update()
        particlesArray[i].draw()
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
    }
  }, [])

  return (
    <div className="w-full h-[400px] md:h-[500px] relative">
      <canvas ref={canvasRef} className="w-full h-full" style={{ background: "transparent" }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/30">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-blue-500/30 flex items-center justify-center border border-blue-500/30">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-blue-500/50"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
