import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium transition duration-500 ease-out-soft disabled:pointer-events-none disabled:opacity-60";

/**
 * primary: bright white pill with a violet glow on hover (the main action).
 * secondary: frosted outline. `light` and `ghost` are kept as aliases of the two.
 */
const primary =
  "bg-fg text-stage shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_8px_30px_-8px_color-mix(in_oklab,var(--color-electric)_55%,transparent)] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_10px_44px_-6px_color-mix(in_oklab,var(--color-electric)_85%,transparent)] hover:-translate-y-px";
const secondary = "border border-line bg-fg/[0.04] text-fg backdrop-blur-md hover:border-fg/25 hover:bg-fg/[0.08]";

const variants: Record<Variant, string> = { primary, light: primary, secondary, ghost: secondary };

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
  const bright = variant === "primary" || variant === "light";
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "-mr-2.5 grid size-8 place-items-center rounded-full transition-transform duration-500 ease-out-soft group-hover:rotate-45",
        bright ? "bg-stage text-fg" : "bg-fg/10 text-fg",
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
