"use client";

import { useMemo, useState } from "react";
import { TrainCard } from "@/components/TrainCard";
import { emptyFilters, TrainFilters, type TrainFiltersValue } from "@/components/TrainFilters";
import { filterTrains, type MonthOption, type Train } from "@/lib/trains";
import styles from "./Catalog.module.css";

type CatalogProps = {
  trains: Train[];
  regions: string[];
  months: MonthOption[];
};

export function Catalog({ trains, regions, months }: CatalogProps) {
  const [filters, setFilters] = useState<TrainFiltersValue>(emptyFilters);

  const visible = useMemo(() => filterTrains(trains, filters), [trains, filters]);

  return (
    <section>
      <h1 className={styles.intro}>Витрина туристических поездов</h1>
      <p className={styles.lead}>Маршруты выходного дня и круизы с ночёвкой в поезде.</p>
      <TrainFilters
        value={filters}
        regions={regions}
        months={months}
        onChange={setFilters}
      />
      {visible.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>Поезда не найдены. Измените фильтры или поисковый запрос.</p>
          <button type="button" className="btn" onClick={() => setFilters(emptyFilters)}>
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {visible.map((train) => (
            <TrainCard key={train.id} train={train} />
          ))}
        </div>
      )}
    </section>
  );
}
