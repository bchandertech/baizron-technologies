import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { HeroEnquiryForm } from "@/components/forms/hero-enquiry-form";

describe("HeroEnquiryForm", () => {
  it("shows clear required-field validation and keeps the form frontend-only", () => {
    render(<HeroEnquiryForm />);

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter your email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter your phone number.")).toBeInTheDocument();
    expect(
      screen.getByText("Consent is required before submission."),
    ).toBeInTheDocument();
  });

  it("shows an honest unconnected notice after valid frontend validation", () => {
    render(<HeroEnquiryForm />);

    fireEvent.change(screen.getByLabelText(/^Name/), {
      target: { value: "Alex Kumar" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.click(screen.getByLabelText(/i agree to the/i));
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(
      screen.getByText(
        "This preview is frontend-only and is not connected to submit enquiries yet.",
      ),
    ).toBeInTheDocument();
  });

  it("keeps the Hero enquiry form limited to four inputs and privacy consent", () => {
    render(<HeroEnquiryForm />);

    expect(screen.getByLabelText(/^Name/)).toBeInTheDocument();
    expect(screen.getByLabelText("Company Name")).toBeInTheDocument();
    expect(screen.getByLabelText(/^Email Address/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Phone Number/)).toBeInTheDocument();
    expect(screen.getByLabelText(/privacy policy/i)).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(4);
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("textbox", { name: /project requirements/i }),
    ).not.toBeInTheDocument();
  });
});
