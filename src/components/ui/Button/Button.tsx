import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "../../../utils/cn";

import "./Button.scss";
import { Link } from "react-router-dom";

type Variant = "primary" | "outlined" | "ghost";
type Size = "large" | "medium" | "small";

type OwnProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AsButton = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & {
    href?: undefined;
  };

type AsLink = OwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof OwnProps> & { href: string };

export type ButtonProps = AsButton | AsLink;

export const Button = (props: ButtonProps) => {
  const {
    variant = "primary",
    size = "medium",
    className,
    children,
    ...rest
  } = props;
  const classes = cn(
    "button",
    `button--${variant}`,
    `button--${size}`,
    className,
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ComponentPropsWithoutRef<"a"> & {
      href: string;
    };

    if (href.startsWith("/") && anchorProps.download === undefined) {
      return (
        <Link to={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ComponentPropsWithoutRef<"button">)}
    >
      {children}
    </button>
  );
};
