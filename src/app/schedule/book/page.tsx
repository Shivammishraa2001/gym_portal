import { Suspense } from "react";
import BookClassForm from "./BookClassForm";

export default function BookPage() {
  return (
    <Suspense fallback={<p className="text-center py-16 text-neutral-500">Loading…</p>}>
      <BookClassForm />
    </Suspense>
  );
}
