"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const links = site.nav.map((item) => (
    <li key={item.id}>
      <a href={`/#${item.id}`} onClick={() => setOpen(false)} className="block py-3 text-muted transition-colors hover:text-fg lg:py-1">
        {item.label}
      </a>
    </li>
  ));

  return (
    <header
      className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md"
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-extrabold tracking-tighter">
          rude<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex gap-8 text-sm font-medium">{links}</ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Мобильная навигация" className="page-enter border-t border-line lg:hidden">
          <ul className="container-x py-3 text-lg font-medium">{links}</ul>
        </nav>
      )}
    </header>
  );
}
