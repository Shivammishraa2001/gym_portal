import Image from "next/image";
import { facilities } from "@/lib/content";

export default function FacilitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Facilities & Amenities</h1>
      <p className="text-neutral-600 mb-10">
        Everything you need for a comfortable, complete gym experience.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        {facilities.map((f) => (
          <div key={f.name} className="rounded-xl overflow-hidden bg-white shadow-sm border border-neutral-100">
            <div className="relative h-56 w-full">
              <Image src={f.image} alt={f.name} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold">{f.name}</h2>
              <p className="text-neutral-600 mt-2">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
