import { Router } from "express";
import { parseId, valideazaInstrument } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let instrumente = [
  { id: 1, nume: "Classical Guitar", invatat: false, familie: "coarde" },
  { id: 2, nume: "Acoustic Piano", invatat: true, familie: "coarde" },
  { id: 3, nume: "Tenor Saxophone", invatat: false, familie: "suflat" },
  { id: 4, nume: "Acoustic Drum Kit", invatat: false, familie: "percutie" },
];
let nextId = 5;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = instrumente.findIndex((inst) => inst.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Instrumentul nu există" });
    return -1;
  }

  return index;
}

// GET /instrumente
router.get("/", (req, res) => {
  res.json(instrumente);
});

// GET /instrumente/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(instrumente[index]);
});

// POST /instrumente
router.post("/", (req, res) => {
  const { erori, date } = valideazaInstrument(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const instrument = { id: nextId++, ...date };
  instrumente.push(instrument);
  res.status(201).json(instrument);
});

// PATCH /instrumente/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaInstrument(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  instrumente[index] = { ...instrumente[index], ...date };
  res.json(instrumente[index]);
});

// DELETE /instrumente/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  instrumente.splice(index, 1);
  res.status(204).end();
});

export default router;