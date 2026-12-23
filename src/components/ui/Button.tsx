import { ArrowRight } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent" | "light" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,border-color,transform] duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

/** `light` and `ghost` are kept for older markup and match `primary` and `secondary`. */
const variants: Record<Variant, string> = {
  primary: "bg-fg text-white hover:bg-fg/85 hover:shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)]",
  light: "bg-fg text-white shadow-soft hover:bg-fg/85",
  accent:
    "bg-electric text-on-accent shadow-[0_1px_2px_rgb(16_24_40/0.1),inset_0_1px_0_rgb(255_255_255/0.18)] hover:bg-electric/90 hover:shadow-[0_8px_24px_-6px_color-mix(in_oklab,var(--color-electric)_55%,transparent)]",
  secondary: "border border-fg/12 bg-white text-fg hover:border-fg/30 hover:bg-soft",
  ghost: "border border-line bg-white text-fg shadow-soft hover:border-fg/20 hover:bg-soft",
};

const sizes = { md: "h-10 px-4.5 text-sm", lg: "h-12 px-6 text-[0.95rem]", xl: "h-14 px-8 text-base" };

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  /** Show a small arrow that nudges right on hover. */
  arrow?: boolean;
};

function Arrow() {
  return (
    <ArrowRight size={16} weight="bold" aria-hidden="true" className="-mr-0.5 transition-transform duration-300 group-hover:translate-x-0.5" />
  );
}

export function ButtonLink({ href, children, variant = "primary", size = "lg", className, arrow }: Props & { href: string }) {
  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({ children, variant = "primary", size = "lg", className, arrow, ...rest }: Props & ComponentProps<"button">) {
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
