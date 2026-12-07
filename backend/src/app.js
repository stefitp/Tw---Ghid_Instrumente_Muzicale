
import express from "express";
import cors from "cors";

import instrumenteRouter from "./routes/instrumente.js";
import categoriiRouter from "./routes/categorii.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

// Verificare server
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Rutele publice de autentificare
app.use("/auth", authRouter);

// Rutele protejate - necesita token JWT valid
app.use("/instrumente", requireAuth, instrumenteRouter);

// Rutele categoriilor
app.use("/categorii", categoriiRouter);

// Ruta inexistenta
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta nu există",
  });
});

// Tratarea erorilor
app.use((err, req, res, next) => {
  if (
    err.code === "ER_NO_REFERENCED_ROW_2" ||
    err.code === "ER_NO_REFERENCED_ROW"
  ) {
    return res.status(400).json({
      error: "Categoria selectata nu exista",
    });
  }

  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: status === 500 ? "Eroare internă" : err.message,
  });
});

export default app;
