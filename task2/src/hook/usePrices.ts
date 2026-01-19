import { useEffect, useState } from "react";

interface PriceEntry {
  currency: string;
  price: number;
  date: string;
}

export const usePrices = () => {
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch("https://interview.switcheo.com/prices.json");
        const data: PriceEntry[] = await res.json();

        const map: Record<string, PriceEntry> = {};

        data.forEach((entry) => {
          const existing = map[entry.currency];
          if (!existing || new Date(entry.date) > new Date(existing.date)) {
            map[entry.currency] = entry;
          }
        });

        const final: Record<string, number> = {};
        Object.values(map).forEach((entry) => {
          if (entry.price > 0) {
            final[entry.currency] = entry.price;
          }
        });

        setPrices(final);
      } catch (err) {
        console.error("Failed to fetch prices", err);
        setError("Failed to load prices");
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, []);

  return { prices, loading, error };
};
