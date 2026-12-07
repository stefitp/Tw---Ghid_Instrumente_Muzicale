
import "dotenv/config";

import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Verificam daca secretul JWT exista si are minimum 32 de caractere
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET lipseste sau este prea scurt (minimum 32 de caractere).");
  process.exit(1);
}

async function pornesteServerul() {
  try {
    // Verificam daca backendul se poate conecta la MariaDB
    await pool.query("SELECT 1");

    console.log("Conectat cu succes la MariaDB!");

    app.listen(PORT, () => {
      console.log(`API pornit pe http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Eroare la conectarea cu MariaDB:", error.message);
    process.exit(1);
  }
}

pornesteServerul();
