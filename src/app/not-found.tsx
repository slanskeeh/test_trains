import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <h1>Страница не найдена</h1>
      <p>Такого поезда нет в витрине.</p>
      <Link href="/" className="btn">
        К витрине
      </Link>
    </div>
  );
}
