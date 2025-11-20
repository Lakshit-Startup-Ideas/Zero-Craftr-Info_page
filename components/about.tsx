"use client"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-in-left">
          <svg viewBox="0 0 300 300" className="w-full h-auto drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="180" width="220" height="100" fill="#0A1A2F" opacity="0.1" rx="8" />
            <polygon points="60,180 60,140 80,120 80,180" fill="#0A1A2F" />
            <polygon points="130,180 130,100 150,80 150,180" fill="#0A1A2F" />
            <polygon points="200,180 200,130 220,110 220,180" fill="#0A1A2F" />

            <circle cx="70" cy="130" r="6" fill="#1E8C9A" />
            <circle cx="140" cy="70" r="6" fill="#1E8C9A" />
            <circle cx="210" cy="120" r="6" fill="#1E8C9A" />

            <line x1="70" y1="130" x2="140" y2="70" stroke="#7EC67E" strokeWidth="2" />
            <line x1="140" y1="70" x2="210" y2="120" stroke="#7EC67E" strokeWidth="2" />

            <circle cx="150" cy="60" r="25" fill="#7EC67E" opacity="0.2" />
            <circle cx="150" cy="60" r="20" fill="none" stroke="#7EC67E" strokeWidth="2" />
            <text x="145" y="67" fontFamily="Inter" fontSize="20" fill="#7EC67E">
              🧠
            </text>
          </svg>
        </div>

        <div className="space-y-6 animate-slide-in-right">
          <h2 className="text-4xl lg:text-5xl font-black text-primary">
            A Unified Platform to Measure, Optimize, and Automate Sustainability
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            ZeroCraftr combines IoT sensor networks with an AI forecasting and optimization engine to give manufacturers
            a single place to analyze emissions, energy usage, and waste patterns. The platform is designed specifically
            for SMEs and delivers cost savings and sustainability improvements without requiring technical expertise.
          </p>

          <div className="flex gap-3 flex-wrap pt-4">
            {["Real-time Monitoring", "AI-Powered Insights", "Cost Savings"].map((tag) => (
              <span
                key={tag}
                className="bg-white px-4 py-2 rounded-lg font-medium text-primary border border-gray-200 shadow-sm hover:shadow-md transition-all"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
