import Link from "next/link";

export default function EventCard({ event }) {
  return (
    <div className="card bg-base-100 shadow-md h-full">
      <figure>
        <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
      </figure>
      <div className="card-body flex flex-col">
        <span className="badge badge-primary">{event.eventType}</span>
        <h3 className="card-title">{event.title}</h3>
        <p className="text-sm opacity-70">📍 {event.location}</p>
        <p className="text-sm opacity-70">📅 {event.eventDate}</p>
        <div className="card-actions mt-auto pt-3">
          <Link href={`/events/${event._id}`} className="btn btn-primary w-full">
            View Event
          </Link>
        </div>
      </div>
    </div>
  );
}