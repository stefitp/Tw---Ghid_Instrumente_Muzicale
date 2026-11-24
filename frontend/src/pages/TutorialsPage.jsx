import { useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { ETICHETE_FAMILIE } from "../constants.js";
import { getTutorialsForInstrument } from "../data/tutorialsData.js";
import styles from "./TutorialsPage.module.css";

export default function TutorialsPage() {
  const { instrumente, progressMap, toggleVideoLesson } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeVideoId, setActiveVideoId] = useState(null);

  if (instrumente.length === 0) {
    return (
      <section className="panel">
        <h2>Video Tutorials Academy</h2>
        <p className="empty">
          You don&apos;t have any instruments in your collection yet. Add one first to unlock its 5-step video course!
        </p>
        <Link to="/" className="btn">
          + Add Your First Instrument
        </Link>
      </section>
    );
  }

  const requestedId = searchParams.get("instrument");
  const selectedInstrument =
    instrumente.find((inst) => String(inst.id) === String(requestedId)) ||
    instrumente[0];

  const lessons = getTutorialsForInstrument(selectedInstrument);
  const completedKeys = progressMap[selectedInstrument.id] || [];
  const completedCount = selectedInstrument.invatat
    ? lessons.length
    : completedKeys.length;
  const percent = Math.round((completedCount / lessons.length) * 100);

  function handleSelectInstrument(id) {
    setActiveVideoId(null);
    setSearchParams({ instrument: id });
  }

  return (
    <div className={styles.wrapper}>
      <section className="panel">
        <h2>Video Tutorials Academy</h2>
        <p className={styles.subtitle}>
          Select an instrument from your collection and complete its 5 video tutorials. Finishing all 5 lessons automatically marks the instrument as <strong>Mastered</strong>!
        </p>

        {/* Selectorul de instrumente */}
        <div className={styles.tabs}>
          {instrumente.map((inst) => {
            const isSelected = inst.id === selectedInstrument.id;
            return (
              <button
                key={inst.id}
                type="button"
                onClick={() => handleSelectInstrument(inst.id)}
                className={`${styles.tabBtn} ${isSelected ? styles.tabActive : ""}`}
              >
                <span>{inst.nume}</span>
                <span className={styles.tabStatus}>
                  {inst.invatat ? "✓" : `${(progressMap[inst.id] || []).length}/5`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bara de progres a instrumentului selectat */}
        <div className={styles.courseHeader}>
          <div>
            <h3 className={styles.courseTitle}>
              {selectedInstrument.nume} — Practice Curriculum
            </h3>
            <span className={`badge badge-${selectedInstrument.familie}`}>
              {ETICHETE_FAMILIE[selectedInstrument.familie] || selectedInstrument.familie}
            </span>
          </div>

          <div className={styles.courseProgress}>
            <span className={styles.progressText}>
              {completedCount} of {lessons.length} lessons completed ({percent}%)
            </span>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Lista celor 5 clipuri video */}
        <div className={styles.lessonsGrid}>
          {lessons.map((lesson) => {
            const isDone =
              selectedInstrument.invatat || completedKeys.includes(lesson.key);
            const isPlaying = activeVideoId === lesson.key;

            return (
              <article
                key={lesson.key}
                className={`${styles.lessonCard} ${isDone ? styles.cardDone : ""}`}
              >
                <div className={styles.videoArea}>
                  {isPlaying ? (
                    <iframe
                      className={styles.iframe}
                      src={`https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1`}
                      title={lesson.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <button
                      type="button"
                      className={styles.thumbnailBtn}
                      onClick={() => setActiveVideoId(lesson.key)}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`}
                        alt={lesson.title}
                        className={styles.thumbnailImg}
                      />
                      <span className={styles.playBadge}>▶ Watch Tutorial</span>
                    </button>
                  )}
                </div>

                <div className={styles.lessonBody}>
                  <div className={styles.metaRow}>
                    <span className={styles.levelBadge}>{lesson.level}</span>
                    <span className={styles.durationText}>⏱ {lesson.duration}</span>
                  </div>

                  <h4 className={styles.lessonTitle}>{lesson.title}</h4>

                  <label className={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() =>
                        toggleVideoLesson(selectedInstrument, lesson.key)
                      }
                    />
                    <span>
                      {isDone ? "Completed ✓" : "Mark tutorial as completed"}
                    </span>
                  </label>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}