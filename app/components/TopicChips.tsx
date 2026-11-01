import { Link } from "react-router";
import { TOPICS, type TopicChip } from "~/lib/topics";

export type TopicChipsProps = {
  topics?: TopicChip[];
  activeQuery?: string;
  onSelect?: (query: string) => void;
  label?: string;
};

export function TopicChips({
  topics = TOPICS,
  activeQuery = "",
  onSelect,
  label = "Situasi populer",
}: TopicChipsProps) {
  const normActive = activeQuery.trim().toLowerCase();

  return (
    <div className="topic-chips" role="group" aria-label={label}>
      <span className="topic-label">{label}:</span>
      <div className="pills">
        {topics.map((t) => {
          const isCurrent = normActive.length > 0 && normActive === t.query.toLowerCase();
          if (onSelect) {
            return (
              <button
                key={t.id}
                type="button"
                className="pill topic-chip"
                aria-current={isCurrent ? "true" : undefined}
                title={t.description}
                onClick={() => onSelect(isCurrent ? "" : t.query)}
              >
                {t.label}
              </button>
            );
          }
          return (
            <Link
              key={t.id}
              to={`/cari?q=${encodeURIComponent(t.query)}`}
              className="pill topic-chip"
              aria-current={isCurrent ? "true" : undefined}
              title={t.description}
            >
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
