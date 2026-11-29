import InstrumentCard from "./InstrumentCard.jsx";
import styles from "./InstrumentList.module.css";

export default function InstrumentList({
  instrumente,
  onToggle,
  onDelete,
  progressMap = {},
  highlightedId = null,
}) {
  if (instrumente.length === 0) {
    return (
      <p className="empty" data-testid="empty">
        No instruments found matching your current filter.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {instrumente.map((instrument) => (
        <InstrumentCard
          key={instrument.id}
          instrument={instrument}
          onToggle={onToggle}
          onDelete={onDelete}
          completedLessonsCount={(progressMap[instrument.id] || []).length}
          isHighlighted={String(instrument.id) === String(highlightedId)}
        />
      ))}
    </ul>
  );
}