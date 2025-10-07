import React from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", ...props }, ref) => (
    <textarea
      ref={ref}
      className={`rounded-md px-3 py-2 border bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none ${className}`}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
