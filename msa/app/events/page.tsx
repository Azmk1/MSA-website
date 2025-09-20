import { events } from '../../lib/data';
import EventCard from '../../components/EventCard';

export default function EventsPage() {
  return (
    <section className="max-w-3xl mx-auto p-8 mt-8 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold text-gradient bg-gradient-to-r from-[#2C2850] to-[#635CB6] bg-clip-text text-transparent mb-6">Upcoming Events</h1>
      <div>
        {events.length === 0 ? (
          <div className="text-gray-200 text-center">No events yet. Stay tuned!</div>
        ) : (
          events.map(event => <EventCard key={event.id} event={event} />)
        )}
      </div>
    </section>
  );
}
