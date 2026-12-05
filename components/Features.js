import { FaCalendarPlus, FaHandsHelping, FaMapMarkedAlt, FaHistory } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const features = [
  { icon: <FaCalendarPlus size={28} />, title: "Create Events", text: "Organise a drive in minutes and invite your community." },
  { icon: <FaHandsHelping size={28} />, title: "Join & Help", text: "Join any upcoming event with a single click." },
  { icon: <FaMapMarkedAlt size={28} />, title: "Local Focus", text: "Find service events happening close to your area." },
  { icon: <FaHistory size={28} />, title: "Track Your Impact", text: "See every event you created or joined in one place." },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionTitle title="Why WarmHands?" subtitle="Simple tools for people who want to do good together." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="card bg-base-100 shadow-md h-full">
            <div className="card-body items-center text-center">
              <div className="text-primary">{f.icon}</div>
              <h3 className="card-title">{f.title}</h3>
              <p className="opacity-70">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}