"use client";
import toast from "react-hot-toast";
import SectionTitle from "./SectionTitle";

export default function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thanks for subscribing!");
    e.target.reset();
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="Stay in the Loop" subtitle="Get updates about new community events." />
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input type="email" required placeholder="Your email address" className="input input-bordered w-full" />
        <button type="submit" className="btn btn-primary">Subscribe</button>
      </form>
    </section>
  );
}