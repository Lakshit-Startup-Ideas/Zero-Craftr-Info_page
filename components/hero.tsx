"use client"

import { useRef, useState, useEffect } from "react"
import { TiltCard } from "@/components/ui/tilt-card"
import { PopupCard } from "./popup-card"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [heroOffset, setHeroOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / 50
      const y = (e.clientY - rect.top - rect.height / 2) / 50

      setHeroOffset({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const features = ["Real-time Carbon Tracking", "AI-Powered Insights", "Waste Optimization"]

  return (
    <section
      ref={containerRef}
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden"
      id="home"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-900 rounded-full opacity-5 blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-600 rounded-full opacity-5 blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side */}
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-black leading-tight text-slate-900 tracking-tight">
            AI and IoT Platform for Sustainable, Profitable Manufacturing
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
            ZeroCraftr helps small and medium-sized manufacturers track carbon emissions, energy usage, and waste output
            with real-time IoT sensors and advanced AI automation.
          </p>

          {/* Feature checklist */}
          <div className="space-y-3 py-4">
            {features.map((feature, i) => (
              <div
                key={feature}
                className="flex items-center gap-3 animate-slide-in-left"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-slate-900 font-semibold">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer">
              Explore the Platform
            </button>
            <PopupCard triggerText="Join Early Access" title="Get Early Access" variant="secondary">
              <div className="space-y-4">
                <p className="text-gray-600">Be part of the manufacturing revolution. Join us today.</p>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all">
                  Join Now
                </button>
              </div>
            </PopupCard>
          </div>
        </div>

        <TiltCard className="relative h-96 lg:h-full">
          <div
            className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden"
            style={{
              transform: `translate(${heroOffset.x * 2}px, ${heroOffset.y * 2}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            {/* Dashboard SVG Mockup */}
            <svg className="w-full h-full p-8" viewBox="0 0 400 300" fill="none">
              <rect width="400" height="300" fill="#1e293b" />

              {/* Header */}
              <rect x="20" y="20" width="360" height="40" fill="#334155" rx="8" />
              <circle cx="40" cy="40" r="6" fill="#7ec67e" />
              <text x="60" y="45" fill="#e2e8f0" fontSize="12" fontWeight="bold">
                ZeroCraftr Dashboard
              </text>

              {/* Charts */}
              <g>
                {/* Chart 1 - Carbon Emissions */}
                <rect x="20" y="80" width="160" height="100" fill="#0f172a" rx="8" />
                <text x="30" y="100" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  Carbon Emissions
                </text>
                <line x1="30" y1="120" x2="30" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="50" y1="130" x2="50" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="70" y1="110" x2="70" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="90" y1="140" x2="90" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="110" y1="125" x2="110" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="130" y1="115" x2="130" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="150" y1="135" x2="150" y2="160" stroke="#7ec67e" strokeWidth="2" />
                <line x1="170" y1="120" x2="170" y2="160" stroke="#7ec67e" strokeWidth="2" />

                {/* Chart 2 - Energy Usage */}
                <rect x="220" y="80" width="160" height="100" fill="#0f172a" rx="8" />
                <text x="230" y="100" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  Energy Usage
                </text>
                <circle cx="260" cy="120" r="25" fill="none" stroke="#1e8c9a" strokeWidth="3" />
                <circle cx="260" cy="120" r="15" fill="none" stroke="#7ec67e" strokeWidth="2" />
                <text x="250" y="125" fill="#e2e8f0" fontSize="14" fontWeight="bold">
                  68%
                </text>

                {/* Stats */}
                <rect x="20" y="200" width="160" height="70" fill="#0f172a" rx="8" />
                <text x="30" y="220" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  CO2 Reduction
                </text>
                <text x="30" y="245" fill="#7ec67e" fontSize="18" fontWeight="bold">
                  -32%
                </text>
                <text x="30" y="260" fill="#64748b" fontSize="9">
                  This month
                </text>

                {/* Stats 2 */}
                <rect x="220" y="200" width="160" height="70" fill="#0f172a" rx="8" />
                <text x="230" y="220" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  Waste Saved
                </text>
                <text x="230" y="245" fill="#1e8c9a" fontSize="18" fontWeight="bold">
                  2.4T
                </text>
                <text x="230" y="260" fill="#64748b" fontSize="9">
                  This quarter
                </text>
              </g>
            </svg>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}
