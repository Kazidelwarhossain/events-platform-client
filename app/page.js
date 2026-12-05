import Banner from "../components/Banner";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Newsletter from "../components/Newsletter";
import EventCard from "../components/EventCard";
import SectionTitle from "../components/SectionTitle";

async function getEvents() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events?limit=6`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const events = await getEvents();

  return (
    <>
      <Banner />
      <Features />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionTitle title="Upcoming Events" subtitle="Join an event near you and make a difference." />
        {events.length === 0 ? (
          <p className="text-center opacity-70">No upcoming events yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </section>

      <Gallery />
      <Newsletter />
    </>
  );
}