export default function ResponsiveBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Base gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-950 to-black" />

      {/* Aurora sweep (masked blurred band) */}
      <div
        className="
          absolute -top-24 left-1/2 h-[60vh] w-[120vw] -translate-x-1/2
          rounded-[999px] blur-3xl opacity-40
          bg-[conic-gradient(at_30%_50%,#7c6cf0_0deg,#30e39e_120deg,#6ee7b7_240deg,#7c6cf0_360deg)]
          motion-safe:animate-[drift_18s_ease-in-out_infinite]
          md:opacity-50 md:h-[70vh]
        "
        style={{ maskImage: "radial-gradient(60% 50% at 50% 50%, black 60%, transparent 100%)" }}
      />

      {/* Floating blobs */}
      <div className="absolute top-10 -left-10 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl motion-safe:animate-[float-slow_16s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-4rem] right-[-3rem] h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl motion-safe:animate-[float-slow_20s_ease-in-out_infinite]" />

      {/* Subtle grain */}
      <div className="bg-grain absolute inset-0" />

      {/* Mobile intensity trim */}
      <div className="absolute inset-0 bg-black/0 md:bg-transparent" />
    </div>
  );
}
