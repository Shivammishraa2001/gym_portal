import { createClient } from "@/lib/supabase/server";

type ClassRow = {
  id: string;
  activity: string;
  day_of_week: string;
  start_time: string;
  trainer_name: string | null;
};

const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default async function SchedulePage() {
  const supabase = await createClient();
  const { data: classes, error } = await supabase
    .from("classes")
    .select("id, activity, day_of_week, start_time, trainer_name")
    .order("day_of_week");

  const sorted = ((classes as ClassRow[]) ?? []).sort(
    (a, b) => dayOrder.indexOf(a.day_of_week) - dayOrder.indexOf(b.day_of_week)
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Class Schedule</h1>
      <p className="text-neutral-600 mb-10">
        Pick a class below to reserve your spot — no login needed.
      </p>

      {error && (
        <p className="text-red-600 text-sm mb-4">
          Couldn&apos;t load classes: {error.message}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-neutral-100 shadow-sm">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-neutral-900 text-white">
            <tr>
              <th className="text-left px-4 py-3">Day</th>
              <th className="text-left px-4 py-3">Time</th>
              <th className="text-left px-4 py-3">Activity</th>
              <th className="text-left px-4 py-3">Trainer</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s) => (
              <tr key={s.id} className="border-b border-neutral-100 even:bg-neutral-50">
                <td className="px-4 py-3 font-medium">{s.day_of_week}</td>
                <td className="px-4 py-3">{s.start_time}</td>
                <td className="px-4 py-3">{s.activity}</td>
                <td className="px-4 py-3 text-neutral-600">{s.trainer_name ?? "—"}</td>
                <td className="px-4 py-3 text-right">
                  <a
                    href={`/schedule/book?classId=${s.id}`}
                    className="rounded-full bg-orange-500 px-4 py-1.5 text-white text-xs font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Book
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
