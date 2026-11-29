import express from "express";
import cors from "cors";
import instrumenteRouter from "./routes/instrumente.js";

const app = express();

// CORS: permite cererile din frontendul React (:5173) către backend (:3001)
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

// Transformă corpul JSON al cererii în req.body
app.use(express.json());

// Verificare rapidă că serverul rulează
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Rutele resursei principale
app.use("/instrumente", instrumenteRouter);

// Rută necunoscută (404)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu există" });
});

// Tratare centralizată a erorilor
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;