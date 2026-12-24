import styles from "./skip-link.module.css";

export function SkipLink() {
  return (
    <a className={styles.skipLink} href="#main-content">
      Skip to main content
    </a>
  );
}
