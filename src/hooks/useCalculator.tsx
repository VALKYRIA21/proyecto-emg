import { useState, useEffect } from "react";
import { fetchExchangeRates, ExchangeRates } from "../api/exchangeRateService";

export const useCalculator = () => {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getRates = async () => {
      try {
        setLoading(true);
        const data = await fetchExchangeRates();
        setRates(data);
        setError(null);
      } catch (err) {
        setError("Error al cargar las tasas de cambio.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getRates();
  }, []);

  return {
    rates,
    loading,
    error,
    refreshRates: fetchExchangeRates,
  };
};
