import { siteIdentity } from "@/config/site";
import { Button } from "@/components/ui/button";
import type { ButtonSize, ButtonVariant } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import styles from "./page.module.css";

const variants = [
  { label: "Primary", variant: "primary" },
  { label: "Secondary", variant: "secondary" },
  { label: "Outline", variant: "outline" },
  { label: "Ghost", variant: "ghost" },
] satisfies ReadonlyArray<{ label: string; variant: ButtonVariant }>;

const sizes = [
  { label: "Small", size: "small" },
  { label: "Medium", size: "medium" },
  { label: "Large", size: "large" },
] satisfies ReadonlyArray<{ label: string; size: ButtonSize }>;

export default function Home() {
  if (process.env.NODE_ENV === "development") {
    return (
      <main className={styles.preview}>
        <header className={styles.header}>
          <strong>{siteIdentity.name}</strong>
          <span className={styles.previewLabel}>
            LOCAL PREVIEW · NOT FOR PRODUCTION
          </span>
        </header>

        <section className={styles.intro}>
          <p className={styles.eyebrow}>Sprint 2 · visual review</p>
          <h1>Review the proposed button direction</h1>
          <p>
            The palette and font pairing are approved. This local review board
            shows the component states and is excluded from the production
            export.
          </p>
        </section>

        <Section
          aria-labelledby="layout-title"
          spacing="compact"
          variant="soft"
          className="border-border border-y"
        >
          <Container>
            <h2
              id="layout-title"
              className="font-heading text-brand-navy mb-6 text-2xl"
            >
              Container and section layout
            </h2>
            <Container
              as="article"
              aria-label="Nested layout example"
              className="rounded-card border-border bg-surface-default border p-4 sm:p-6"
            >
              <p className="text-text-muted m-0">
                1200 px maximum content width · responsive safe gutters · nested
                content
              </p>
            </Container>
          </Container>
        </Section>

        <section className={styles.tokens} aria-labelledby="palette-title">
          <h2 id="palette-title">Proposed palette</h2>
          <ul className={styles.swatches}>
            {[
              ["Deep Navy", "#0B1220"],
              ["Royal Blue", "#2563EB"],
              ["Blue Hover", "#1D4ED8"],
              ["Light Slate", "#F1F5F9"],
              ["Off-white", "#F8FAFC"],
              ["White", "#FFFFFF"],
              ["Ink", "#0F172A"],
              ["Slate Text", "#475569"],
            ].map(([name, value]) => (
              <li className={styles.swatch} key={name}>
                <span
                  aria-hidden="true"
                  className={styles.swatchColor}
                  style={{ backgroundColor: value }}
                />
                <span>{name}</span>
                <code>{value}</code>
              </li>
            ))}
          </ul>
          <div className={styles.typeSample}>
            <div>
              <h3>Typography direction</h3>
              <p>Geist Sans headings · Inter body and controls</p>
            </div>
            <p>
              Approved variable WOFF2 fonts are self-hosted for static delivery.
            </p>
          </div>
        </section>

        <section className={styles.buttons} aria-labelledby="button-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Component proposal</p>
              <h2 id="button-title">Button variants and states</h2>
            </div>
            <p>
              Controls are visual examples only; they do not perform actions.
            </p>
          </div>

          <div className={styles.variantGrid}>
            {variants.map(({ label, variant }) => (
              <article className={styles.variantCard} key={label}>
                <h3>{label}</h3>
                <div className={styles.sizeRow}>
                  {sizes.map(({ label: sizeLabel, size }) => (
                    <Button key={size} variant={variant} size={size}>
                      {sizeLabel}
                    </Button>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.stateGrid}>
            <article className={styles.stateCard}>
              <h3>Disabled</h3>
              <Button disabled>Unavailable</Button>
            </article>
            <article className={styles.stateCard}>
              <h3>Loading</h3>
              <Button isLoading>Saving</Button>
            </article>
            <article className={styles.stateCard}>
              <h3>Leading icon</h3>
              <Button leadingIcon={<span>+</span>}>Add item</Button>
            </article>
            <article className={styles.stateCard}>
              <h3>Trailing icon</h3>
              <Button variant="outline" trailingIcon={<span>→</span>}>
                Continue
              </Button>
            </article>
            <article className={`${styles.stateCard} ${styles.fullWidthCard}`}>
              <h3>Full width</h3>
              <Button fullWidth>Request a Quote</Button>
            </article>
          </div>

          <p className={styles.reviewNote}>
            These examples use the approved shared design tokens and Button
            component. The review board is development-only, not production
            content.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <h1>{siteIdentity.name}</h1>
    </main>
  );
}
