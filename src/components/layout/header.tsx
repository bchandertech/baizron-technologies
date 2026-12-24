import Link from "next/link";
import { siteIdentity } from "@/config/site";
import { Container } from "@/components/ui/container";
import { MobileNavigation } from "./mobile-navigation";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.headerInner}>
        <Link
          aria-label={`${siteIdentity.name} home`}
          className={styles.brand}
          href="/"
        >
          <span>{siteIdentity.name}</span>
        </Link>
        <MobileNavigation />
      </Container>
    </header>
  );
}
