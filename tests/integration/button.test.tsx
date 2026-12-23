import { describe, expect, it, jest } from "@jest/globals";
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/button";
import type { ButtonSize, ButtonVariant } from "@/components/ui/button";
import styles from "@/components/ui/button.module.css";

describe("Button", () => {
  it("renders a semantic button with primary medium defaults", () => {
    render(<Button>Save changes</Button>);

    const button = screen.getByRole("button", { name: "Save changes" });

    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass(styles.button, styles.primary, styles.medium);
  });

  it.each<ButtonVariant>(["primary", "secondary", "outline", "ghost"])(
    "applies the %s variant",
    (variant) => {
      render(<Button variant={variant}>Action</Button>);

      expect(screen.getByRole("button", { name: "Action" })).toHaveClass(
        styles[variant],
      );
    },
  );

  it.each<ButtonSize>(["small", "medium", "large"])(
    "applies the %s size",
    (size) => {
      render(<Button size={size}>Action</Button>);

      expect(screen.getByRole("button", { name: "Action" })).toHaveClass(
        styles[size],
      );
    },
  );

  it("forwards native attributes and a ref", () => {
    const ref = createRef<HTMLButtonElement>();

    render(
      <Button
        ref={ref}
        aria-label="Submit enquiry"
        data-source="quote"
        name="submit"
        type="submit"
        value="send"
      >
        Send
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Submit enquiry" });

    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("name", "submit");
    expect(button).toHaveAttribute("value", "send");
    expect(button).toHaveAttribute("data-source", "quote");
    expect(ref.current).toBe(button);
  });

  it("calls its click handler and responds to Enter and Space", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(<Button onClick={onClick}>Continue</Button>);

    const button = screen.getByRole("button", { name: "Continue" });
    await user.tab();

    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("does not activate when disabled", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(
      <Button disabled onClick={onClick}>
        Unavailable
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Unavailable" });
    await user.click(button);

    expect(button).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("marks loading state busy, prevents duplicate activation, and keeps its name", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(
      <Button isLoading onClick={onClick}>
        Saving
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Saving" });
    await user.click(button);

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders optional decorative icons without changing the accessible name", () => {
    render(
      <Button
        leadingIcon={<span data-testid="leading-icon">+</span>}
        trailingIcon={<span data-testid="trailing-icon">→</span>}
      >
        Add item
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Add item" });

    expect(button).toContainElement(screen.getByTestId("leading-icon"));
    expect(button).toContainElement(screen.getByTestId("trailing-icon"));
    expect(screen.getByTestId("leading-icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByTestId("trailing-icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("supports full-width styling and caller-provided classes", () => {
    render(
      <Button className="custom-class" fullWidth>
        Request a Quote
      </Button>,
    );

    expect(screen.getByRole("button", { name: "Request a Quote" })).toHaveClass(
      styles.fullWidth,
      "custom-class",
    );
  });

  it("preserves caller-provided busy state when not loading", () => {
    render(<Button aria-busy="true">Working</Button>);

    expect(screen.getByRole("button", { name: "Working" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });
});
