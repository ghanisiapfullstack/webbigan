import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[12px] text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5900] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#ff5900] text-[#000710] hover:brightness-105 active:brightness-95",
        glow: "bg-[#ff5900] text-[#000710] shadow-[0_0_20px_rgba(255,89,0,0.4)] hover:shadow-[0_0_28px_rgba(255,89,0,0.55)] hover:brightness-105",
        "glow-brand": "bg-[#ff5900] text-[#000710] shadow-[0_0_20px_rgba(255,89,0,0.4)] hover:shadow-[0_0_28px_rgba(255,89,0,0.55)] hover:brightness-105",
        outline: "border border-[#b9bbc6] bg-white text-[#000000] hover:bg-[#f3f3f7]",
        ghost: "bg-transparent text-[#000000] hover:underline underline-offset-4",
        secondary: "bg-[#f3f3f7] text-[#000000] hover:bg-[#e8e8ed]",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        link: "text-[#000000] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-sm",
        lg: "h-11 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const ShadcnButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
ShadcnButton.displayName = "ShadcnButton"

export { ShadcnButton, buttonVariants }
