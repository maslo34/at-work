import { type ComponentProps, forwardRef } from "react";

import s from "./Button.module.scss";
import { cn } from "../../utility/classnames";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "default" | "ghost";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(s.button, s[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
