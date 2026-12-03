import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "firebase/ai";
import { app } from "./firebase";

const ia = getAI(app, { backend: new GoogleAIBackend() });
const model = getGenerativeModel(ia, { model: "gemini-3.5-flash-lite" });

export async function recomendar(mensaje) {
  const prompt =
    "Sos un recomendador de recetas dentro de una página web. " +
    "Respondé en texto plano, en español y en menos de 80 palabras. " +
    "No inventes recetas fuera de las proporcionadas: " +
    mensaje;

  try {
    const respuesta = await model.generateContent(prompt);
    return respuesta.response.text();
  } catch (error) {
    console.error("Detalle IA:", error);
    if (error?.message?.includes("429") || error?.message?.includes("quota")) {
      throw new Error("Se alcanzó el límite gratuito de consultas a la IA. Intentá de nuevo en unos minutos.");
    }
    throw new Error("No se pudo obtener una recomendación en este momento.");
  }
}