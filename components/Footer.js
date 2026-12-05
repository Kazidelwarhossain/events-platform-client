import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary to-secondary text-primary-content">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-2xl font-bold mb-3">WarmHands</h2>
          <p className="text-sm opacity-90">
            A community platform to create, join and track social service events in your area.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/events" className="hover:underline">Upcoming Events</Link></li>
            <li><Link href="/create-event" className="hover:underline">Create Event</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>Email: info@warmhands.com</li>
            <li>Phone: +880 1700-000000</li>
            <li>Address: Gazipur, Dhaka</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-3">
            <a href="#" className="btn btn-circle btn-sm" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" className="btn btn-circle btn-sm" aria-label="X"><FaXTwitter /></a>
            <a href="#" className="btn btn-circle btn-sm" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" className="btn btn-circle btn-sm" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 text-center text-sm py-4 opacity-90">
        © 2026 WarmHands. All rights reserved.
      </div>
    </footer>
  );
}