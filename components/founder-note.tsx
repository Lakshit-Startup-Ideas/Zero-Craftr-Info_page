"use client"

import { PopupCard } from "./popup-card"

export function FounderNote() {
  return (
    <div className="text-center py-4">
      <PopupCard triggerText="👋 Meet the Founder" title="About Lakshit Mathur" variant="secondary">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-4xl shadow-lg">
              👨‍💼
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary mb-2">Lakshit Mathur</h3>
            <p className="text-sm text-gray-600">Founder & CEO, ZeroCraftr</p>
          </div>

          <div className="space-y-3 text-sm text-gray-600 border-t border-gray-200 pt-4">
            <div>
              <p className="font-semibold text-primary mb-1">Mission</p>
              <p>Make sustainability intelligence accessible and affordable for every manufacturer.</p>
            </div>
            <div>
              <p className="font-semibold text-primary mb-1">Vision</p>
              <p>Empower SMEs to compete with enterprise-scale sustainability practices through AI and IoT.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <a
              href="mailto:zerocraftr2025@gmail.com"
              className="inline-block px-4 py-2 bg-secondary text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </PopupCard>
    </div>
  )
}
