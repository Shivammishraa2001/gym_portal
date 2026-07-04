import Image from "next/image";
import Link from "next/link";
import { activities } from "@/lib/content";

export default function ClassesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Classes & Activities</h1>
      <p className="text-neutral-600 mb-10">
        Explore everything we offer — from calming Yoga to high-energy Zumba.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        {activities.map((a) => (
          <div key={a.slug} className="rounded-xl overflow-hidden bg-white shadow-sm border border-neutral-100">
            <div className="relative h-56 w-full">
              <Image src={a.image} alt={a.name} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold">{a.name}</h2>
              <p className="text-neutral-600 mt-2">{a.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/schedule"
          className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 transition-colors"
        >
          View Schedule & Book a Class
        </Link>
      </div>
    </div>
  );
}
