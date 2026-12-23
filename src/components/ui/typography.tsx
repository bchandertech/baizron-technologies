import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import styles from "./typography.module.css";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingVariant = "display" | "title" | "subtitle" | "compact";
export type TextVariant = "body" | "small" | "caption";
export type TextColor = "default" | "muted" | "brand" | "inverse";
export type TextAlignment = "left" | "center";

const headingElements: Record<HeadingLevel, ElementType> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

const headingVariants: Record<HeadingVariant, string> = {
  display: styles.display,
  title: styles.title,
  subtitle: styles.subtitle,
  compact: styles.compact,
};

const textVariants: Record<TextVariant, string> = {
  body: styles.body,
  small: styles.small,
  caption: styles.caption,
};

const colorClasses: Record<TextColor, string> = {
  default: styles.defaultColor,
  muted: styles.mutedColor,
  brand: styles.brandColor,
  inverse: styles.inverseColor,
};

const alignmentClasses: Record<TextAlignment, string> = {
  left: styles.left,
  center: styles.center,
};

export type HeadingProps = Omit<ComponentPropsWithoutRef<"h1">, "color"> & {
  level?: HeadingLevel;
  variant?: HeadingVariant;
  color?: TextColor;
  align?: TextAlignment;
};

export function Heading({
  level = 2,
  variant = "title",
  color = "default",
  align = "left",
  className,
  children,
  ...headingProps
}: HeadingProps) {
  const HeadingElement = headingElements[level];

  return (
    <HeadingElement
      {...headingProps}
      className={[
        styles.heading,
        headingVariants[variant],
        colorClasses[color],
        alignmentClasses[align],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </HeadingElement>
  );
}

export type TextProps = Omit<ComponentPropsWithoutRef<"p">, "color"> & {
  variant?: TextVariant;
  color?: TextColor;
  align?: TextAlignment;
};

export function Text({
  variant = "body",
  color = "default",
  align = "left",
  className,
  children,
  ...textProps
}: TextProps) {
  return (
    <p
      {...textProps}
      className={[
        styles.text,
        textVariants[variant],
        colorClasses[color],
        alignmentClasses[align],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </p>
  );
}

export type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  titleId?: string;
  level?: HeadingLevel;
  variant?: HeadingVariant;
  align?: TextAlignment;
  color?: "default" | "inverse";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  level = 2,
  variant = "title",
  align = "left",
  color = "default",
  className,
}: SectionHeadingProps) {
  const inverse = color === "inverse";

  return (
    <div
      className={[
        styles.sectionHeading,
        alignmentClasses[align],
        inverse ? styles.inverseSection : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Text
        variant="caption"
        color={inverse ? "inverse" : "brand"}
        className={styles.eyebrow}
      >
        {eyebrow}
      </Text>
      <Heading
        id={titleId}
        level={level}
        variant={variant}
        color={inverse ? "inverse" : "default"}
        align={align}
      >
        {title}
      </Heading>
      {description ? (
        <Text
          color={inverse ? "inverse" : "muted"}
          align={align}
          className={styles.description}
        >
          {description}
        </Text>
      ) : null}
    </div>
  );
}
