import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-white hover:bg-fg/85",
  secondary: "border border-line bg-white/60 text-fg hover:border-fg/25 hover:bg-white",
  light: "bg-white text-fg hover:bg-white/90",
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
