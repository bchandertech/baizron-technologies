import { describe, expect, it } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import { Heading, SectionHeading, Text } from "@/components/ui/typography";
import type {
  HeadingLevel,
  HeadingVariant,
  TextColor,
  TextVariant,
} from "@/components/ui/typography";
import styles from "@/components/ui/typography.module.css";

describe("Heading", () => {
  it.each<HeadingLevel>([1, 2, 3, 4, 5, 6])(
    "renders semantic level %s independently from its visual variant",
    (level) => {
      render(
        <Heading level={level} variant="display">
          Accessible title
        </Heading>,
      );

      const heading = screen.getByRole("heading", {
        level,
        name: "Accessible title",
      });

      expect(heading.tagName).toBe(`H${level}`);
      expect(heading).toHaveClass(styles.display);
    },
  );

  it.each<HeadingVariant>(["display", "title", "subtitle", "compact"])(
    "applies the %s visual variant",
    (variant) => {
      render(<Heading variant={variant}>Variant title</Heading>);

      expect(screen.getByRole("heading")).toHaveClass(styles[variant]);
    },
  );

  it("supports approved colors, alignment, attributes and caller classes", () => {
    render(
      <Heading
        aria-describedby="heading-help"
        className="custom-heading"
        color="brand"
        data-testid="heading"
        align="center"
      >
        Highlighted title
      </Heading>,
    );

    const heading = screen.getByTestId("heading");
    expect(heading).toHaveAttribute("aria-describedby", "heading-help");
    expect(heading).toHaveClass(
      styles.brandColor,
      styles.center,
      "custom-heading",
    );
  });
});

describe("Text", () => {
  it.each<TextVariant>(["body", "small", "caption"])(
    "renders paragraph text with the %s variant",
    (variant) => {
      render(<Text variant={variant}>Supporting copy</Text>);

      const text = screen.getByText("Supporting copy");
      expect(text.tagName).toBe("P");
      expect(text).toHaveClass(styles[variant]);
    },
  );

  it.each<TextColor>(["default", "muted", "brand", "inverse"])(
    "supports the %s text color",
    (color) => {
      render(<Text color={color}>Color sample</Text>);

      expect(screen.getByText("Color sample")).toHaveClass(
        styles[`${color}Color`],
      );
    },
  );

  it("supports alignment, native attributes and caller classes", () => {
    render(
      <Text
        align="center"
        className="custom-copy"
        data-kind="caption"
        variant="caption"
      >
        Centered label
      </Text>,
    );

    const text = screen.getByText("Centered label");
    expect(text).toHaveAttribute("data-kind", "caption");
    expect(text).toHaveClass(styles.center, "custom-copy");
  });
});

describe("SectionHeading", () => {
  it("renders its eyebrow, semantic title and optional description", () => {
    render(
      <SectionHeading
        eyebrow="What we do"
        title="Services"
        titleId="services-heading"
        level={3}
        description="Explore the service options."
      />,
    );

    const sectionHeading = screen.getByText("What we do").parentElement;
    expect(sectionHeading).not.toBeNull();
    expect(
      within(sectionHeading as HTMLElement).getByRole("heading", {
        level: 3,
        name: "Services",
      }),
    ).toHaveAttribute("id", "services-heading");
    expect(
      within(sectionHeading as HTMLElement).getByText(
        "Explore the service options.",
      ),
    ).toBeInTheDocument();
  });

  it("allows the description to be omitted and centers inverse content", () => {
    render(
      <SectionHeading
        eyebrow="A heading"
        title="Centered title"
        align="center"
        color="inverse"
        className="custom-section-heading"
      />,
    );

    const heading = screen.getByRole("heading", { name: "Centered title" });
    const section = heading.parentElement;

    expect(section).toHaveClass(
      styles.sectionHeading,
      styles.center,
      styles.inverseSection,
      "custom-section-heading",
    );
    expect(heading).toHaveClass(styles.inverseColor);
    expect(screen.queryByText("A description")).not.toBeInTheDocument();
  });

  it("uses the inverse text color for a description on dark sections", () => {
    render(
      <SectionHeading
        eyebrow="Dark section"
        title="White title"
        color="inverse"
        description="Light supporting copy"
      />,
    );

    expect(screen.getByText("Light supporting copy")).toHaveClass(
      styles.inverseColor,
    );
  });
});
