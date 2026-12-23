import { describe, expect, it } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

describe("Container", () => {
  it("renders nested content in a centered semantic container", () => {
    render(
      <Container as="main" aria-label="Layout preview">
        <Container>
          <span>Nested content</span>
        </Container>
      </Container>,
    );

    const main = screen.getByRole("main", { name: "Layout preview" });
    expect(main).toHaveClass("mx-auto", "w-full", "min-w-0", "max-w-[1200px]");
    expect(within(main).getByText("Nested content")).toBeInTheDocument();
  });

  it("supports native attributes and custom classes", () => {
    render(
      <Container
        as="section"
        aria-label="Layout section"
        className="custom-container"
        data-layout="container"
      >
        Section content
      </Container>,
    );

    const container = screen.getByRole("region", {
      name: "Layout section",
    });
    expect(container).toHaveClass("custom-container");
    expect(container).toHaveAttribute("data-layout", "container");
  });
});

describe("Section", () => {
  it("renders as a labelled semantic section and reuses a Container", () => {
    render(
      <Section
        id="services"
        aria-labelledby="services-title"
        variant="soft"
        spacing="large"
      >
        <Container>
          <h2 id="services-title">Services</h2>
        </Container>
      </Section>,
    );

    const section = document.querySelector("#services");
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute("aria-labelledby", "services-title");
    expect(
      within(section as HTMLElement).getByRole("heading", {
        level: 2,
        name: "Services",
      }),
    ).toBeInTheDocument();
  });

  it.each([
    ["default", "bg-surface-default"],
    ["soft", "bg-surface-soft"],
    ["slate", "bg-surface-slate"],
    ["navy", "bg-brand-navy"],
  ] as const)("applies the %s background variant", (variant, className) => {
    render(
      <Section aria-label={`${variant} section`} variant={variant}>
        Variant
      </Section>,
    );
    expect(screen.getByRole("region")).toHaveClass(className);
  });

  it("supports aria-label and responsive spacing variants", () => {
    render(
      <Section
        aria-label="Compact section"
        spacing="compact"
        className="custom"
      >
        Content
      </Section>,
    );

    const section = screen.getByRole("region", { name: "Compact section" });
    expect(section).toHaveClass("py-12", "md:py-16", "custom");
  });
});
