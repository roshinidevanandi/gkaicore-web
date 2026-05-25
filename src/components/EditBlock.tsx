import { type ReactNode } from "react";

/**
 * Wraps a section of placeholder copy that is meant to be replaced
 * with the real content from gkaicore.in. Renders a small "EDIT" tag
 * and a soft outline so it's obvious what to swap.
 */
export function EditBlock({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-lg border border-dashed border-edit/60 bg-edit/5 p-5 ${className}`}
    >
      <span className="absolute -top-3 left-4 rounded-full bg-edit px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-edit-foreground">
        Edit · {label}
      </span>
      {children}
    </div>
  );
}