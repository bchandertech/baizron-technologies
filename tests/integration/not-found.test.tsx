import { describe, expect, it } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import NotFound from "@/app/not-found";

describe("NotFound", () => {
  it("offers a clear recovery heading and direct navigation links", () => {
    render(<NotFound />);

    const main = screen.getByRole("main", { name: "Page not found" });
    expect(
      within(main).getByRole("heading", {
        level: 1,
        name: "Page not found",
      }),
    ).toBeInTheDocument();
    expect(within(main).getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(
      within(main).getByRole("link", { name: "Services" }),
    ).toHaveAttribute("href", "/services");
    expect(within(main).getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
