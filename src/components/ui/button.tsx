
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent/15 hover:text-accent-ink",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent/15 hover:text-accent-ink",
        link: "text-primary underline-offset-4 hover:underline",
        shine: "text-primary-foreground bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 relative overflow-hidden",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const shineElement = variant === "shine" ? (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full motion-safe:animate-[shine_1.8s_ease-in-out_1] bg-gradient-to-r from-transparent via-white/35 to-transparent"></div>
    ) : null;

    if (asChild) {
      // The Slot component clones its child and passes props to it.
      // The child must be a single valid React element.
      // We use React.cloneElement to add the shineElement next to the children.
      const child = React.Children.only(children) as React.ReactElement<any>;
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {React.cloneElement(child, {}, <>
            {child.props.children}
            {shineElement}
          </>)}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
        {shineElement}
      </button>
    );
  }
);
Button.displayName = "Button"

export { Button, buttonVariants }
