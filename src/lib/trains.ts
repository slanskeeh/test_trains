import data from "../../trains.json";

export type Train = {
  id: string;
  name: string;
  region: string;
  route: string[];
  duration_days: number;
  departures: string[];
  price_from: number;
  tags: string[];
  description: string;
  excursions: string[];
  buy_url: string;
};

export type MonthOption = {
  value: string;
  label: string;
};

const trains: Train[] = data.trains;

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const priceFormatter = new Intl.NumberFormat("ru-RU");

function toUtcDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function todayUtc(): Date {
  const now = new Date();
  return new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
  );
}

export function getTrains(): Train[] {
  return trains;
}

export function getTrainById(id: string): Train | undefined {
  return trains.find((train) => train.id === id);
}

export function getRouteSummary(train: Train): string {
  const first = train.route[0];
  const last = train.route[train.route.length - 1];
  return `${first} → ${last}`;
}

export function getNearestDeparture(train: Train, from = todayUtc()): string | null {
  const upcoming = train.departures.find((iso) => toUtcDate(iso) >= from);
  return upcoming ?? null;
}

export function formatDate(iso: string): string {
  return dateFormatter.format(toUtcDate(iso));
}

export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} ₽`;
}

export function formatDuration(days: number): string {
  const mod10 = days % 10;
  const mod100 = days % 100;
  let word = "дней";

  if (mod10 === 1 && mod100 !== 11) {
    word = "день";
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    word = "дня";
  }

  return `${days} ${word}`;
}

export function getRegions(): string[] {
  return [...new Set(trains.map((train) => train.region))];
}

export function getMonths(): MonthOption[] {
  const unique = [...new Set(trains.flatMap((train) => train.departures.map(toYearMonth)))];
  unique.sort();

  return unique.map((value) => {
    const [year, month] = value.split("-").map(Number);
    const label = monthFormatter.format(new Date(Date.UTC(year, month - 1, 1)));
    return { value, label };
  });
}

export function toYearMonth(iso: string): string {
  return iso.slice(0, 7);
}

export function filterTrains(
  list: Train[],
  query: { search: string; region: string; month: string },
): Train[] {
  const search = query.search.trim().toLowerCase();

  return list.filter((train) => {
    const matchesSearch = search === "" || train.name.toLowerCase().includes(search);
    const matchesRegion = query.region === "" || train.region === query.region;
    const matchesMonth =
      query.month === "" || train.departures.some((iso) => toYearMonth(iso) === query.month);

    return matchesSearch && matchesRegion && matchesMonth;
  });
}
