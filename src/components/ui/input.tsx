import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`rounded-md px-3 py-2 border bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none ${className}`}
      {...props}
    />
  )
);
Input.displayName = "Input";
