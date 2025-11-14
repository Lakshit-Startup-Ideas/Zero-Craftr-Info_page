export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-slate-900 to-green-600 rounded-full flex items-center justify-center">
            <span className="text-white font-extrabold text-sm">ZC</span>
          </div>
          <span className="font-extrabold text-xl text-slate-900">ZeroCraftr</span>
        </div>
        <button className="px-6 py-3 bg-slate-900 text-white rounded-[12px] font-semibold hover:opacity-90 transition-all text-sm">Join Early Access</button>
      </div>
    </nav>
  )
}
