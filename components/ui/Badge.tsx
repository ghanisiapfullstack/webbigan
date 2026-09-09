import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "type" | "popular" | "trust";
  className?: string;
}

export function Badge({ children, variant = "type", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] px-2.5 py-1 text-xs font-medium",
        variant === "type" && "bg-[#f3f3f7] text-[#60646c]",
        variant === "popular" && "bg-[#ff5900] text-[#000710]",
        variant === "trust" && "bg-[#f3f3f7] text-[#6f737b]",
        className
      )}
    >
      {children}
    </span>
  );
}
