import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "@jest/globals";
import Home from "@/app/page";
import { siteIdentity, siteNavigation } from "@/config/site";

describe("App Router shell", () => {
  it("renders the minimal route shell using the centralized site identity", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: siteIdentity.name }),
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
      "/request-a-quote",
    ]);
  });
});
