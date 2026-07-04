import Link from "next/link";
import { gymInfo } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">{gymInfo.name}</h3>
          <p className="text-sm">{gymInfo.tagline}</p>
          <div className="flex gap-4 mt-4">
            <a href={gymInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
              Instagram
            </a>
            <a href={gymInfo.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
              Facebook
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Contact</h4>
          <p className="text-sm">{gymInfo.address}</p>
          <p className="text-sm mt-1">{gymInfo.phone}</p>
          <p className="text-sm mt-1">{gymInfo.email}</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <ul className="text-sm space-y-1">
            <li><Link href="/schedule" className="hover:text-orange-400">Class Schedule & Booking</Link></li>
            <li><Link href="/callback" className="hover:text-orange-400">Request a Callback</Link></li>
            <li><Link href="/login" className="hover:text-orange-400">Member Login</Link></li>
            <li><Link href="/contact" className="hover:text-orange-400">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {gymInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
