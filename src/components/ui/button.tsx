import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid";
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  variant = "solid",
  size = "md",
  ...props
}) => {
  let sizeClass = "py-2 px-4 text-base";
  if (size === "sm") sizeClass = "py-1 px-3 text-sm";
  if (size === "lg") sizeClass = "py-3 px-6 text-lg";

  let variantClass = variant === "outline"
    ? "border border-white/30 bg-transparent hover:bg-white/10"
    : "bg-indigo-500 hover:bg-indigo-600 text-white border-0";

  return (
    <button
      className={`rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
