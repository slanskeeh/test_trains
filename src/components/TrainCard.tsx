import Link from "next/link";
import {
  formatDate,
  formatDuration,
  formatPrice,
  getNearestDeparture,
  getRouteSummary,
  type Train,
} from "@/lib/trains";
import styles from "./TrainCard.module.css";

type TrainCardProps = {
  train: Train;
};

export function TrainCard({ train }: TrainCardProps) {
  const nearest = getNearestDeparture(train);

  return (
    <article className={styles.card}>
      <Link href={`/trains/${train.id}`} className={styles.link}>
        <div className={styles.banner}>
          <span className={styles.region}>{train.region}</span>
        </div>
        <div className={styles.body}>
          <h2 className={styles.title}>{train.name}</h2>
          <p className={styles.route}>{getRouteSummary(train)}</p>
          <p className={styles.meta}>
            {formatDuration(train.duration_days)}
            {nearest ? ` · ближайшее отправление ${formatDate(nearest)}` : ""}
          </p>
          <div className={styles.footer}>
            <p className={styles.price}>от {formatPrice(train.price_from)}</p>
            <span className={styles.more}>Подробнее</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
