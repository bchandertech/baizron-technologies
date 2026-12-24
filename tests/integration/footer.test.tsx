import { describe, expect, it } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import { Footer } from "@/components/layout/footer";
import { siteNavigation } from "@/config/site";

describe("Footer", () => {
  it("renders the brand, navigation, contact, service-area, and legal groups", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo", { name: "Site footer" });
    expect(
      within(footer).getByRole("link", {
        name: "Baizron Technology home",
      }),
    ).toHaveAttribute("href", "/");

    const navigation = within(footer).getByRole("navigation", {
      name: "Footer navigation",
    });
    for (const { href, label } of siteNavigation.filter(
      ({ label }) => label !== "Contact",
    )) {
      expect(
        within(navigation).getByRole("link", { name: label }),
      ).toHaveAttribute("href", href);
    }

    expect(
      within(footer).getByRole("link", { name: "Contact" }),
    ).toHaveAttribute("href", "/contact");
    expect(
      within(footer).getByRole("link", { name: "Request a Quote" }),
    ).toHaveAttribute("href", "/request-a-quote");
    expect(
      within(footer).getByRole("link", { name: "Burari" }),
    ).toHaveAttribute("href", "/locations/burari");
    expect(
      within(footer).getByRole("link", { name: "Delhi NCR" }),
    ).toHaveAttribute("href", "/locations/delhi-ncr");
    expect(
      within(footer).getByRole("link", { name: "Privacy policy" }),
    ).toHaveAttribute("href", "/privacy");
    expect(within(footer).getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
  });

  it("does not render unconfirmed phone or email contact details", () => {
    const { container } = render(<Footer />);

    expect(container.querySelector('a[href^="tel:"]')).not.toBeInTheDocument();
    expect(
      container.querySelector('a[href^="mailto:"]'),
    ).not.toBeInTheDocument();
  });
});
