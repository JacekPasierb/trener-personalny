"use client";

import { forwardRef } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: "button" | "a";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      as: Component = "button",
      href,
      className = "",
      children,
      ...rest
    },
    ref
  ) => {
    const classNames = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(" ");

    if (Component === "a" && href) {
      const { type: _t, ...anchorRest } = rest;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classNames}
          {...(anchorRest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" className={classNames} {...rest}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
