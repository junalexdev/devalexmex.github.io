import type { Service } from "@/lib/services";

/** Íconos de línea para los servicios. */
export default function ServiceIcon({ icon, size = 28 }: { icon: Service["icon"]; size?: number }) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
  };
  if (icon === "web")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 8h18M7 6h.01M9.5 6h.01M8 21h8M12 18v3" />
      </svg>
    );
  if (icon === "code")
    return (
      <svg {...common}>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
