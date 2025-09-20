import { Calendar, MapPin } from "lucide-react"; // install lucide-react if not yet: `npm i lucide-react`

type Event = {
  id: string;
  title: string;
  description: string;
  location: string;
  startsAt: string;
};

export default function EventCard({ event }: { event: Event }) {
  return (
    <div
      className="group relative flex flex-col rounded-2xl border border-white/10 
      bg-white/5 p-6 shadow-lg backdrop-blur-md transition-all duration-300 
      hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
    >
      {/* Gradient glow overlay on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 
        transition-opacity duration-300 group-hover:opacity-20 
        bg-gradient-to-r from-emerald-400 via-indigo-500 to-purple-500 blur-xl"
      />

      <h2
        className="relative z-10 mb-2 text-xl font-bold tracking-tight 
        bg-gradient-to-r from-emerald-300 via-white to-indigo-400 bg-clip-text text-transparent"
      >
        {event.title}
      </h2>

      <p className="relative z-10 mb-4 text-sm text-slate-300">
        {event.description}
      </p>

      {/* Location */}
      <div className="relative z-10 mb-2 flex items-center gap-2 text-sm text-slate-400">
        <MapPin className="h-4 w-4 text-emerald-300" />
        <span>{event.location}</span>
      </div>

      {/* Date/time pill */}
      <div className="relative z-10 mt-auto inline-flex items-center gap-2 rounded-full 
        border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-200 
        backdrop-blur-sm group-hover:border-emerald-300/40 group-hover:text-emerald-200"
      >
        <Calendar className="h-3.5 w-3.5" />
        {new Date(event.startsAt).toLocaleString()}
      </div>
    </div>
  );
}
