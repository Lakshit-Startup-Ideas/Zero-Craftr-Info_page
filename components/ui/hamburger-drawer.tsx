"use client"

import { useState, useEffect } from "react"

export function HamburgerDrawer() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const menuItems = ["Home", "Platform", "Features", "Roadmap", "Contact"]

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col gap-1.5 bg-none border-none cursor-pointer p-2"
        aria-label="Toggle menu"
      >
        <span
          className={`h-0.5 w-7 bg-slate-900 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
        />
        <span className={`h-0.5 w-7 bg-slate-900 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
        <span
          className={`h-0.5 w-7 bg-slate-900 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
        />
      </button>

      {/* Backdrop */}
      {isOpen && <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-screen w-80 bg-white z-40 transition-transform duration-300 ease-out shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 left-6 text-slate-900 hover:text-slate-700 transition-colors p-2"
          aria-label="Close menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Menu Items */}
        <nav className="pt-20 px-8">
          <ul className="space-y-8">
            {menuItems.map((item, index) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-2xl font-semibold text-slate-900 hover:text-teal-600 transition-colors cursor-pointer block"
                  onClick={() => setIsOpen(false)}
                  style={{
                    animation: isOpen ? `slideInDrawer 0.4s ease-out ${index * 0.08}s forwards` : "none",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <style jsx>{`
        @keyframes slideInDrawer {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  )
}
