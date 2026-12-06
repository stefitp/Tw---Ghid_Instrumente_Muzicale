
export const FAMILII = ["coarde", "suflat", "percutie"];

const NUME_MAX = 100;

// Validarea datelor pentru POST si PATCH.
export function valideazaInstrument(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  // Validare nume
  if (!partial || body.nume !== undefined) {
    if (
      typeof body.nume !== "string" ||
      body.nume.trim() === ""
    ) {
      erori.push("nume este obligatoriu");
    } else if (body.nume.trim().length > NUME_MAX) {
      erori.push(`nume are maximum ${NUME_MAX} de caractere`);
    } else {
      date.nume = body.nume.trim();
    }
  }

  // Validare familie
  if (!partial || body.familie !== undefined) {
    const f = body.familie ?? "coarde";

    if (!FAMILII.includes(f)) {
      erori.push(
        `familie trebuie sa fie una din: ${FAMILII.join(", ")}`
      );
    } else {
      date.familie = f;
    }
  }

  // Validare stare invatat
  if (body.invatat !== undefined) {
    if (typeof body.invatat !== "boolean") {
      erori.push("invatat trebuie sa fie true sau false");
    } else {
      date.invatat = body.invatat;
    }
  } else if (!partial) {
    date.invatat = false;
  }

  // Validare categorie
  if (!partial || body.categorie_id !== undefined) {
    const categorieId = body.categorie_id ?? null;

    if (
      categorieId !== null &&
      (!Number.isInteger(categorieId) || categorieId <= 0)
    ) {
      erori.push(
        "categorie_id trebuie sa fie un ID pozitiv sau null"
      );
    } else {
      date.categorie_id = categorieId;
    }
  }

  return { erori, date };
}

// Validarea ID-urilor din URL
export function parseId(value) {
  const id = Number(value);

  return Number.isInteger(id) && id > 0 ? id : null;
}
