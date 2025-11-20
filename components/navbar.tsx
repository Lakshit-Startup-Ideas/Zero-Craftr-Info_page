"use client"

import { HamburgerDrawer } from "@/components/ui/hamburger-drawer"

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white z-40 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-slate-900 to-teal-600 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">Z</span>
          </div>
          <span className="font-extrabold text-xl text-slate-900">ZeroCraftr</span>
        </div>

        <HamburgerDrawer />
      </div>
    </nav>
  )
}
