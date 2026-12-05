import SectionTitle from "./SectionTitle";

const photos = [1, 2, 3, 4, 5, 6].map((n) => `https://picsum.photos/seed/community${n}/600/400`);

export default function Gallery() {
  return (
    <section className="bg-base-200">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <SectionTitle title="Moments of Kindness" subtitle="Glimpses from community service events." />
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {photos.map((src, i) => (
            <img key={i} src={src} alt={`Community event ${i + 1}`} className="h-48 md:h-64 w-full object-cover rounded-xl" />
          ))}
        </div>
      </div>
    </section>
  );
}