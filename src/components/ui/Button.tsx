import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium transition duration-500 ease-out-soft disabled:pointer-events-none disabled:opacity-60";

/** `light` and `ghost` are for use on the dark panels. */
const variants: Record<Variant, string> = {
  primary: "bg-fg text-white hover:bg-fg/85",
  secondary: "border border-fg/15 bg-white text-fg hover:border-fg/40",
  light: "bg-white text-fg hover:bg-white/90",
  ghost: "border border-white/25 text-white hover:bg-white/10",
};

const sizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-6 text-[0.95rem]", xl: "h-15 px-8 text-base" };

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  /** Show the small arrow badge at the end of the button. */
  arrow?: boolean;
};

function Arrow({ variant }: { variant: Variant }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "-mr-2.5 grid size-8 place-items-center rounded-full transition-transform duration-500 ease-out-soft group-hover:rotate-45",
        variant === "primary" ? "bg-white text-fg" : variant === "light" ? "bg-fg text-white" : "bg-fg/[0.07] text-current",
        variant === "ghost" && "bg-white/15",
      )}
    >
      <ArrowUpRight size={16} />
    </span>
  );
}

export function ButtonLink({ href, children, variant = "primary", size = "lg", className, arrow }: Props & { href: string }) {
  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)}>
      {children}
      {arrow && <Arrow variant={variant} />}
    </Link>
  );
}

export function Button({ children, variant = "primary", size = "lg", className, arrow, ...rest }: Props & ComponentProps<"button">) {
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {arrow && <Arrow variant={variant} />}
    </button>
  );
}
