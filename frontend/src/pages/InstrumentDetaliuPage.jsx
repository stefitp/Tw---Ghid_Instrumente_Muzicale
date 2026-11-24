import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import { fetchInstrument } from "../api.js";
import { ETICHETE_FAMILIE } from "../constants.js";
import { getTutorialsForInstrument } from "../data/tutorialsData.js";
import styles from "./InstrumentDetaliuPage.module.css";

function getIconita(instrument) {
  const numeMic = instrument.nume.toLowerCase();
  if (numeMic.includes("piano") || numeMic.includes("pian")) return "🎹";
  if (numeMic.includes("guitar") || numeMic.includes("chitar")) return "🎸";
  if (numeMic.includes("violin") || numeMic.includes("vioar")) return "🎻";
  if (instrument.familie === "suflat") return "🎷";
  if (instrument.familie === "percutie") return "🥁";
  return "🎵";
}

export default function InstrumentDetaliuPage() {
  const { id } = useParams();
  const { progressMap } = useOutletContext();
  const [instrument, setInstrument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchInstrument(id)
      .then((data) => {
        if (!ignore) {
          setInstrument(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile instrumentului...
      </p>
    );
  }

  if (error) {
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

  const lessons = getTutorialsForInstrument(instrument);
  const completedKeys = progressMap[instrument.id] || [];
  const completedCount = instrument.invatat ? lessons.length : completedKeys.length;
  const percent = Math.round((completedCount / lessons.length) * 100);

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.backLink}>
        &larr; Back to Instruments
      </Link>

      <div className={styles.headerRow}>
        <span className={styles.bigAvatar} aria-hidden="true">
          {getIconita(instrument)}
        </span>
        <div>
          <h2
            className={instrument.invatat ? styles.doneTitle : styles.title}
            data-testid="detail-title"
          >
            {instrument.nume}
          </h2>
          <span className={`badge badge-${instrument.familie}`}>
            {ETICHETE_FAMILIE[instrument.familie] || instrument.familie}
          </span>
        </div>
      </div>

      {/* Secțiunea nouă: Progresul de învățare al acestui instrument */}
      <div className={styles.progressBox}>
        <div className={styles.progressTop}>
          <span className={styles.progressLabel}>Learning Progress</span>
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
            const isDone = instrument.invatat || completedKeys.includes(lesson.key);
            return (
              <li key={lesson.key} className={isDone ? styles.lessonDone : styles.lessonPending}>
                <span>{isDone ? "✅" : "⏳"} {lesson.title}</span>
                <span className={styles.duration}>{lesson.duration}</span>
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

      <dl className={styles.fields}>
        <dt>Family</dt>
        <dd>{ETICHETE_FAMILIE[instrument.familie] || instrument.familie}</dd>

        <dt>Practice Status</dt>
        <dd>{instrument.invatat ? "✓ Mastered (Learned)" : "In Practice (To Learn)"}</dd>

        <dt>Catalog ID</dt>
        <dd>#{instrument.id}</dd>
      </dl>
    </section>
  );
}