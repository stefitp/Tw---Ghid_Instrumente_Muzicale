
import { Router } from "express";
import { pool } from "../db.js";
import {
  parseId,
  valideazaInstrument,
} from "../validation.js";

const router = Router();

// Interogare comuna pentru instrumente si categorii.
const SELECT_INSTRUMENT = `
  SELECT
    i.id,
    i.user_id,
    i.categorie_id,
    i.nume,
    i.familie,
    i.invatat,
    i.created_at,
    c.nume AS categorie_nume
  FROM instrumente i
  LEFT JOIN categorii c
    ON c.id = i.categorie_id
`;

// Convertim BOOLEAN din MariaDB in true/false.
function mapInstrument(row) {
  return {
    ...row,
    invatat: Boolean(row.invatat),
  };
}

// Cauta un instrument dupa ID si utilizator.
async function getInstrument(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_INSTRUMENT}
     WHERE i.id = ? AND i.user_id = ?`,
    [id, userId]
  );

  return rows.length ? mapInstrument(rows[0]) : null;
}

// GET /instrumente
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_INSTRUMENT}
     WHERE i.user_id = ?
     ORDER BY i.id`,
    [req.user.id]
  );

  res.json(rows.map(mapInstrument));
});

// GET /instrumente/:id
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    return res.status(400).json({
      error: "Id invalid",
    });
  }

  const instrument = await getInstrument(id, req.user.id);

  if (!instrument) {
    return res.status(404).json({
      error: "Instrumentul nu există",
    });
  }

  res.json(instrument);
});

// POST /instrumente
router.post("/", async (req, res) => {
  const { erori, date } = valideazaInstrument(
    req.body ?? {}
  );

  if (erori.length > 0) {
    return res.status(400).json({
      error: erori.join("; "),
    });
  }

  const [result] = await pool.query(
    `INSERT INTO instrumente
      (user_id, categorie_id, nume, familie, invatat)
     VALUES (?, ?, ?, ?, ?)`,
    [
      req.user.id,
      date.categorie_id,
      date.nume,
      date.familie,
      date.invatat,
    ]
  );

  const instrument = await getInstrument(
    result.insertId,
    req.user.id
  );

  res.status(201).json(instrument);
});

// PATCH /instrumente/:id
router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    return res.status(400).json({
      error: "Id invalid",
    });
  }

  const instrument = await getInstrument(id, req.user.id);

  if (!instrument) {
    return res.status(404).json({
      error: "Instrumentul nu există",
    });
  }

  const { erori, date } = valideazaInstrument(
    req.body ?? {},
    { partial: true }
  );

  if (erori.length > 0) {
    return res.status(400).json({
      error: erori.join("; "),
    });
  }

  const coloane = Object.keys(date);

  if (coloane.length === 0) {
    return res.status(400).json({
      error: "Nimic de actualizat",
    });
  }

  const set = coloane
    .map((col) => `${col} = ?`)
    .join(", ");

  await pool.query(
    `UPDATE instrumente
     SET ${set}
     WHERE id = ? AND user_id = ?`,
    [
      ...coloane.map((col) => date[col]),
      id,
      req.user.id,
    ]
  );

  res.json(await getInstrument(id, req.user.id));
});

// DELETE /instrumente/:id
router.delete("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    return res.status(400).json({
      error: "Id invalid",
    });
  }

  const instrument = await getInstrument(id, req.user.id);

  if (!instrument) {
    return res.status(404).json({
      error: "Instrumentul nu există",
    });
  }

  await pool.query(
    `DELETE FROM instrumente
     WHERE id = ? AND user_id = ?`,
    [id, req.user.id]
  );

  res.status(204).end();
});

export default router;
