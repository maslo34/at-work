import React from "react";
import s from "./Loading.module.scss";
import { cn } from "../../utility/classnames";

interface SpinnerProps {
  size?: "small" | "medium" | "large";
  className?: string;
  centered?: boolean;
  overlay?: boolean;
}

export const Loading: React.FC<SpinnerProps> = ({
  size = "small",
  className,
  centered = false,
  overlay = false,
}) => {
  const loading = (
    <div className={cn(s.loading, s[size], className)} role="status" />
  );

  if (centered) {
    return <div className={s.container}>{loading}</div>;
  }
  if (overlay) {
    return <div className={s.overlay}>{loading}</div>;
  }

  return loading;
};
