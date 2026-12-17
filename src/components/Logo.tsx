import { Link } from "react-router-dom";

export function Logo({ size = 28, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Lumen home">
      <img
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        className="transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-[20deg] group-hover:scale-110"
      />
      {withText && (
        <span className="text-[1.05rem] font-bold tracking-tight text-fg-strong">Lumen</span>
      )}
    </Link>
  );
}
