import * as React from "react";
import { cn } from "@/lib/utils";

export const fieldClass =
  "w-full rounded-[14px] border border-stone bg-white px-4 text-base text-ink transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-[#8b8d92] focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_rgba(255,90,54,.25)]";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn(fieldClass, "h-[52px]", className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(fieldClass, "resize-y py-3.5", className)} {...props} />;
}

export { Input, Textarea };
