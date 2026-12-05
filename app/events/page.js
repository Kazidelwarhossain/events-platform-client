import EventCard from "../../components/EventCard";
import SectionTitle from "../../components/SectionTitle";

async function getEvents() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionTitle title="Upcoming Events" subtitle="Find a community service event and join in." />
      {events.length === 0 ? (
        <p className="text-center opacity-70">No upcoming events right now.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}