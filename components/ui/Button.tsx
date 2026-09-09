import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "ember" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
}

export function Button({
  children,
  variant = "ember",
  size = "md",
  href,
  onClick,
  className,
  target,
  rel,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-semibold transition-colors duration-200 rounded-[12px] cursor-pointer";

  const variants = {
    ember:
      "bg-[#ff5900] text-[#000710] hover:brightness-105 active:brightness-95",
    outlined:
      "bg-white border border-[#b9bbc6] text-[#000000] hover:bg-[#f3f3f7]",
    ghost:
      "bg-transparent text-[#000000] hover:underline underline-offset-4",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
