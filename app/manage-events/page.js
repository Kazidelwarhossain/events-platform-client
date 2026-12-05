"use client";
import { useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import PrivateRoute from "../../components/PrivateRoute";
import { authClient } from "../../lib/auth-client";
import { apiFetch } from "../../lib/api";

const types = ["Cleanup", "Plantation", "Donation", "Winter Clothes", "Food Drive", "Health Camp"];

export default function ManageEventsPage() {
  const { data: session } = authClient.useSession();
  const email = session?.user?.email;
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    setToday(d.toISOString().split("T")[0]);
  }, []);

  const load = useCallback(async () => {
    if (!email) return;
    try {
      const res = await apiFetch(`/my-events?email=${encodeURIComponent(email)}`);
      const data = res.ok ? await res.json() : [];
      setEvents(Array.isArray(data) ? data : []);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, [email]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this event?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });
    if (!result.isConfirmed) return;

    const res = await apiFetch(`/events/${id}?email=${encodeURIComponent(email)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Event deleted");
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } else {
      toast.error("Could not delete event");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const f = e.target;
    const body = {
      email,
      title: f.title.value.trim(),
      description: f.description.value.trim(),
      eventType: f.eventType.value,
      thumbnail: f.thumbnail.value.trim(),
      location: f.location.value.trim(),
      eventDate: f.eventDate.value,
    };

    if (body.title.length < 5) return toast.error("Title must be at least 5 characters");
    if (body.description.length < 20) return toast.error("Description must be at least 20 characters");
    if (body.eventDate < today) return toast.error("Event date must be in the future");

    const res = await apiFetch(`/events/${editing._id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (res.ok) {
      toast.success("Event updated");
      setEditing(null);
      load();
    } else {
      toast.error(data.message || "Update failed");
    }
  };

  return (
    <PrivateRoute>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">Manage Events</h1>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-80 w-full"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <p className="text-center opacity-70">You haven&apos;t created any events yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => (
              <div key={ev._id} className="card bg-base-100 shadow-md h-full">
                <figure>
                  <img src={ev.thumbnail} alt={ev.title} className="h-48 w-full object-cover" />
                </figure>
                <div className="card-body">
                  <span className="badge badge-primary">{ev.eventType}</span>
                  <h3 className="card-title">{ev.title}</h3>
                  <p className="text-sm opacity-70">📍 {ev.location}</p>
                  <p className="text-sm opacity-70">📅 {ev.eventDate}</p>
                  <div className="card-actions mt-auto pt-3 grid grid-cols-2 gap-2">
                    <button onClick={() => setEditing(ev)} className="btn btn-primary">Update</button>
                    <button onClick={() => handleDelete(ev._id)} className="btn btn-error">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {editing && (
          <div className="modal modal-open">
            <div className="modal-box max-w-xl">
              <h3 className="font-bold text-2xl text-primary mb-4">Update Event</h3>
              <form onSubmit={handleUpdate} className="flex flex-col gap-3">
                <input name="title" defaultValue={editing.title} required className="input input-bordered w-full" />
                <textarea name="description" defaultValue={editing.description} required rows={4} className="textarea textarea-bordered w-full" />
                <select name="eventType" defaultValue={editing.eventType} className="select select-bordered w-full">
                  {types.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <input name="thumbnail" type="url" defaultValue={editing.thumbnail} required className="input input-bordered w-full" />
                <input name="location" defaultValue={editing.location} required className="input input-bordered w-full" />
                <input name="eventDate" type="date" defaultValue={editing.eventDate} min={today} required className="input input-bordered w-full" />
                <div className="modal-action">
                  <button type="button" onClick={() => setEditing(null)} className="btn">Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </section>
    </PrivateRoute>
  );
}