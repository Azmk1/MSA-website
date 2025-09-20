"use client";
import Link from "next/link";
import { events } from "@/lib/data";
import EventCard from "@/components/EventCard";
import RotatingHeroWords from "@/components/RotatingHeroWords";

export default function GuestLanding() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start pt-28 px-6 bg-black relative">
      {/* glowing background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-slate-950 to-black" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-[60vh] w-[100vw] -translate-x-1/2 bg-emerald-500/20 blur-3xl rounded-full" />

      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          <RotatingHeroWords
            words={["Brotherhood", "Sisterhood", "Study Together", "Pray Together"]}
            intervalMs={3000}  // was 2400 → stays on each word longer
            fadeMs={1000}       // was 500 → slower, smoother cross-fade
          />
        </h1>


        <p className="mt-6 text-lg text-slate-300">
          Haven’t made an account yet? <br /> What are you waiting for?!
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/signup"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-green-600 text-black font-semibold shadow-lg hover:scale-105 hover:shadow-emerald-400/50 transition-all"
            aria-label="Sign up"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 rounded-full border border-emerald-400/60 text-emerald-300 font-semibold hover:bg-emerald-400/10 hover:shadow-[0_0_12px_rgba(16,185,129,0.5)] transition-all"
            aria-label="Log in"
          >
            Log In
          </Link>
        </div>
      </section>

      {/* Community Events */}
      <section className="max-w-5xl w-full mx-auto">
        <h2 className="text-2xl font-bold text-center text-emerald-300 mb-6">
          Community Events — Everyone’s Welcome
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            href="/events"
            className="px-6 py-2 rounded-full border border-emerald-400/60 text-emerald-300 text-sm font-semibold hover:bg-emerald-400/10 hover:shadow-[0_0_10px_rgba(16,185,129,0.4)] transition-all"
          >
            See All Events →
          </Link>
        </div>
      </section>
    </main>
  );
}
