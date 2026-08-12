"use client";

import { useState } from "react";

export function RatingStars({
  valor,
  onSelect,
  soloLectura = false,
}: {
  valor: number;
  onSelect?: (n: number) => void;
  soloLectura?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => {
        const activo = (hover ?? valor) >= n;
        return (
          <button
            key={n}
            type="button"
            disabled={soloLectura}
            onClick={() => onSelect?.(n)}
            onMouseEnter={() => !soloLectura && setHover(n)}
            onMouseLeave={() => !soloLectura && setHover(null)}
            className={`text-xl leading-none transition ${
              activo ? "text-amber-500" : "text-slate-300"
            } ${soloLectura ? "cursor-default" : "cursor-pointer"}`}
            aria-label={`${n} estrellas`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
