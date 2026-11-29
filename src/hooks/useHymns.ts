import { useEffect, useState } from "react";
import type { Hymn } from "@/types/hymn";

let cache: Hymn[] | null = null;

export function useHymns() {
  const [hymns, setHymns] = useState<Hymn[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cache) return;
    fetch("/hymns.json")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load hymns");
        return r.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!Array.isArray(data) || data.some((item) =>
          !item || !Number.isInteger(item.number) || item.number < 1 ||
          typeof item.title !== "string" || !item.title.trim() ||
          typeof item.lyrics !== "string" || !item.lyrics.trim()
        )) {
          throw new Error("The hymn library has invalid data. Please refresh or contact support.");
        }
        const numbers = data.map((item) => item.number);
        if (new Set(numbers).size !== numbers.length) {
          throw new Error("The hymn library contains duplicate hymn numbers.");
        }
        cache = data as Hymn[];
        setHymns(cache);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { hymns, loading, error };
}
