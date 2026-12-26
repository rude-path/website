"use client";

import { useState } from "react";
import { treatments } from "@/content/cosmetologist";

/** Интерфейс записи без отправки: данные никуда не уходят и об этом сказано прямо. */
export function BookingDemo() {
  const [chosen, setChosen] = useState<string | null>(null);
  return (
    <div className="rounded-3xl bg-[#fbf3f0] p-6 text-[#3b2c2e] sm:p-9">
      <h3 className="font-serif text-3xl">Выберите услугу</h3>
      <div role="group" aria-label="Услуга" className="mt-6 flex flex-wrap gap-2">
        {treatments.map((t) => (
          <button key={t.title} type="button" aria-pressed={chosen === t.title} onClick={() => setChosen(t.title)}
            className="rounded-full border border-[#cfb4ac] px-4 py-2 text-left text-sm transition-colors aria-pressed:border-[#7a4a4f] aria-pressed:bg-[#7a4a4f] aria-pressed:text-white">
            {t.title}
          </button>
        ))}
      </div>
      <p role="status" className="mt-6 min-h-12 text-[#6d585a]">
        {chosen ? `Выбрано: «${chosen}». Это демо — запись не создаётся и данные не отправляются.` : "Запись в демо-версии отключена."}
      </p>
    </div>
  );
}
