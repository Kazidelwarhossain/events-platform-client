export default function Loading() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="skeleton h-10 w-64 mx-auto mb-10"></div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="flex flex-col gap-3">
            <div className="skeleton h-48 w-full"></div>
            <div className="skeleton h-5 w-3/4"></div>
            <div className="skeleton h-4 w-1/2"></div>
            <div className="skeleton h-10 w-full"></div>
          </div>
        ))}
      </div>
    </section>
  );
}