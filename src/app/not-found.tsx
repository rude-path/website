import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x grid min-h-svh place-content-center gap-5 text-center">
      <p className="text-8xl font-extrabold tracking-tighter">404</p>
      <h1 className="text-xl text-muted">Такой страницы нет</h1>
      <Link href="/" className="btn btn-primary mx-auto">На главную</Link>
    </main>
  );
}
