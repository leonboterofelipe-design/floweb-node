import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { HomeController } from "./controllers/HomeController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos (CSS, imágenes)
app.use("/css", express.static(path.join(__dirname, "public/css")));
app.use(express.static(path.join(__dirname, "public")));

// Ruta principal orquestada por el controlador (SRP / DIP)
app.get("/", HomeController.getHomePage);

// Iniciar servidor localmente
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Servidor FloWeb escuchando en http://localhost:${PORT}`);
  });
}

// Exportación requerida para funciones serverless en Vercel
export default app;