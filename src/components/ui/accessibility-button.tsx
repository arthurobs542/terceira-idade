import React from "react";
import { Button } from "./button";

interface AccessibilityButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg";
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

export function AccessibilityButton({
  children,
  onClick,
  className = "",
  size = "lg",
  variant = "default",
  disabled = false,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  ...props
}: AccessibilityButtonProps) {
  return (
    <Button
      onClick={onClick}
      className={`min-h-[48px] min-w-[48px] text-lg font-semibold ${className}`}
      size={size}
      variant={variant}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      {...props}
    >
      {children}
    </Button>
  );
}
