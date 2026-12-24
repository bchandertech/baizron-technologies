import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SkipLink } from "@/components/layout/skip-link";
import { serviceNavigation, siteNavigation, siteQuoteCta } from "@/config/site";

const mockUsePathname = jest.fn(() => "/");

jest.doMock("next/navigation", () => ({
  usePathname: mockUsePathname,
}));

let Header!: typeof import("@/components/layout/header").Header;
let MobileNavigation!: typeof import("@/components/layout/mobile-navigation").MobileNavigation;

beforeAll(async () => {
  const [headerModule, navigationModule] = await Promise.all([
    import("@/components/layout/header"),
    import("@/components/layout/mobile-navigation"),
  ]);
  Header = headerModule.Header;
  MobileNavigation = navigationModule.MobileNavigation;
});

describe("MobileNavigation", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
  });

  it("renders the brand identity with the shared navigation", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Baizron Technology home" }),
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeInTheDocument();
  });

  it("renders the configured desktop routes and separate quote CTA", () => {
    render(<MobileNavigation />);

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });

    expect(
      within(navigation)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(
      siteNavigation
        .filter(({ label }) => label !== "Services")
        .map(({ href }) => href),
    );
    expect(
      within(navigation).getByRole("button", { name: "Services" }),
    ).toHaveAttribute("aria-controls", "desktop-services-menu");
    expect(
      screen.getByRole("link", { name: siteQuoteCta.label }),
    ).toHaveAttribute("href", siteQuoteCta.href);
  });

  it("opens the Services dropdown and closes it with Escape", async () => {
    const user = userEvent.setup();
    render(<MobileNavigation />);

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });
    const servicesButton = within(navigation).getByRole("button", {
      name: "Services",
    });

    await user.click(servicesButton);

    expect(servicesButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "All services" })).toHaveAttribute(
      "href",
      "/services",
    );
    for (const { label, href } of serviceNavigation) {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        href,
      );
    }

    await user.keyboard("{Escape}");

    expect(servicesButton).toHaveAttribute("aria-expanded", "false");
    expect(servicesButton).toHaveFocus();
    expect(
      screen.queryByRole("link", { name: "All services" }),
    ).not.toBeInTheDocument();
  });

  it("marks the matching navigation group active on nested routes", async () => {
    const user = userEvent.setup();
    mockUsePathname.mockReturnValue("/services/website-development");
    render(<MobileNavigation />);

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });
    const servicesButton = within(navigation).getByRole("button", {
      name: "Services",
    });

    expect(servicesButton).toHaveClass("activeNavLink");
    await user.click(servicesButton);
    expect(
      screen.getByRole("link", {
        name: "Website Development & Landing Pages",
      }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(navigation).getByRole("link", { name: "Portfolio" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("marks the quote CTA active on its route", () => {
    mockUsePathname.mockReturnValue(siteQuoteCta.href);
    render(<MobileNavigation />);

    expect(
      screen.getByRole("link", { name: siteQuoteCta.label }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("moves focus into the mobile menu and returns it on Escape", async () => {
    const user = userEvent.setup();
    render(<MobileNavigation />);

    const menuButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });

    await user.click(menuButton);

    const mobileNavigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    const servicesButton = within(mobileNavigation).getByRole("button", {
      name: "Services",
    });
    expect(servicesButton).toHaveFocus();

    await user.click(servicesButton);

    expect(servicesButton).toHaveAttribute("aria-expanded", "true");
    expect(
      within(mobileNavigation).getByRole("link", { name: "All services" }),
    ).toBeVisible();

    await user.keyboard("{Escape}");

    expect(servicesButton).toHaveAttribute("aria-expanded", "false");
    expect(servicesButton).toHaveFocus();
    expect(
      within(mobileNavigation).queryByRole("link", { name: "All services" }),
    ).not.toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });

  it("renders a skip link to the main content target", () => {
    render(<SkipLink />);

    expect(
      screen.getByRole("link", { name: "Skip to main content" }),
    ).toHaveAttribute("href", "#main-content");
  });
});
