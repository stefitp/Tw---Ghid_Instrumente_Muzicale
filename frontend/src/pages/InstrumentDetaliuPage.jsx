
import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";

import {
  fetchInstrument,
  fetchCategorii,
  updateInstrument,
  deleteInstrument,
} from "../api.js";

import {
  ETICHETE_FAMILIE,
  FAMILII,
} from "../constants.js";

import { getTutorialsForInstrument } from "../data/tutorialsData.js";
import styles from "./InstrumentDetaliuPage.module.css";

function getIconita(instrument) {
  const numeMic = instrument.nume.toLowerCase();

  if (numeMic.includes("piano") || numeMic.includes("pian")) {
    return "🎹";
  }

  if (numeMic.includes("guitar") || numeMic.includes("chitar")) {
    return "🎸";
  }

  if (numeMic.includes("violin") || numeMic.includes("vioar")) {
    return "🎻";
  }

  if (instrument.familie === "suflat") return "🎷";
  if (instrument.familie === "percutie") return "🥁";

  return "🎵";
}

export default function InstrumentDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { progressMap, setInstrumente } = useOutletContext();

  const [instrument, setInstrument] = useState(null);
  const [categorii, setCategorii] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editare, setEditare] = useState(false);
  const [saving, setSaving] = useState(false);

  const [nume, setNume] = useState("");
  const [familie, setFamilie] = useState("coarde");
  const [categorieId, setCategorieId] = useState("");
  const [invatat, setInvatat] = useState(false);

  // Incarcam instrumentul si categoriile.
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [dateInstrument, dateCategorii] =
          await Promise.all([
            fetchInstrument(id),
            fetchCategorii(),
          ]);

        if (!ignore) {
          setInstrument(dateInstrument);
          setCategorii(dateCategorii);

          setNume(dateInstrument.nume);
          setFamilie(dateInstrument.familie);
          setCategorieId(
            dateInstrument.categorie_id == null
              ? ""
              : String(dateInstrument.categorie_id)
          );
          setInvatat(dateInstrument.invatat);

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
  }, [id]);

  function handleCancel() {
    setNume(instrument.nume);
    setFamilie(instrument.familie);

    setCategorieId(
      instrument.categorie_id == null
        ? ""
        : String(instrument.categorie_id)
    );

    setInvatat(instrument.invatat);
    setEditare(false);
    setError(null);
  }

  async function handleSave(e) {
    e.preventDefault();

    if (!nume.trim()) {
      setError("Instrument name is required.");
      return;
    }

    if (nume.trim().length > 100) {
      setError("Instrument name must be at most 100 characters.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const actualizat = await updateInstrument(id, {
        nume: nume.trim(),
        familie,
        categorie_id:
          categorieId === "" ? null : Number(categorieId),
        invatat,
      });

      setInstrument(actualizat);

      setInstrumente((prev) =>
        prev.map((inst) =>
          inst.id === actualizat.id ? actualizat : inst
        )
      );

      setEditare(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const confirmare = window.confirm(
      `Are you sure you want to delete ${instrument.nume}?`
    );

    if (!confirmare) return;

    try {
      await deleteInstrument(id);

      setInstrumente((prev) =>
        prev.filter((inst) => inst.id !== Number(id))
      );

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile instrumentului...
      </p>
    );
  }

  if (error && !instrument) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Instrumentul nu a putut fi încărcat: {error}
        </p>

        <Link to="/" className={styles.backLink}>
          &larr; Back to Instruments
        </Link>
      </section>
    );
  }

  if (!instrument) return null;

  const lessons = getTutorialsForInstrument(instrument);
  const completedKeys = progressMap[instrument.id] || [];

  const completedCount = instrument.invatat
    ? lessons.length
    : completedKeys.length;

  const percent = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  return (
    <section
      className={`panel ${styles.detail}`}
      data-testid="detail"
    >
      <Link to="/" className={styles.backLink}>
        &larr; Back to Instruments
      </Link>

      <div className={styles.headerRow}>
        <span className={styles.bigAvatar} aria-hidden="true">
          {getIconita(instrument)}
        </span>

        <div>
          <h2
            className={
              instrument.invatat
                ? styles.doneTitle
                : styles.title
            }
            data-testid="detail-title"
          >
            {instrument.nume}
          </h2>

          <span className={`badge badge-${instrument.familie}`}>
            {ETICHETE_FAMILIE[instrument.familie] ||
              instrument.familie}
          </span>
        </div>
      </div>

      {error && (
        <p className="error" data-testid="error">
          {error}
        </p>
      )}

      {/* EDITARE INSTRUMENT */}
      {editare ? (
        <form
          className={styles.editForm}
          onSubmit={handleSave}
        >
          <h3>Edit Instrument</h3>

          <label>
            Instrument Name

            <input
              type="text"
              value={nume}
              onChange={(e) => setNume(e.target.value)}
              maxLength={100}
              required
            />
          </label>

          <label>
            Family

            <select
              value={familie}
              onChange={(e) => setFamilie(e.target.value)}
            >
              {FAMILII.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Category

            <select
              value={categorieId}
              onChange={(e) => setCategorieId(e.target.value)}
            >
              <option value="">No category</option>

              {categorii.map((categorie) => (
                <option
                  key={categorie.id}
                  value={categorie.id}
                >
                  {categorie.nume}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={invatat}
              onChange={(e) => setInvatat(e.target.checked)}
            />
            Mastered / Learned
          </label>

          <div className={styles.editActions}>
            <button
              type="submit"
              className="btn"
              disabled={saving}
              data-testid="detail-save"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              className={styles.cancelBtn}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.actionButtons}>
          <button
            type="button"
            className="btn"
            onClick={() => setEditare(true)}
            data-testid="detail-edit"
          >
            ✏️ Edit Instrument
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={handleDelete}
            data-testid="detail-delete"
          >
            Delete Instrument
          </button>
        </div>
      )}

      {/* PROGRESUL DE INVATARE */}
      <div className={styles.progressBox}>
        <div className={styles.progressTop}>
          <span className={styles.progressLabel}>
            Learning Progress
          </span>

          <span className={styles.progressValue}>
            {completedCount} / {lessons.length} tutorials ({percent}%)
          </span>
        </div>

        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        <ul className={styles.miniLessons}>
          {lessons.map((lesson) => {
            const isDone =
              instrument.invatat ||
              completedKeys.includes(lesson.key);

            return (
              <li
                key={lesson.key}
                className={
                  isDone
                    ? styles.lessonDone
                    : styles.lessonPending
                }
              >
                <span>
                  {isDone ? "✅" : "⏳"} {lesson.title}
                </span>

                <span className={styles.duration}>
                  {lesson.duration}
                </span>
              </li>
            );
          })}
        </ul>

        <Link
          to={`/tutoriale?instrument=${instrument.id}`}
          className={`btn ${styles.tutorialsBtn}`}
        >
          Open Video Tutorials ({lessons.length} lessons) &rarr;
        </Link>
      </div>

      {/* INFORMATII DESPRE INSTRUMENT */}
      <dl className={styles.fields}>
        <dt>Family</dt>
        <dd>
          {ETICHETE_FAMILIE[instrument.familie] ||
            instrument.familie}
        </dd>

        <dt>Category</dt>
        <dd>{instrument.categorie_nume || "No category"}</dd>

        <dt>Practice Status</dt>
        <dd>
          {instrument.invatat
            ? "✓ Mastered (Learned)"
            : "In Practice (To Learn)"}
        </dd>

        <dt>Catalog ID</dt>
        <dd>#{instrument.id}</dd>
      </dl>
    </section>
  );
}
