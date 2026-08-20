import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatDate,
  formatDuration,
  formatPrice,
  getTrainById,
  getTrains,
  getRouteSummary,
} from "@/lib/trains";
import styles from "./page.module.css";

type TrainPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getTrains().map((train) => ({ id: train.id }));
}

export async function generateMetadata({ params }: TrainPageProps) {
  const { id } = await params;
  const train = getTrainById(id);

  return {
    title: train ? `${train.name} — туристический поезд` : "Поезд не найден",
  };
}

export default async function TrainPage({ params }: TrainPageProps) {
  const { id } = await params;
  const train = getTrainById(id);

  if (!train) {
    notFound();
  }

  return (
    <article className={`container ${styles.page}`}>
      <Link href="/" className={`btn-ghost ${styles.back}`}>
        ← К витрине
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroTop}>
          <div>
            <span className={styles.region}>{train.region}</span>
            <h1 className={styles.title}>{train.name}</h1>
            <p className={styles.route}>
              {getRouteSummary(train)} · {formatDuration(train.duration_days)}
            </p>
          </div>
          <div className={styles.priceBox}>
            <span className={styles.priceLabel}>Цена от</span>
            <span className={styles.price}>{formatPrice(train.price_from)}</span>
            <a
              className={styles.buy}
              href={train.buy_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Купить билет
            </a>
          </div>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>О маршруте</h2>
          <p className={styles.description}>{train.description}</p>
          <p className={styles.meta}>
            Полный маршрут: {train.route.join(" → ")}
          </p>
          <div className={styles.tags}>
            {train.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </section>

        <aside className={styles.sidebar}>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Даты отправления</h2>
            <ul className={styles.list}>
              {train.departures.map((date) => (
                <li key={date}>{formatDate(date)}</li>
              ))}
            </ul>
          </section>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Экскурсии</h2>
            <ul className={styles.list}>
              {train.excursions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}
