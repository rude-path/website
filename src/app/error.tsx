"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="container-x grid min-h-svh place-content-center gap-5 text-center">
      <h1 className="text-3xl font-bold">Что-то пошло не так</h1>
      <p className="text-muted">Попробуйте обновить страницу.</p>
      <button type="button" onClick={reset} className="btn btn-primary mx-auto">Повторить</button>
    </main>
  );
}
