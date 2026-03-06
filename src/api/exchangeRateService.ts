import axios from "axios";

export interface ExchangeRates {
  bcv_usd: number;
  bcv_eur: number;
  binance_ves: number;
  lastUpdated?: string;
}

const DOLAR_API_BASE = "https://ve.dolarapi.com/v1/dolares";
const EURO_API_BASE = "https://ve.dolarapi.com/v1/euros";
const CACHE_KEY = "emg_exchange_rates";
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

export const fetchExchangeRates = async (
  forceRefresh = false,
): Promise<ExchangeRates> => {
  console.log("EMG: Iniciando carga de tasas de cambio...");

  try {
    // 1. Check Cache
    if (!forceRefresh) {
      const cachedData = localStorage.getItem(CACHE_KEY);
      if (cachedData) {
        const { rates, timestamp } = JSON.parse(cachedData);
        if (Date.now() - timestamp < CACHE_DURATION && rates.bcv_usd > 0) {
          console.log("EMG: Usando tasas desde caché.");
          return rates;
        }
      }
    }

    let bcv_usd = 0;
    let bcv_eur = 0;
    let binance_ves = 0;

    // 2. Fetch BCV USD
    try {
      const resp = await axios.get(`${DOLAR_API_BASE}/bcv`);
      bcv_usd = resp.data.promedio || resp.data.price || 0;
      console.log(`EMG: Tasa BCV USD cargada (${bcv_usd})`);
    } catch (e) {
      console.warn(
        "EMG: Falló carga directa de BCV USD, intentando lista general...",
        e,
      );
      try {
        const resp = await axios.get(DOLAR_API_BASE);
        const bcvData = resp.data.find(
          (d: any) => d.fuente === "BCV" || d.name === "BCV",
        );
        if (bcvData) bcv_usd = bcvData.promedio || bcvData.price || 0;
      } catch (innerE) {
        console.error("EMG: Error crítico cargando BCV USD:", innerE);
      }
    }

    // 3. Fetch BCV EUR
    try {
      const resp = await axios.get(`${EURO_API_BASE}/bcv`);
      bcv_eur = resp.data.promedio || resp.data.price || 0;
      console.log(`EMG: Tasa BCV EUR cargada (${bcv_eur})`);
    } catch (e) {
      console.warn(
        "EMG: Falló carga directa de BCV EUR, intentando lista general...",
        e,
      );
      try {
        const resp = await axios.get(EURO_API_BASE);
        const bcvData = resp.data.find(
          (d: any) => d.fuente === "BCV" || d.name === "BCV",
        );
        if (bcvData) bcv_eur = bcvData.promedio || bcvData.price || 0;
      } catch (innerE) {
        console.error("EMG: Error crítico cargando BCV EUR:", innerE);
      }
    }

    // 4. Fetch Binance P2P (Silencioso porque suele fallar por CORS en navegador)
    try {
      const binanceRes = await axios.post(
        "https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search",
        {
          asset: "USDT",
          fiat: "VES",
          merchantCheck: false,
          page: 1,
          payTypes: [],
          publisherType: null,
          rows: 5,
          tradeType: "BUY",
        },
      );
      if (binanceRes.data?.data?.length > 0) {
        binance_ves = parseFloat(binanceRes.data.data[0].adv.price);
        console.log(`EMG: Tasa Binance cargada (${binance_ves})`);
      }
    } catch (error) {
      console.warn("EMG: Binance P2P no disponible (CORS).");
    }

    // Si al menos tenemos el dólar BCV, podemos continuar
    if (bcv_usd === 0) {
      throw new Error("No se pudo obtener ninguna tasa válida del BCV.");
    }

    const newRates: ExchangeRates = {
      bcv_usd,
      bcv_eur: bcv_eur || bcv_usd * 1.08, // Fallback aproximado si el Euro falla
      binance_ves: binance_ves || bcv_usd * 1.1, // Fallback aproximado si Binance falla
      lastUpdated: new Date().toISOString(),
    };

    // 5. Save to Cache
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        rates: newRates,
        timestamp: Date.now(),
      }),
    );

    return newRates;
  } catch (error) {
    console.error("EMG: Error general en fetchExchangeRates:", error);

    // Fallback absoluto al caché
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
      console.log("EMG: Error detectado, usando último caché disponible.");
      return JSON.parse(cachedData).rates;
    }

    throw error;
  }
};
