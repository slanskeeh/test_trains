import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        Прототип витрины туристических поездов. Данные условные.
      </div>
    </footer>
  );
}
