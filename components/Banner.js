import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-primary-content">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Stand Beside Those Who Need Warmth
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-lg opacity-90">
          Join your neighbours in winter clothes drives, blanket distributions and community
          service events across Gazipur and beyond.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/events" className="btn btn-neutral">Explore Events</Link>
          <Link href="/create-event" className="btn btn-outline text-primary-content">
            Create an Event
          </Link>
        </div>
      </div>
    </section>
  );
}