import Image from "next/image";
import { trainers } from "@/lib/content";

export default function TrainersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Our Trainers</h1>
      <p className="text-neutral-600 mb-10">
        Meet the people who&apos;ll guide you through every class.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {trainers.map((t) => (
          <div key={t.name} className="rounded-xl overflow-hidden bg-white shadow-sm border border-neutral-100 text-center">
            <div className="relative h-64 w-full">
              <Image src={t.image} alt={t.name} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold">{t.name}</h2>
              <p className="text-orange-500 text-sm font-medium mb-2">{t.specialty}</p>
              <p className="text-neutral-600 text-sm">{t.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
