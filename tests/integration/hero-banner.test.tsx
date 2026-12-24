import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { HeroBanner } from "@/components/sections/hero-banner";

describe("HeroBanner", () => {
  it("renders a continuous animated wall with all four artwork images", () => {
    render(<HeroBanner />);
    const wall = document.querySelector(
      '[aria-label="Animated vertical technology artwork"]',
    );

    expect(wall).not.toBeNull();
    expect(wall?.querySelectorAll('img[src^="/images/hero/"]')).toHaveLength(
      24,
    );
    expect(
      screen.queryByRole("button", { name: /next artwork|previous artwork/i }),
    ).not.toBeInTheDocument();
  });

  it("supports pausing and playing the continuous animation", () => {
    render(<HeroBanner />);
    const pauseButton = screen.getByRole("button", {
      name: "Pause Hero animation",
    });

    fireEvent.click(pauseButton);
    expect(
      screen.getByRole("button", { name: "Play Hero animation" }),
    ).toBeInTheDocument();
  });
});
