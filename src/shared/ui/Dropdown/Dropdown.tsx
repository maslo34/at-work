import { useState, useRef, useEffect, type ReactNode } from "react";
import { cn } from "../../utility/classnames";
import s from "./Dropdown.module.scss";

export type DropdownItem = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

type DropdownProps = {
  items: DropdownItem[];
  trigger?: ReactNode;
  position?: "left" | "right";
};

export const Dropdown = ({
  items,
  trigger,
  position = "right",
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return;
    item.onClick();
    setIsOpen(false);
  };

  return (
    <div className={s.dropdown} ref={dropdownRef}>
      <div className={s.trigger} onClick={() => setIsOpen(!isOpen)}>
        {trigger || <span className={s.dots}>●●●</span>}
      </div>

      {isOpen && (
        <ul className={cn(s.menu, s[position])}>
          {items.map((item, index) => (
            <li key={index}>
              <button
                type="button"
                className={cn(s.item, item.disabled && s.disabled)}
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
              >
                <span className={s.label}>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
