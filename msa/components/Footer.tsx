export default function Footer() {
  return (
    <footer className="relative w-full mt-20">
      {/* glass/gradient backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-slate-900/30 to-transparent backdrop-blur-xl" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2">
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-emerald-300 to-indigo-400 bg-clip-text text-transparent">
            Queens College MSA
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Empowering students, building community, and fostering growth.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(16,185,129,0.6)]" />
            Campus Organization · Est. 1967
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            {[
              { href: "/", label: "Home" },
              { href: "/events", label: "Events" },
              { href: "/posts", label: "Posts" },
              { href: "/dashboard", label: "Dashboard" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-1 py-0.5 transition-all hover:text-emerald-300 hover:shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Student Union Hall, Queens College, NY</li>
            <li>
              <a
                href="mailto:info@qcmsa.org"
                className="transition-colors hover:text-emerald-300"
              >
                info@qcmsa.org
              </a>
            </li>
            <li className="pt-2">
              <div className="flex items-center gap-4">
                {[
                  {
                    label: "Instagram",
                    href: "#",
                    path: "M7.5 2A5.5 5.5 0 0 0 2 7.5v5A5.5 5.5 0 0 0 7.5 18h5a5.5 5.5 0 0 0 5.5-5.5v-5A5.5 5.5 0 0 0 12.5 2h-5zm0 1.5h5A4 4 0 0 1 16.5 7.5v5a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-5A4 4 0 0 1 7.5 3.5zm7.25 2.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5zM10 6.5A3.5 3.5 0 1 0 10 13.5a3.5 3.5 0 0 0 0-7zm0 1.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
                  },
                  {
                    label: "Twitter",
                    href: "#",
                    path: "M17.316 6.246c.008.176.008.353.008.53 0 5.39-4.104 11.61-11.61 11.61-2.307 0-4.454-.676-6.263-1.84.32.037.638.053.966.053 1.917 0 3.683-.652 5.09-1.75a4.09 4.09 0 0 1-3.82-2.84c.25.037.5.06.76.06.37 0 .73-.05 1.07-.14a4.09 4.09 0 0 1-3.28-4.01v-.05c.55.3 1.18.48 1.85.5a4.09 4.09 0 0 1-1.82-3.41c0-.75.2-1.45.54-2.05a11.6 11.6 0 0 0 8.42 4.27c-.07-.3-.1-.62-.1-.94a4.09 4.09 0 0 1 7.08-3.73 8.18 8.18 0 0 0 2.59-.99 4.09 4.09 0 0 1-1.8 2.26 8.18 8.18 0 0 0 2.35-.64 8.8 8.8 0 0 1-2.05 2.12z",
                  },
                  {
                    label: "Facebook",
                    href: "#",
                    path: "M17 2.1c-4.9 0-8.9 4-8.9 8.9 0 4.4 3.2 8.1 7.4 8.8v-6.2h-2.2v-2.6h2.2v-2c0-2.2 1.3-3.4 3.3-3.4.9 0 1.7.1 1.9.1v2.2h-1.3c-1 0-1.2.5-1.2 1.2v1.9h2.4l-.3 2.6h-2.1v6.2c4.2-.7 7.4-4.4 7.4-8.8 0-4.9-4-8.9-8.9-8.9z",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-slate-400 transition-all hover:text-emerald-300 hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider + copyright */}
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Queens College MSA. All rights reserved.
      </div>
    </footer>
  );
}
