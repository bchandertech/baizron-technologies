import Link from "next/link";
import { siteIdentity, siteNavigation, siteQuoteCta } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/typography";
import styles from "./footer.module.css";

const navigationLinks = siteNavigation.filter(
  ({ label }) => label !== "Contact",
);
const contactLinks = siteNavigation.filter(({ label }) => label === "Contact");
const serviceAreas = [
  { label: "Burari", href: "/locations/burari" },
  { label: "Delhi NCR", href: "/locations/delhi-ncr" },
] as const;
const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export function Footer() {
  return (
    <footer aria-label="Site footer" className={styles.footer}>
      <Container className={styles.footerGrid}>
        <div className={styles.brandColumn}>
          <Link
            aria-label={`${siteIdentity.name} home`}
            className={styles.brand}
            href="/"
          >
            {siteIdentity.name}
          </Link>
          <Link className={styles.quoteLink} href={siteQuoteCta.href}>
            {siteQuoteCta.label}
          </Link>
        </div>

        <nav aria-label="Footer navigation" className={styles.linkGroup}>
          <Heading className={styles.groupHeading} level={2} variant="compact">
            Explore
          </Heading>
          <ul className={styles.linkList}>
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <Link className={styles.link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer contact links" className={styles.linkGroup}>
          <Heading className={styles.groupHeading} level={2} variant="compact">
            Contact
          </Heading>
          <ul className={styles.linkList}>
            {contactLinks.map(({ href, label }) => (
              <li key={href}>
                <Link className={styles.link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Service area links" className={styles.linkGroup}>
          <Heading className={styles.groupHeading} level={2} variant="compact">
            Service areas
          </Heading>
          <ul className={styles.linkList}>
            {serviceAreas.map(({ href, label }) => (
              <li key={href}>
                <Link className={styles.link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal links" className={styles.linkGroup}>
          <Heading className={styles.groupHeading} level={2} variant="compact">
            Legal
          </Heading>
          <ul className={styles.linkList}>
            {legalLinks.map(({ href, label }) => (
              <li key={href}>
                <Link className={styles.link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className={styles.footerBottom}>
        <Container className={styles.footerBottomInner}>
          <p>
            © {new Date().getFullYear()} {siteIdentity.name}
          </p>
        </Container>
      </div>
    </footer>
  );
}
