import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../utility/classnames";
import s from "./TextField.module.scss";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  placeholder?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, placeholder, className, ...props }, ref) => {
    return (
      <div className={cn(s.field, className)}>
        <label className={s.label}>{label}</label>
        <input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className={cn(s.input, error && s.error)}
          {...props}
        />
        {error && <span className={s.errorMessage}>{error}</span>}
      </div>
    );
  },
);

TextField.displayName = "TextField";
