import Image from "next/image";
import Link from "next/link";
import { activities, testimonials, gymInfo, membershipPlans, faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[420px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80"
          alt="Gym hero"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-4xl sm:text-5xl font-extrabold mb-4">
            {gymInfo.name}
          </h1>
          <p className="text-neutral-200 text-lg sm:text-xl max-w-xl mb-8">
            {gymInfo.tagline} — Yoga, Bhangra, Zumba, Sound Therapy, Sauna and more,
            all under one roof in Gurugram.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/schedule"
              className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 transition-colors"
            >
              Book a Class
            </Link>
            <Link
              href="/callback"
              className="rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 hover:bg-neutral-200 transition-colors"
            >
              Request a Callback
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Placeholder Intro Heading</h2>
        <p className="text-neutral-600 leading-relaxed">
          Placeholder intro paragraph — replace with your gym&apos;s story: what
          makes it special, who it&apos;s for, and why people should visit.
        </p>
      </section>

      {/* Highlights / Activities preview */}
      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Our Activities</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <div key={a.slug} className="rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="relative h-44 w-full">
                  <Image src={a.image} alt={a.name} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{a.name}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/classes" className="text-orange-500 font-semibold hover:underline">
              See all classes →
            </Link>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Membership Plans</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {membershipPlans.map((plan) => (
              <div key={plan.name} className="rounded-xl bg-white p-6 shadow-sm border border-neutral-100 flex flex-col">
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="text-2xl font-extrabold text-orange-500 mt-2 mb-4">{plan.price}</p>
                <ul className="text-sm text-neutral-600 space-y-2 flex-1">
                  {plan.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <Link
                  href="/callback"
                  className="mt-6 rounded-full bg-orange-500 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">What Our Members Say</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl bg-neutral-50 p-6 shadow-sm">
                <p className="text-neutral-700 italic">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 font-semibold">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.question} className="rounded-lg bg-white p-4 shadow-sm border border-neutral-100">
                <summary className="font-semibold cursor-pointer">{f.question}</summary>
                <p className="text-neutral-600 mt-2 text-sm">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
