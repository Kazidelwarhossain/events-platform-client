"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrivateRoute from "../../components/PrivateRoute";
import { authClient } from "../../lib/auth-client";

const types = ["Cleanup", "Plantation", "Donation", "Winter Clothes", "Food Drive", "Health Camp"];

export default function CreateEventPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    setToday(d.toISOString().split("T")[0]);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    const body = {
      title: f.title.value.trim(),
      description: f.description.value.trim(),
      eventType: f.eventType.value,
      thumbnail: f.thumbnail.value.trim(),
      location: f.location.value.trim(),
      eventDate: f.eventDate.value,
      creatorEmail: session.user.email,
    };

    if (body.title.length < 5) return toast.error("Title must be at least 5 characters");
    if (body.description.length < 20) return toast.error("Description must be at least 20 characters");
    if (!body.eventType) return toast.error("Please select an event type");
    if (body.eventDate < today) return toast.error("Event date must be in the future");

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create event");

      toast.success("Event created successfully!");
      router.push("/events");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PrivateRoute>
      <section className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">Create Event</h1>
        <form onSubmit={handleSubmit} className="card bg-base-100 shadow-xl">
          <div className="card-body gap-3">
            <input name="title" required placeholder="Event title" className="input input-bordered w-full" />
            <textarea name="description" required placeholder="Description" rows={4} className="textarea textarea-bordered w-full" />
            <select name="eventType" required defaultValue="" className="select select-bordered w-full">
              <option value="" disabled>Select event type</option>
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <input name="thumbnail" type="url" required placeholder="Thumbnail image URL" className="input input-bordered w-full" />
            <input name="location" required placeholder="Location (e.g. Konabari, Gazipur)" className="input input-bordered w-full" />
            <input name="eventDate" type="date" required min={today} className="input input-bordered w-full" />
            <button type="submit" disabled={loading} className="btn btn-primary w-full">
              {loading ? "Creating..." : "Create Event"}
            </button>
          </div>
        </form>
      </section>
    </PrivateRoute>
  );
}