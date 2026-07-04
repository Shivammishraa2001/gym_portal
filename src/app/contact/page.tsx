import { gymInfo, openingHours } from "@/lib/content";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-10">Contact Us</h1>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold mb-3">Get in Touch</h2>
          <p className="text-neutral-600 mb-1">{gymInfo.address}</p>
          <p className="text-neutral-600 mb-1">Phone: {gymInfo.phone}</p>
          <p className="text-neutral-600 mb-6">Email: {gymInfo.email}</p>

          <h2 className="text-xl font-semibold mb-3">Opening Hours</h2>
          <table className="w-full text-sm">
            <tbody>
              {openingHours.map((oh) => (
                <tr key={oh.day} className="border-b border-neutral-100">
                  <td className="py-2 font-medium text-neutral-700">{oh.day}</td>
                  <td className="py-2 text-neutral-600 text-right">{oh.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl overflow-hidden shadow-sm border border-neutral-100 h-80 lg:h-auto">
          <iframe
            src={gymInfo.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "320px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gym location map"
          />
        </div>
      </div>
    </div>
  );
}
