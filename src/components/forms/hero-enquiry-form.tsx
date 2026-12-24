"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";
import styles from "./hero-enquiry-form.module.css";

type EnquiryFields = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  consent: boolean;
};

type EnquiryErrors = Partial<
  Record<"fullName" | "email" | "phone" | "consent", string>
>;

const initialFields: EnquiryFields = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  consent: false,
};

function validateFields(fields: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!fields.fullName.trim()) {
    errors.fullName = "Enter your name.";
  }
  if (!fields.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!fields.phone.trim()) {
    errors.phone = "Enter your phone number.";
  }
  if (!fields.consent) {
    errors.consent = "Consent is required before submission.";
  }

  return errors;
}

export function HeroEnquiryForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [notice, setNotice] = useState("");

  function updateField(field: keyof EnquiryFields, value: string | boolean) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateFields(fields);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setNotice("Please correct the highlighted fields.");
      return;
    }

    setNotice(
      "This preview is frontend-only and is not connected to submit enquiries yet.",
    );
  }

  return (
    <form
      aria-labelledby="hero-enquiry-title"
      className={styles.form}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className={styles.formHeading}>
        <h2 id="hero-enquiry-title">Request a Free Consultation</h2>
      </div>

      {notice ? (
        <p aria-live="polite" className={styles.notice}>
          {notice}
        </p>
      ) : null}

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="hero-full-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            aria-describedby={
              errors.fullName ? "hero-full-name-error" : undefined
            }
            aria-invalid={Boolean(errors.fullName)}
            id="hero-full-name"
            name="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            required
            type="text"
            value={fields.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
          />
          {errors.fullName ? (
            <span className={styles.error} id="hero-full-name-error">
              {errors.fullName}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="hero-company-name">Company Name</label>
          <input
            id="hero-company-name"
            name="companyName"
            autoComplete="organization"
            placeholder="Enter your company name (optional)"
            type="text"
            value={fields.companyName}
            onChange={(event) => updateField("companyName", event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="hero-email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            aria-describedby={errors.email ? "hero-email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            id="hero-email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            type="email"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
          {errors.email ? (
            <span className={styles.error} id="hero-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="hero-phone">
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            aria-describedby={errors.phone ? "hero-phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
            id="hero-phone"
            name="phone"
            autoComplete="tel"
            placeholder="Enter your phone number"
            required
            type="tel"
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
          {errors.phone ? (
            <span className={styles.error} id="hero-phone-error">
              {errors.phone}
            </span>
          ) : null}
        </div>

        <div className={styles.consent}>
          <input
            aria-describedby={errors.consent ? "hero-consent-error" : undefined}
            aria-invalid={Boolean(errors.consent)}
            id="hero-consent"
            name="consent"
            required
            type="checkbox"
            checked={fields.consent}
            onChange={(event) => updateField("consent", event.target.checked)}
          />
          <label htmlFor="hero-consent">
            I agree to the <Link href="/privacy">privacy policy</Link>.
          </label>
          {errors.consent ? (
            <span className={styles.error} id="hero-consent-error">
              {errors.consent}
            </span>
          ) : null}
        </div>

        <button className={styles.submitButton} type="submit">
          Submit
        </button>
      </div>
    </form>
  );
}
