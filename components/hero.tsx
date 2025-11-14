export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="section-title text-5xl lg:text-6xl leading-tight">
            AI and IoT Platform for Sustainable, Profitable Manufacturing
          </h1>
          <p className="section-subtitle text-lg">
            ZeroCraftr helps small and medium-sized manufacturers track carbon emissions, energy usage, and waste output with real-time IoT sensors and advanced AI automation.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 bg-slate-900 text-white rounded-[12px] font-semibold hover:opacity-90 transition-all">Explore the Platform</button>
            <button className="px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 rounded-[12px] font-semibold hover:bg-gray-100 transition-all">Join Early Access</button>
          </div>
        </div>
        <div className="relative h-96 lg:h-full">
          <svg viewBox="0 0 400 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#1E8C9A', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#7EC67E', stopOpacity: 1}} />
              </linearGradient>
            </defs>
            
            {/* Dashboard background */}
            <rect x="20" y="20" width="360" height="460" fill="#F3F4F6" rx="16" strokeWidth="2" stroke="#0A1A2F" />
            
            {/* Header bar */}
            <rect x="20" y="20" width="360" height="50" fill="#0A1A2F" rx="16" />
            <text x="40" y="52" fontFamily="Inter" fontSize="16" fontWeight="bold" fill="white">Real-time Dashboard</text>
            
            {/* Carbon emission indicator */}
            <circle cx="80" cy="120" r="35" fill="#1E8C9A" opacity="0.1" />
            <circle cx="80" cy="120" r="30" fill="none" stroke="#1E8C9A" strokeWidth="2" />
            <text x="65" y="125" fontFamily="Inter" fontSize="20" fontWeight="bold" fill="#1E8C9A">CO₂</text>
            <text x="40" y="170" fontFamily="Inter" fontSize="12" fill="#555A60">Carbon Emissions</text>
            <text x="50" y="185" fontFamily="Inter" fontSize="14" fontWeight="bold" fill="#0A0A0A">2,340 kg</text>
            
            {/* Energy usage graph */}
            <rect x="140" y="100" width="200" height="100" fill="white" rx="8" strokeWidth="1" stroke="#E5E7EB" />
            <text x="150" y="120" fontFamily="Inter" fontSize="12" fontWeight="bold" fill="#0A0A0A">Energy Usage</text>
            <polyline points="155,180 175,160 195,150 215,165 235,145 255,155 275,130" fill="none" stroke="#7EC67E" strokeWidth="2" strokeLinecap="round" />
            
            {/* Waste volume analytics */}
            <rect x="20" y="220" width="320" height="80" fill="white" rx="8" strokeWidth="1" stroke="#E5E7EB" />
            <text x="30" y="240" fontFamily="Inter" fontSize="12" fontWeight="bold" fill="#0A0A0A">Waste Analytics</text>
            <rect x="30" y="255" width="60" height="30" fill="#1E8C9A" opacity="0.3" rx="4" />
            <text x="40" y="276" fontFamily="Inter" fontSize="11" fill="#0A0A0A">Organic</text>
            <rect x="100" y="255" width="45" height="30" fill="#7EC67E" opacity="0.3" rx="4" />
            <text x="106" y="276" fontFamily="Inter" fontSize="11" fill="#0A0A0A">Metal</text>
            <rect x="155" y="255" width="50" height="30" fill="#FFB84D" opacity="0.3" rx="4" />
            <text x="162" y="276" fontFamily="Inter" fontSize="11" fill="#0A0A0A">Plastic</text>
            <rect x="215" y="255" width="55" height="30" fill="#E63946" opacity="0.3" rx="4" />
            <text x="222" y="276" fontFamily="Inter" fontSize="11" fill="#0A0A0A">Hazard</text>
            
            {/* AI Insight box */}
            <rect x="20" y="320" width="320" height="140" fill="#7EC67E" opacity="0.1" rx="8" strokeWidth="1" stroke="#7EC67E" />
            <text x="30" y="345" fontFamily="Inter" fontSize="12" fontWeight="bold" fill="#0A0A0A">💡 AI Insight of the Day</text>
            <text x="30" y="365" fontFamily="Inter" fontSize="11" fill="#555A60" fontStyle="italic">Peak energy consumption detected</text>
            <text x="30" y="380" fontFamily="Inter" fontSize="11" fill="#555A60" fontStyle="italic">at 14:00-16:00. Shifting production</text>
            <text x="30" y="395" fontFamily="Inter" fontSize="11" fill="#555A60" fontStyle="italic">to off-peak hours could save 12%</text>
            <text x="30" y="410" fontFamily="Inter" fontSize="11" fill="#555A60" fontStyle="italic">on energy costs monthly.</text>
            <rect x="30" y="420" width="120" height="28" fill="#0A1A2F" rx="6" />
            <text x="50" y="440" fontFamily="Inter" fontSize="11" fontWeight="bold" fill="white">Learn More →</text>
          </svg>
        </div>
      </div>
    </section>
  )
}
