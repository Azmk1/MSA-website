import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-3 flex items-center justify-center fixed top-0 left-0 z-50
      bg-gradient-to-r from-slate-900/40 to-slate-800/20 backdrop-blur-xl border-b border-white/10 shadow-lg">
      
      {/* Logo Far Left */}
      <div className="flex items-center gap-2 absolute left-6">
        <Link href="/" aria-label="MSA Home" className="flex items-center gap-2">
          <span className="inline-block w-9 h-9 rounded-full bg-gradient-to-tr from-green-500 to-emerald-300 flex items-center justify-center shadow-md ring-2 ring-emerald-300/50">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="16" cy="16" r="14" stroke="white" strokeWidth="2" fill="none" />
              <path d="M16 8l4 8h-8l4-8zm0 16l-4-8h8l-4 8z" fill="white" />
            </svg>
          </span>
          <span className="text-2xl font-bold bg-gradient-to-r from-emerald-300 to-green-500 bg-clip-text text-transparent hidden sm:inline">
            MSA
          </span>
        </Link>
      </div>

      {/* Nav Items in One Big Glass Pill */}
      <div className="hidden md:flex items-center justify-center px-3 py-1 rounded-full 
        bg-white/10 backdrop-blur-lg border border-white/20 shadow-md gap-1">
        {[
          { href: "/", label: "Home" },
          { href: "/events", label: "Events" },
          { href: "/posts", label: "Posts" },
          { href: "/dashboard", label: "Dashboard" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-5 py-2 rounded-full text-white font-medium border border-white/20 
              transition-all duration-200 hover:border-emerald-400 hover:text-emerald-300 
              hover:shadow-[0_0_12px_2px_rgba(16,185,129,0.6)]"
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Login Button Far Right */}
      <div className="hidden md:flex absolute right-6">
        <Link
          href="/login"
          className="px-5 py-2 rounded-full border border-white/20 bg-gradient-to-r from-emerald-400 to-green-600 
          text-black font-semibold shadow-md hover:border-emerald-400 hover:shadow-[0_0_12px_2px_rgba(16,185,129,0.6)] 
          hover:from-green-500 hover:to-emerald-500 hover:text-white transition-all duration-200"
        >
          Login
        </Link>
      </div>

      {/* Mobile menu button */}
      <div className="md:hidden absolute right-6">
        <span className="material-symbols-outlined text-3xl cursor-pointer text-emerald-300">
          menu
        </span>
      </div>
    </nav>
  );
}
