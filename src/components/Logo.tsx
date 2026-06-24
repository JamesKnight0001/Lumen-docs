import { Link } from "react-router-dom";

export function Logo({ size = 30, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <img
        src="/logo.png"
        alt="Lumen"
        width={size}
        height={size}
        className="transition-transform duration-300 group-hover:scale-110"
        style={{ filter: "drop-shadow(0 0 10px color-mix(in srgb, var(--color-brand) 45%, transparent))" }}
      />
      {withText && (
        <span className="text-[1.05rem] font-semibold tracking-tight text-white">Lumen</span>
      )}
    </Link>
  );
}
