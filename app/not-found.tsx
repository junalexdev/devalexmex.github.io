import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" style={{ maxWidth: 720, margin: "0 auto", padding: "8rem 1.5rem" }}>
      <h1>Página no encontrada</h1>
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
