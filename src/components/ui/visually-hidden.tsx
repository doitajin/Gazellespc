"use client"

import * as React from "react"
import * as VisuallyHiddenPrimitive from "@radix-ui/react-visually-hidden"

import { cn } from "@/lib/utils"

const VisuallyHidden = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => {
  return (
    <div className={cn("relative h-0 w-0", className)}>
        <VisuallyHiddenPrimitive.Root ref={ref} {...props} />
    </div>
  )
})
VisuallyHidden.displayName = "VisuallyHidden"

export { VisuallyHidden }
