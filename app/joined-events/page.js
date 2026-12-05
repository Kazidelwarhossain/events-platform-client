"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PrivateRoute from "../../components/PrivateRoute";
import { authClient } from "../../lib/auth-client";
import { apiFetch } from "../../lib/api";

export default function JoinedEventsPage() {
  const { data: session } = authClient.useSession();
  const email = session?.user?.email;
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!email) return;
    apiFetch(`/joined-events?email=${encodeURIComponent(email)}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [email]);

  return (
    <PrivateRoute>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">Joined Events</h1>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-80 w-full"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <p className="text-center opacity-70">You haven&apos;t joined any events yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <div key={e._id} className="card bg-base-100 shadow-md h-full">
                <figure>
                  <img src={e.thumbnail} alt={e.title} className="h-48 w-full object-cover" />
                </figure>
                <div className="card-body">
                  <span className="badge badge-primary">{e.eventType}</span>
                  <h3 className="card-title">{e.title}</h3>
                  <p className="text-sm opacity-70">📍 {e.location}</p>
                  <p className="text-sm opacity-70">📅 {e.eventDate}</p>
                  <div className="card-actions mt-auto pt-3">
                    <Link href={`/events/${e.eventId}`} className="btn btn-primary w-full">
                      View Event
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </PrivateRoute>
  );
}