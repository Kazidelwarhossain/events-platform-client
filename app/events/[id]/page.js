import { notFound } from "next/navigation";
import JoinButton from "../../../components/JoinButton";

async function getEvent(id) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) notFound();

  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <img
        src={event.thumbnail}
        alt={event.title}
        className="w-full h-64 md:h-96 object-cover rounded-2xl"
      />
      <div className="mt-6">
        <span className="badge badge-primary">{event.eventType}</span>
        <h1 className="text-3xl md:text-4xl font-bold text-primary mt-3">{event.title}</h1>
        <div className="mt-4 space-y-1 opacity-80">
          <p>📍 {event.location}</p>
          <p>📅 {event.eventDate}</p>
          <p>👤 Organised by {event.creatorEmail}</p>
        </div>
        <p className="mt-6 leading-relaxed">{event.description}</p>
        <div className="mt-8">
          <JoinButton eventId={event._id} />
        </div>
      </div>
    </section>
  );
}