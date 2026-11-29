import { useState } from "react";
import { Link } from "react-router-dom";
import { ETICHETE_FAMILIE } from "../constants.js";
import { getTutorialsForInstrument } from "../data/tutorialsData.js";
import styles from "./InstrumentCard.module.css";

function getIconita(instrument) {
  const numeMic = instrument.nume.toLowerCase();
  if (numeMic.includes("piano") || numeMic.includes("pian")) return "🎹";
  if (numeMic.includes("guitar") || numeMic.includes("chitar")) return "🎸";
  if (numeMic.includes("violin") || numeMic.includes("vioar")) return "🎻";
  if (instrument.familie === "suflat") return "🎷";
  if (instrument.familie === "percutie") return "🥁";
  return "🎵";
}

// Sintetizator Web Audio API cu timbru diferit în funcție de familie/instrument
function playInstrumentSample(instrument) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    const name = instrument.nume.toLowerCase();

    if (instrument.familie === "percutie") {
      // Sunet de tobă / kick + snare scurt
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.25);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
      return;
    }

    // Acorduri armonice (C major / A minor) în funcție de familie
    const notes =
      instrument.familie === "suflat"
        ? [293.66, 349.23, 440.0] // D minor (Jazz brass vibe)
        : name.includes("piano") || name.includes("pian")
        ? [261.63, 329.63, 392.0, 493.88] // Cmaj7
        : [196.0, 246.94, 293.66, 392.0]; // G major (Strings)

    const waveType =
      instrument.familie === "suflat"
        ? "sawtooth"
        : name.includes("violin") || name.includes("vioar")
        ? "sawtooth"
        : "triangle";

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now + idx * 0.06);

      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.09, now + idx * 0.06 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.55);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.58);
    });
  } catch {
    // Fallback dacă browserul blochează AudioContext
  }
}

export default function InstrumentCard({
  instrument,
  onToggle,
  onDelete,
  completedLessonsCount = 0,
  isHighlighted = false,
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [isPlaying, setIsPlaying] = useState(false);

  const iconita = getIconita(instrument);
  const familieClass = styles[`card_${instrument.familie}`] || "";
  const totalLessons = getTutorialsForInstrument(instrument).length || 5;
  const doneCount = instrument.invatat ? totalLessons : completedLessonsCount;
  const progressPercent = Math.round((doneCount / totalLessons) * 100);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const gx = Math.round((x / rect.width) * 100);
    const gy = Math.round((y / rect.height) * 100);
    const ry = ((x / rect.width) - 0.5) * 16; // rotație orizontală max ±8deg
    const rx = (0.5 - (y / rect.height)) * 16; // rotație verticală max ±8deg
    setTilt({ rx, ry, gx, gy, active: true });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  function handleSoundPreview(e) {
    e.stopPropagation();
    playInstrumentSample(instrument);
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 650);
  }

  const cardStyle = tilt.active
    ? {
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px) scale(1.02)`,
        "--mx": `${tilt.gx}%`,
        "--my": `${tilt.gy}%`,
      }
    : undefined;

  return (
    <li
      style={cardStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${styles.card} ${familieClass} ${
        instrument.invatat ? styles.done : ""
      } ${isHighlighted ? styles.spotlightPick : ""}`}
      data-testid="item"
      data-id={instrument.id}
    >
      {/* Stratul de lumină interactivă (spotlight) care urmărește cursorul */}
      <div className={styles.glowOverlay} aria-hidden="true"></div>

      {/* Zona superioară: Avatar animat + Buton Sunet + Familie */}
      <div className={styles.cardTop}>
        <div className={styles.leftCluster}>
          <span
            className={`${styles.avatar} ${isPlaying ? styles.avatarPulse : ""}`}
            aria-hidden="true"
          >
            {iconita}
          </span>

          <button
            type="button"
            onClick={handleSoundPreview}
            className={`${styles.soundBtn} ${isPlaying ? styles.soundBtnActive : ""}`}
            title={`Listen to ${instrument.nume} chord preview`}
          >
            {isPlaying ? "🎶 Playing..." : "🔊 Sample"}
          </button>
        </div>

        <span className={styles.familyLabel}>
          {ETICHETE_FAMILIE[instrument.familie] || instrument.familie}
        </span>
      </div>

      {/* Zona principală: Checkbox + Link către pagina de detaliu */}
      <div className={styles.cardBody}>
        <div className={styles.main}>
          <input
            type="checkbox"
            checked={instrument.invatat}
            onChange={() => onToggle(instrument.id)}
            aria-label={`Mark ${instrument.nume}`}
            data-testid="item-toggle"
          />
          <Link
            to={`/instrumente/${instrument.id}`}
            className={styles.titleLink}
            data-testid="item-link"
          >
            {instrument.nume}
          </Link>
        </div>

        {/* Mini-bară de progres pentru cele 5 tutoriale video */}
        <div className={styles.miniProgress}>
          <div className={styles.miniProgressMeta}>
            <span>Course Mastery</span>
            <span>
              {doneCount}/{totalLessons} ({progressPercent}%)
            </span>
          </div>
          <div className={styles.miniTrack}>
            <div
              className={styles.miniFill}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Zona inferioară: Badge, Status, Link Tutoriale și Delete */}
      <div className={styles.cardFooter}>
        <div className={styles.footerMeta}>
          <span className={`badge badge-${instrument.familie}`}>
            {ETICHETE_FAMILIE[instrument.familie] || instrument.familie}
          </span>
          <span className={styles.status}>
            {instrument.invatat ? "✓ Mastered" : "In Practice"}
          </span>
        </div>

        <div className={styles.footerActions}>
          <Link
            to={`/tutoriale?instrument=${instrument.id}`}
            className={styles.lessonsLink}
            title="Open 5 video lessons"
          >
            ▶ Lessons
          </Link>

          <button
            type="button"
            className="btn-danger"
            onClick={() => onDelete(instrument.id)}
            aria-label={`Delete ${instrument.nume}`}
            data-testid="item-delete"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}