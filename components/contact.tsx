"use client"

import { PopupCard } from "./popup-card"

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-surface rounded-2xl p-12 shadow-lg overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="2" fill="#0A1A2F" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>

          <div className="relative z-10 text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black text-primary">Get in Touch</h2>

            <div className="space-y-6">
              <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:scale-105 transition-all">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-gray-600 font-medium">Email</p>
                </div>
                <a
                  href="mailto:zerocraftr2025@gmail.com"
                  className="text-xl font-bold text-primary hover:text-secondary transition-colors"
                >
                  zerocraftr2025@gmail.com
                </a>
              </div>

              <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:scale-105 transition-all">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-gray-600 font-medium">Founder</p>
                </div>
                <p className="text-xl font-bold text-primary">Lakshit Mathur</p>
              </div>
            </div>

            <PopupCard triggerText="Join Early Access" title="Get Early Access to ZeroCraftr" variant="primary">
              <div className="space-y-4">
                <p className="text-gray-600">
                  Be part of the sustainable manufacturing revolution. Join our early access program and help shape the
                  future.
                </p>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <input
                  type="text"
                  placeholder="Your company name"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-all">
                  Get Early Access
                </button>
              </div>
            </PopupCard>
          </div>
        </div>
      </div>
    </section>
  )
}
