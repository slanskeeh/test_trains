import Link from "next/link";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo}>РЖД</span>
          <span className={styles.subtitle}>Туристические поезда</span>
        </Link>
        <Link href="/" className={styles.nav}>
          Витрина
        </Link>
      </div>
    </header>
  );
}
