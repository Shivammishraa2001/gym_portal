import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>

      <div className="relative h-64 w-full rounded-xl overflow-hidden mb-8">
        <Image
          src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=1200&q=80"
          alt="Gym interior"
          fill
          className="object-cover"
        />
      </div>

      <h2 className="text-xl font-semibold mb-2">Our Story</h2>
      <p className="text-neutral-600 leading-relaxed mb-6">
        Placeholder text — share how and why the gym started, what problem you
        set out to solve for your community, and what your journey has looked
        like so far.
      </p>

      <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
      <p className="text-neutral-600 leading-relaxed">
        Placeholder text — describe your mission in 2-3 sentences. For
        example: to make movement, mindfulness, and community accessible to
        everyone in Gurugram, regardless of fitness level.
      </p>
    </div>
  );
}
