import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type SectionVariant = "default" | "soft" | "slate" | "navy";
export type SectionSpacing = "compact" | "default" | "large";

export type SectionProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "children"
> & {
  children: ReactNode;
  variant?: SectionVariant;
  spacing?: SectionSpacing;
};

const variantClasses: Record<SectionVariant, string> = {
  default: "bg-surface-default text-ink",
  soft: "bg-surface-soft text-ink",
  slate: "bg-surface-slate text-ink",
  navy: "bg-brand-navy text-surface-default",
};

const spacingClasses: Record<SectionSpacing, string> = {
  compact: "py-12 md:py-16",
  default: "py-12 md:py-20 lg:py-24",
  large: "py-16 md:py-24 lg:py-28",
};

export function Section({
  children,
  variant = "default",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={[
        "w-full min-w-0",
        variantClasses[variant],
        spacingClasses[spacing],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}
