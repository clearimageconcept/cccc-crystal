import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function BackNav() {
  return (
    <div className="mx-auto max-w-3xl px-6 mb-6">
      <Link
        to="/"
        className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
