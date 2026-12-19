"use client";

import { type ShortlistKind, useShortlist } from "@/lib/use-shortlist";

type SaveButtonProps = {
  kind: ShortlistKind;
  slug: string;
  full?: boolean;
  className?: string;
};

export function SaveButton({ kind, slug, full = false, className = "" }: SaveButtonProps) {
  const { has, toggle } = useShortlist();
  const saved = has(kind, slug);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggle(kind, slug)}
      className={[
        "btn",
        saved ? "btn-navy" : "btn-outline-navy",
        full ? "w-full" : "",
        className,
      ].join(" ")}
    >
      {saved ? "Saved to your shortlist" : "Save to shortlist"}
    </button>
  );
}
