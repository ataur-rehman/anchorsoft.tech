import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap no-underline transition-[transform,background-color,border-color] duration-150 hover:-translate-y-px disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        coral: "bg-coral text-ink",
        ink: "bg-ink text-white",
        light: "bg-white text-ink font-medium",
        outline: "border border-edge text-white font-medium hover:border-mist",
      },
      size: {
        default: "px-6 py-[15px] text-base",
        lg: "px-7 py-4 text-base",
        sm: "px-5 py-3 text-[15px]",
      },
    },
    defaultVariants: { variant: "coral", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
