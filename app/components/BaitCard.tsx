import { Fragment } from "react";
import { Link } from "react-router";
import { asliOf, baitCode, baitPagePath, baitPath, usedIn, type Bait } from "~/lib/content";
import { highlightParts } from "~/lib/search";
import { Icon } from "./Icon";

export function Highlighted({ text, terms }: { text: string; terms?: string[] }) {
  if (!terms || terms.length === 0) return <>{text}</>;
  const parts = highlightParts(text, terms);
  return (
    <>
      {parts.map((p, i) =>
        p.match ? (
          <mark key={i} className="search-hl">
            {p.text}
          </mark>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

export type BaitCardProps = {
  bait: Bait;
  /** the selected lines of this bait, if any */
  selection?: { from: number; to: number } | null;
  /** open "Kata Bapak aslinya" from the start */
  asliOpen?: boolean;
  /** optional search terms to highlight in verses and kutipan asli */
  highlightTerms?: string[];
  onVerse?: (sub: number) => void;
  onShare?: () => void;
};

export function BaitCard({ bait, selection, asliOpen, highlightTerms, onVerse, onShare }: BaitCardProps) {
  const asli = asliOf(bait);
  const used = usedIn.get(`${bait.bab}:${bait.no}`) ?? [];
  const code = baitCode(bait);
  return (
    <article className={`bait card${selection ? " active" : ""}`} id={`b-${bait.bab}-${bait.no}`}>
      <header>
        <Link className="num" to={baitPath(bait)} preventScrollReset>
          {code}
        </Link>
        <span className="bait-actions">
          <Link className="icon-btn" to={baitPagePath(bait)} title="Halaman bait" aria-label={`Buka halaman bait ${code}`}>
            <Icon name="image" />
          </Link>
          <button className="icon-btn" aria-label={`Bagikan bait ${code}`} onClick={onShare}>
            <Icon name="share" />
          </button>
        </span>
      </header>
      {bait.verses.map((v) => (
        <span
          key={v.sub}
          className={`verse${selection && v.sub >= selection.from && v.sub <= selection.to ? " sel" : ""}`}
          id={`v-${bait.bab}-${bait.no}-${v.sub}`}
          onClick={() => onVerse?.(v.sub)}
        >
          <sup>{v.sub}</sup>
          <Highlighted text={v.text} terms={highlightTerms} />
        </span>
      ))}
      {asli && (
        <details className="asli" open={asliOpen || undefined}>
          <summary>
            <Icon name="quote" /> Kata Bapak aslinya
          </summary>
          <p>
            “<Highlighted text={asli} terms={highlightTerms} />”
          </p>
        </details>
      )}
      {used.length > 0 && (
        <div className="used">
          <Icon name="book" /> Muncul di{" "}
          {used.map((s, i) => (
            <span key={s.slug}>
              {i > 0 && ", "}
              <Link to={`/kisah/${s.slug}`}>{s.title}</Link>
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
