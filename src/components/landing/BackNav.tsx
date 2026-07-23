import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function BackNav() {
  return (
    <div className="mx-auto max-w-3xl px-6 mb-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:border-violet-300 hover:shadow-sm transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
