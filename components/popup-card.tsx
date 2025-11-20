"use client"

import { useState, type ReactNode } from "react"

interface PopupCardProps {
  triggerText: string
  title: string
  children: ReactNode
  variant?: "primary" | "secondary"
}

export function PopupCard({ triggerText, title, children, variant = "primary" }: PopupCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
          variant === "primary" ? "bg-primary text-white hover:opacity-90" : "bg-secondary text-white hover:opacity-90"
        }`}
      >
        {triggerText}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-primary">{title}</h2>
                <button onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-primary transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6">{children}</div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
