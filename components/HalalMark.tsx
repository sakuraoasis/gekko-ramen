"use client";

/**
 * HalalMark — typographic halal certification mark flanked by hairlines.
 *
 * Standard treatment for all halal callouts on light backgrounds.
 * Never use colored background boxes, pill borders, or badge UI.
 *
 * For dark / image backgrounds, use the `light` variant which renders
 * lighter hairlines and text suitable for use over dark surfaces.
 *
 * Usage:
 *   <HalalMark label="Halal Certified · Japan Halal Association" />
 *   <HalalMark label="Halal Certified" variant="light" className="mb-4" />
 */
export function HalalMark({
  label,
  variant = "default",
  className = "",
}: {
  label: string;
  variant?: "default" | "light";
  className?: string;
}) {
  const base = ["flex items-center gap-3", className].filter(Boolean).join(" ");

  if (variant === "light") {
    return (
      <div className={base}>
        <div className="h-px w-5 bg-halal-500/50 flex-shrink-0" />
        <span className="text-[9px] tracking-[0.22em] uppercase text-halal-400 font-medium whitespace-nowrap">
          {label}
        </span>
        <div className="h-px w-5 bg-halal-500/50 flex-shrink-0" />
      </div>
    );
  }

  // Default: dark green text on light background — uses .halal-mark CSS class
  return (
    <div className={base}>
      <span className="halal-mark">{label}</span>
    </div>
  );
}
