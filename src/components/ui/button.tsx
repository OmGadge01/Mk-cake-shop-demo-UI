"use client";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

export function Button({
  className,
  variant = "default",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium transition rounded-xl";

  const variants = {
    default: "bg-rose-600 text-white hover:bg-rose-700",
    outline:
      "border border-rose-600 text-rose-600 hover:bg-rose-50",
  };

  return (
    <button
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}