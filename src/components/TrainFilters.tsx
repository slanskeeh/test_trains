import type { MonthOption } from "@/lib/trains";
import styles from "./TrainFilters.module.css";

export type TrainFiltersValue = {
  search: string;
  region: string;
  month: string;
};

export const emptyFilters: TrainFiltersValue = {
  search: "",
  region: "",
  month: "",
};

function isFiltersEmpty(value: TrainFiltersValue): boolean {
  return value.search === "" && value.region === "" && value.month === "";
}

type TrainFiltersProps = {
  value: TrainFiltersValue;
  regions: string[];
  months: MonthOption[];
  onChange: (value: TrainFiltersValue) => void;
};

export function TrainFilters({ value, regions, months, onChange }: TrainFiltersProps) {
  return (
    <form className={styles.filters} onSubmit={(event) => event.preventDefault()}>
      <label className={styles.field}>
        <span className={styles.label}>Поиск по названию</span>
        <input
          className={styles.control}
          type="search"
          placeholder="Например, Карелия"
          value={value.search}
          onChange={(event) => onChange({ ...value, search: event.target.value })}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Регион</span>
        <select
          className={styles.control}
          value={value.region}
          onChange={(event) => onChange({ ...value, region: event.target.value })}
        >
          <option value="">Все регионы</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Месяц отправления</span>
        <select
          className={styles.control}
          value={value.month}
          onChange={(event) => onChange({ ...value, month: event.target.value })}
        >
          <option value="">Все месяцы</option>
          {months.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.reset}
          disabled={isFiltersEmpty(value)}
          onClick={() => onChange(emptyFilters)}
        >
          Сбросить
        </button>
      </div>
    </form>
  );
}
