import React, { useState, useEffect } from "react";
import { useCalculator } from "../hooks/useCalculator";
import "../css/calculator.css";

export const ExchangeCalculatorSection = () => {
  const { rates, loading, error } = useCalculator();
  const [amount, setAmount] = useState<number | string>(1);
  const [currency, setCurrency] = useState<"USD" | "EUR" | "USDT">("USD");
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    if (rates) {
      const value =
        typeof amount === "string" ? parseFloat(amount) || 0 : amount;
      let rate = 0;
      if (currency === "USD") rate = rates.bcv_usd;
      else if (currency === "EUR") rate = rates.bcv_eur;
      else if (currency === "USDT") rate = rates.binance_ves;

      setResult(value * rate);
    }
  }, [amount, currency, rates]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d*$/.test(val)) {
      setAmount(val);
    }
  };

  return (
    <section
      className="calculator-section"
      id="calculator"
    >
      <div className="calculator-wrapper reveal">
        <div className="section-title-wrapper left">
          <h2 className="section-title text-white">Calculadora de Divisas</h2>
          <div className="title-line white-line"></div>
        </div>

        <div className="calculator-container">
          {/* Dashboard de Tasas */}
          <div className="rates-dashboard">
            <div className="rate-card">
              <span className="rate-label">BCV USD</span>
              <span className="rate-value">
                {loading ? "..." : rates?.bcv_usd.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="rate-card">
              <span className="rate-label">BCV EUR</span>
              <span className="rate-value">
                {loading ? "..." : rates?.bcv_eur.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="rate-card highlighted">
              <span className="rate-label">Binance P2P</span>
              <span className="rate-value">
                {loading ? "..." : rates?.binance_ves.toFixed(2) || "0.00"}
              </span>
            </div>
          </div>

          {/* Interface del Conversor */}
          <div className="converter-card">
            <div className="converter-header">
              <h3>Convertir a Bolívares (VES)</h3>
              {rates?.lastUpdated && (
                <span className="last-updated">
                  Actualizado:{" "}
                  {new Date(rates.lastUpdated).toLocaleTimeString()}
                </span>
              )}
            </div>

            <div className="converter-body">
              <div className="input-group">
                <label>Monto</label>
                <input
                  type="text"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="0.00"
                />
              </div>

              <div className="input-group">
                <label>Moneda</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as any)}
                >
                  <option value="USD">Dólar BCV</option>
                  <option value="EUR">Euro BCV</option>
                  <option value="USDT">USDT Binance</option>
                </select>
              </div>

              <div className="divider-icon">⇅</div>

              <div className="result-group">
                <label>Total en Bolívares</label>
                <div className="result-display">
                  {loading
                    ? "Calculando..."
                    : `Bs. ${result.toLocaleString("es-VE", { minimumFractionDigits: 2 })}`}
                </div>
              </div>
            </div>

            {error && <p className="calc-error">{error}</p>}
          </div>
        </div>
      </div>
    </section>
  );
};
