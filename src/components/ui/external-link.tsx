import type { ComponentProps } from "react";

/** Внешние ссылки всегда без доступа к window.opener и без referrer. */
export function ExternalLink(props: Omit<ComponentProps<"a">, "target" | "rel">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
