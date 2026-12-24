import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "@jest/globals";
import Home from "@/app/page";
import { siteNavigation, siteQuoteCta } from "@/config/site";

describe("App Router shell", () => {
  it("renders the homepage Hero with the centralized site identity", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /deploy now|documentation/i }),
    ).not.toBeInTheDocument();
  });

  it("keeps the approved navigation routes in centralized configuration", () => {
    expect(siteNavigation.map(({ href }) => href)).toEqual([
      "/services",
      "/portfolio",
      "/about",
      "/contact",
    ]);
    expect(siteQuoteCta).toEqual({
      label: "Request a Quote",
      href: "/request-a-quote",
    });
  });
});
