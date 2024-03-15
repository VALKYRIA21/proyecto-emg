import { useEffect, useState } from "react";
import { dolarApi } from "../api";

// Props, service detalles, priceService, nameService entre otros
interface Props {
  numberTest: number;
}

export const CalculatorServices = ({ numberTest }: Props) => {
  //useState
  const [valorUSD, setValorUSD] = useState(null);

  // Cargo la data traida desde el api
  const cargarPriceDolar = async () => {
    try {
      const resp = await dolarApi.get("/dollar/page?page=bcv");
      setValorUSD(resp.data.monitors.usd.price);
    } catch (error) {
      console.error("Error al hacer la solicitud:", error);
    }
  };

  //useEffect
  useEffect(() => {
    cargarPriceDolar();
  });

  // Convert to number valorUSD el cual viene como string
  const comvertDolarUSDToNumber = Number(valorUSD);

  // Creacion del component
  return (
    <>
      <h1>{numberTest * comvertDolarUSDToNumber}</h1>
    </>
  );
};
