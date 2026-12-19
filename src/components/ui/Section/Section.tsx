import type { ReactNode } from "react";

import { cn } from "../../../utils/cn";

import "./Section.scss";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export const Section = ({ id, className, children }: SectionProps) => (
  <section id={id} className={cn("section", className)}>
    {children}
  </section>
);