"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

export function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div className="border-t border-current/15">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.q} className="border-b border-current/15">
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={expanded}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold"
              >
                {item.q}
                <Plus aria-hidden className={`size-5 shrink-0 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              inert={!expanded}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 leading-relaxed opacity-80">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
