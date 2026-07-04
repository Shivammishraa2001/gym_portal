import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./LogoutButton";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: member } = await supabase
    .from("members")
    .select("full_name, membership_expiry")
    .eq("id", user.id)
    .single();

  const expiry = member?.membership_expiry
    ? new Date(member.membership_expiry).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const isActive = member?.membership_expiry
    ? new Date(member.membership_expiry) >= new Date()
    : false;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold mb-2">
        Welcome{member?.full_name ? `, ${member.full_name}` : ""}
      </h1>
      <p className="text-neutral-500 text-sm mb-6">{user.email}</p>

      {expiry ? (
        <div
          className={`rounded-xl px-6 py-8 border ${
            isActive
              ? "bg-green-50 border-green-200"
              : "bg-red-50 border-red-200"
          }`}
        >
          <p className={`font-semibold text-lg ${isActive ? "text-green-700" : "text-red-700"}`}>
            {isActive
              ? `Your membership is active until ${expiry}`
              : `Your membership expired on ${expiry}`}
          </p>
        </div>
      ) : (
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 px-6 py-8">
          <p className="text-neutral-600">
            No membership record found yet. Please contact the gym front desk.
          </p>
        </div>
      )}

      <div className="mt-8">
        <LogoutButton />
      </div>
    </div>
  );
}
