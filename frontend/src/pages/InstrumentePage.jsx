
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import InstrumentList from "../components/InstrumentList.jsx";
import InstrumentForm from "../components/InstrumentForm.jsx";

import {
  createInstrument,
  deleteInstrument,
  fetchInstrumente,
  fetchCategorii,
  updateInstrument,
} from "../api.js";

import styles from "./InstrumentePage.module.css";

function playRouletteChime() {
  try {
    const AudioContext =
      window.AudioContext || window.webkitAudioContext;

    const ctx = new AudioContext();

    [392.0, 493.88, 587.33, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(
        freq,
        ctx.currentTime + i * 0.07
      );

      gain.gain.setValueAtTime(
        0.12,
        ctx.currentTime + i * 0.07
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + i * 0.07 + 0.35
      );

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + i * 0.07);
      osc.stop(ctx.currentTime + i * 0.07 + 0.38);
    });
  } catch {
    // Fallback daca browserul nu suporta AudioContext.
  }
}

export default function InstrumentePage() {
  const {
    instrumente,
    setInstrumente,
    progressMap,
  } = useOutletContext();

  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [highlightedId, setHighlightedId] = useState(null);
  const [rouletteMsg, setRouletteMsg] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [dateInstrumente, dateCategorii] =
          await Promise.all([
            fetchInstrumente(),
            fetchCategorii(),
          ]);

        if (!ignore) {
          setInstrumente(dateInstrumente);
          setCategorii(dateCategorii);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [setInstrumente]);

  async function handleAdd(nouInstrument) {
    const creat = await createInstrument(nouInstrument);

    setInstrumente((prev) => [...prev, creat]);
  }

  async function handleToggle(id) {
    const instrument = instrumente.find(
      (inst) => inst.id === id
    );

    try {
      const actualizat = await updateInstrument(id, {
        invatat: !instrument.invatat,
      });

      setInstrumente((prev) =>
        prev.map((inst) =>
          inst.id === id ? actualizat : inst
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteInstrument(id);

      setInstrumente((prev) =>
        prev.filter((inst) => inst.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  function handleRandomPractice() {
    const candidates = instrumente.filter(
      (i) => !i.invatat
    );

    const pool =
      candidates.length > 0 ? candidates : instrumente;

    if (pool.length === 0) return;

    const chosen =
      pool[Math.floor(Math.random() * pool.length)];

    setFamilyFilter("all");
    setStatusFilter("all");
    setSearchTerm("");
    setHighlightedId(chosen.id);

    setRouletteMsg(
      `Today's Practice Pick: ${chosen.nume}!`
    );

    playRouletteChime();

    setTimeout(() => {
      setHighlightedId(null);
    }, 3200);
  }

  const filteredInstrumente = instrumente.filter((inst) => {
    const matchesSearch = inst.nume
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesFamily =
      familyFilter === "all" ||
      inst.familie === familyFilter;

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "learned" && inst.invatat) ||
      (statusFilter === "active" && !inst.invatat);

    return (
      matchesSearch &&
      matchesFamily &&
      matchesStatus
    );
  });

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Add Instrument</h2>

        <InstrumentForm
          onAdd={handleAdd}
          categorii={categorii}
        />
      </section>

      <section className="panel">
        <div className={styles.collectionHeader}>
          <h2 className={styles.noBorderTitle}>
            My Collection
          </h2>

          {instrumente.length > 0 && (
            <button
              type="button"
              onClick={handleRandomPractice}
              className={styles.rouletteBtn}
            >
              🎲 Practice Roulette
            </button>
          )}
        </div>

        {rouletteMsg && (
          <div className={styles.rouletteBanner}>
            <span>🎯 {rouletteMsg}</span>

            <button
              type="button"
              onClick={() => setRouletteMsg("")}
              className={styles.closeBanner}
              aria-label="Close banner"
            >
              ✕
            </button>
          </div>
        )}

        <div className={styles.toolbar}>
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="🔍 Search instruments..."
            className={styles.searchInput}
          />

          <div className={styles.filterGroup}>
            {[
              { id: "all", label: "All Families" },
              { id: "coarde", label: "Strings" },
              { id: "suflat", label: "Winds" },
              { id: "percutie", label: "Percussion" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFamilyFilter(f.id)}
                className={`${styles.pill} ${
                  familyFilter === f.id
                    ? styles.pillActive
                    : ""
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className={styles.filterGroup}>
            {[
              { id: "all", label: "All" },
              { id: "active", label: "In Practice" },
              { id: "learned", label: "Mastered" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`${styles.pillSmall} ${
                  statusFilter === s.id
                    ? styles.pillSmallActive
                    : ""
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă catalogul muzical...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            Nu am putut încărca datele: {error}.
          </p>
        )}

        {!loading && (
          <InstrumentList
            instrumente={filteredInstrumente}
            onToggle={handleToggle}
            onDelete={handleDelete}
            progressMap={progressMap}
            highlightedId={highlightedId}
          />
        )}
      </section>
    </div>
  );
}
