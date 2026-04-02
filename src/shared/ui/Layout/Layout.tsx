import { type ReactNode } from "react";
import s from "./Layout.module.scss";
import { cn } from "../../utility/classnames";
import { Navbar } from "../Navbar";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export const Layout = ({ children, className }: LayoutProps) => {
  return (
    <div className={cn(s.layout, className)}>
      <section className={s.section}>
        <Navbar />
        {children}
      </section>
    </div>
  );
};
