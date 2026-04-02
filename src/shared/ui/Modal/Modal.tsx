import React, { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import s from "./Modal.module.scss";
import { Button } from "../Button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  autoClose?: number;
  className?: string;
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  autoClose = 4000,
  className,
}: ModalProps) => {
  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div className={s.overlay} onClick={handleOverlayClick}>
      <div className={s.modal}>
        <Button className={s.closeBtn} onClick={onClose}>
          ✕
        </Button>

        <div className={className}>{children}</div>
      </div>
    </div>,
    document.body,
  );
};
