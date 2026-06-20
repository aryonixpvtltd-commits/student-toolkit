import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;

const variants = {
  primary:
    "bg-sea text-ink shadow-glow hover:bg-[#6ee7d8] border-transparent",
  secondary:
    "bg-white/10 text-mist border-white/15 hover:bg-white/16",
  ghost:
    "bg-transparent text-mist border-white/10 hover:bg-white/10"
};

const base =
  "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50";

export function Button({ children, variant = "primary", icon, className = "", ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon}
      <span>{children}</span>
    </button>
  );
}

export function LinkButton({
  children,
  variant = "primary",
  icon = <ArrowUpRight aria-hidden className="h-4 w-4" />,
  className = "",
  ...props
}: LinkButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      {icon}
    </a>
  );
}
