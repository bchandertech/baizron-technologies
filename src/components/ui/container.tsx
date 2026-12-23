import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type ContainerElement =
  "div" | "section" | "article" | "header" | "footer" | "main";

export type ContainerProps<TAs extends ElementType = "div"> = Omit<
  ComponentPropsWithoutRef<TAs>,
  "as" | "children"
> & {
  as?: TAs;
  children: ReactNode;
};

export function Container<TAs extends ContainerElement = "div">({
  as,
  className,
  children,
  ...props
}: ContainerProps<TAs>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      {...props}
      className={[
        "mx-auto w-full max-w-[1200px] min-w-0 px-4 sm:px-6 lg:px-12 xl:px-16",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Component>
  );
}
