import axios from "axios";
import baseURL from "./config";

// Se crea una instancia de Axios para luego ser exportada
export const dolarApi = axios.create({
  baseURL,
});
