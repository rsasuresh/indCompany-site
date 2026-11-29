import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300 ease-out-soft active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-electric to-violet text-white shadow-[0_8px_30px_-8px_rgb(68_112_255/0.7),inset_0_1px_0_rgb(255_255_255/0.25)] hover:shadow-[0_12px_40px_-6px_rgb(143_99_255/0.8),inset_0_1px_0_rgb(255_255_255/0.3)] hover:-translate-y-0.5",
  secondary: "glass text-snow hover:bg-white/10 hover:border-white/25",
  light: "bg-white text-ink hover:bg-snow hover:-translate-y-0.5 shadow-[0_10px_40px_-10px_rgb(255_255_255/0.5)]",
};

const sizes = { md: "h-11 px-5 text-sm", lg: "h-14 px-8 text-base", xl: "h-18 px-11 text-lg" };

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
