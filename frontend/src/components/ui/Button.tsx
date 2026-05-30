import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-clay-500 hover:bg-clay-600 text-paper-50 shadow-soft hover:shadow-soft-lg",
  secondary:
    "bg-ink-700 hover:bg-ink-900 text-paper-50 shadow-soft hover:shadow-soft-lg",
  ghost: "bg-transparent hover:bg-clay-50/60 text-ink-700",
  outline: "border-2 border-ink-700 hover:bg-ink-700 hover:text-paper-50 text-ink-700",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const Button = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: Props) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
  >
    {children}
  </button>
);

export default Button;
