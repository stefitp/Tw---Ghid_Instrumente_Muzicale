
import "dotenv/config";

import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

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
