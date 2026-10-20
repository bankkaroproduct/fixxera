import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans transition-all duration-200 focus-visible:outline-none focus-visible:shadow-glow disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary CTA: brand gradient pill, 12px uppercase
        default: "bg-gradient-to-r from-brand-primary to-brand-light text-white text-xs font-semibold uppercase tracking-[0.12em] hover:shadow-glow",
        destructive: "bg-brand-error text-white text-xs font-semibold uppercase tracking-[0.12em] hover:shadow-glow",
        // Secondary: outline pill, 14px sentence case
        outline: "border border-brand-primary/50 bg-transparent text-brand-text text-sm font-normal hover:bg-brand-primary/5",
        secondary: "bg-brand-primary/5 text-brand-primary text-sm font-medium hover:bg-brand-primary/10",
        ghost: "text-brand-text text-sm hover:bg-brand-primary/5 hover:text-brand-primary",
        link: "text-brand-primary text-sm underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-8 py-3.5",
        sm: "h-10 px-5 py-2",
        lg: "h-14 px-10 py-4",
        icon: "h-10 w-10 border border-brand-primary/30 bg-transparent bg-none text-brand-primary hover:bg-brand-primary/5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
