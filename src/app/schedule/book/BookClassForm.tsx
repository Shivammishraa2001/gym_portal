"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type ClassRow = {
  id: string;
  activity: string;
  day_of_week: string;
  start_time: string;
  trainer_name: string | null;
};

export default function BookClassForm() {
  const searchParams = useSearchParams();
  const classId = searchParams.get("classId");
  const supabase = createClient();

  const [classInfo, setClassInfo] = useState<ClassRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!classId) {
      setLoading(false);
      return;
    }
    supabase
      .from("classes")
      .select("id, activity, day_of_week, start_time, trainer_name")
      .eq("id", classId)
      .single()
      .then(({ data, error }) => {
        if (!error) setClassInfo(data as ClassRow);
        setLoading(false);
      });
  }, [classId, supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const { error } = await supabase.from("bookings").insert({
      class_id: classId,
      name,
      email,
      phone,
    });

    setSubmitting(false);

    if (error) {
      setErrorMsg("Something went wrong — please try again.");
      return;
    }
    setSubmitted(true);
  }

  if (loading) {
    return <p className="text-center py-16 text-neutral-500">Loading class details…</p>;
  }

  if (!classId || !classInfo) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-neutral-600">
          We couldn&apos;t find that class. Please go back to the schedule and pick again.
        </p>
        <a href="/schedule" className="text-orange-500 font-semibold hover:underline mt-4 inline-block">
          ← Back to Schedule
        </a>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="rounded-xl bg-green-50 border border-green-200 px-6 py-8">
          <h1 className="text-xl font-bold text-green-700 mb-2">You&apos;re booked! 🎉</h1>
          <p className="text-green-700 text-sm">
            {classInfo.activity} — {classInfo.day_of_week} at {classInfo.start_time}
          </p>
        </div>
        <a href="/schedule" className="text-orange-500 font-semibold hover:underline mt-6 inline-block">
          ← Back to Schedule
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold mb-1">Book Your Spot</h1>
      <p className="text-neutral-600 mb-6">
        {classInfo.activity} — {classInfo.day_of_week} at {classInfo.start_time}
        {classInfo.trainer_name ? ` with ${classInfo.trainer_name}` : ""}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
        >
          {submitting ? "Booking…" : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}
