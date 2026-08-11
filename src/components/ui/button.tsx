import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "inverse";
export type ButtonSize = "default" | "small" | "large";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-pine text-white border-pine hover:bg-ink hover:border-ink shadow-[0_8px_24px_rgba(18,63,55,0.16)]",
  secondary:
    "bg-wheat text-pine border-wheat hover:bg-[#d8b873] hover:border-[#d8b873]",
  quiet: "bg-transparent text-pine border-pine/25 hover:bg-pine/6",
  inverse: "bg-white text-pine border-white hover:bg-paper",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "min-h-11 px-5 py-2.5 text-sm",
  small: "min-h-10 px-4 py-2 text-sm",
  large: "min-h-12 px-6 py-3 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md border font-bold leading-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-55",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button({
  className,
  variant = "primary",
  size = "default",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
