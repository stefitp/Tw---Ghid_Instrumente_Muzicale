// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const FAMILII = ["coarde", "suflat", "percutie"];
const NUME_MAX = 100;

// partial: true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaInstrument(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.nume !== undefined) {
    if (typeof body.nume !== "string" || body.nume.trim() === "") {
      erori.push("nume este obligatoriu");
    } else if (body.nume.trim().length > NUME_MAX) {
      erori.push(`nume are maximum ${NUME_MAX} de caractere`);
    } else {
      date.nume = body.nume.trim();
    }
  }

  if (!partial || body.familie !== undefined) {
    const f = body.familie ?? "coarde";
    if (!FAMILII.includes(f)) {
      erori.push(`familie trebuie să fie una din: ${FAMILII.join(", ")}`);
    } else {
      date.familie = f;
    }
  }

  if (body.invatat !== undefined) {
    if (typeof body.invatat !== "boolean") {
      erori.push("invatat trebuie să fie true sau false");
    } else {
      date.invatat = body.invatat;
    }
  } else if (!partial) {
    date.invatat = false;
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}