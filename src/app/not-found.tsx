import type { Metadata } from "next";
import Link from "next/link";
import { siteIdentity, siteNavigation } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Heading, Text } from "@/components/ui/typography";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `Page not found | ${siteIdentity.name}`,
  description: "The page you requested could not be found.",
};

const recoveryLinks = [
  { label: "Home", href: "/" },
  ...siteNavigation.filter(
    ({ label }) => label === "Services" || label === "Contact",
  ),
];

export default function NotFound() {
  return (
    <main
      aria-labelledby="not-found-title"
      className={styles.page}
      id="main-content"
      tabIndex={-1}
    >
      <Container className={styles.content}>
        <p aria-hidden="true" className={styles.code}>
          404
        </p>
        <Heading
          className={styles.title}
          id="not-found-title"
          level={1}
          variant="display"
        >
          Page not found
        </Heading>
        <Text className={styles.description}>
          The page you requested could not be found. Try one of these
          destinations instead.
        </Text>
        <nav aria-label="Helpful links">
          <ul className={styles.links}>
            {recoveryLinks.map(({ href, label }, index) => (
              <li key={href}>
                <Link
                  className={
                    index === 0 ? styles.primaryLink : styles.secondaryLink
                  }
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </main>
  );
}
