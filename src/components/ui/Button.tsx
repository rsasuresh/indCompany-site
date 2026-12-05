import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-electric text-white shadow-sm shadow-electric/25 hover:bg-[color-mix(in_oklab,var(--color-electric),black_15%)]",
  secondary: "border border-fg/15 bg-white text-fg shadow-sm hover:border-electric/40 hover:text-electric",
  light: "bg-white text-electric hover:bg-white/90",
};

const sizes = { md: "h-10 px-5 text-sm", lg: "h-12 px-6 text-[0.95rem]", xl: "h-14 px-8 text-base" };

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  className,
}: Props & { href: string }) {
  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "lg",
  className,
  ...rest
}: Props & ComponentProps<"button">) {
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}
