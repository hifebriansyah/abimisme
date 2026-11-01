import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { BaitCard } from "~/components/BaitCard";
import { Button, ButtonLink } from "~/components/Button";
import { Icon } from "~/components/Icon";
import { PageHead } from "~/components/PageHead";
import { SearchField } from "~/components/SearchField";
import { KisahResultCard } from "~/components/SearchResult";
import { SelectionBar } from "~/components/SelectionBar";
import { TopicChips } from "~/components/TopicChips";
import { baitPagePath, jilids, refPath, refText, versesOf, type Bait, type Ref } from "~/lib/content";
import { pageMeta } from "~/lib/head";
import { searchAll, type SearchTab } from "~/lib/search";
import { useShare } from "~/lib/share";

export const meta = () =>
  pageMeta(
    "Cari Masalah Hidupmu",
    "Cari nasihat bapak-bapak lintas Kitab, Kutipan asli, dan Kisah Pak Abi berdasarkan situasi hidupmu.",
  );

const TABS: { id: SearchTab; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "kitab", label: "Kitab" },
  { id: "kutipan", label: "Kutipan" },
  { id: "kisah", label: "Kisah" },
];

function parseTab(raw: string | null): SearchTab {
  if (raw === "kitab" || raw === "kutipan" || raw === "kisah") return raw;
  return "semua";
}

export default function Cari() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { copy, share, linkTo } = useShare();
  const urlQuery = searchParams.get("q") ?? "";
  const activeTab = parseTab(searchParams.get("tab"));
  const activeJilid = searchParams.get("jilid") ?? "";

  const [input, setInput] = useState(urlQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(urlQuery);
  const [sel, setSel] = useState<Ref | null>(null);

  // Sync local input when URL ?q= changes externally (e.g. browser back/forward or clicking a link)
  useEffect(() => {
    setInput(urlQuery);
    setDebouncedQuery(urlQuery);
  }, [urlQuery]);

  // Debounce 120 ms while typing, then sync both results and URL query params
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(input);
      const trimmed = input.trim();
      if (trimmed !== urlQuery.trim()) {
        const next = new URLSearchParams(searchParams);
        if (trimmed) next.set("q", trimmed);
        else next.delete("q");
        setSearchParams(next, { replace: true, preventScrollReset: true });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [input, urlQuery, searchParams, setSearchParams]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sel) setSel(null);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [sel]);

  const applyParams = (nextQuery: string, nextTab: SearchTab = activeTab, nextJilid: string = activeJilid) => {
    const next = new URLSearchParams();
    const q = nextQuery.trim();
    if (q) next.set("q", q);
    if (nextTab !== "semua") next.set("tab", nextTab);
    if (nextJilid) next.set("jilid", nextJilid);
    setInput(nextQuery);
    setDebouncedQuery(nextQuery);
    setSel(null);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const onVerse = (b: Bait, sub: number) => {
    const at = (from: number, to: number): Ref => ({ jilid: b.jilid, bab: b.bab, bait: b.no, from, to });
    if (!sel || sel.bab !== b.bab || sel.bait !== b.no) return setSel(at(sub, sub));
    if (sel.from === sel.to && sel.from === sub) return setSel(null);
    if (sub >= sel.from && sub <= sel.to) return setSel(at(sub, sub));
    setSel(at(Math.min(sel.from, sub), Math.max(sel.to, sub)));
  };

  const response = useMemo(
    () => searchAll(debouncedQuery, activeTab, activeJilid),
    [debouncedQuery, activeTab, activeJilid],
  );

  const hasQuery = debouncedQuery.trim().length > 0;
  const totalShown = response.baitResults.length + response.kisahResults.length;

  return (
    <div className="cari-page">
      <PageHead kicker="Pencarian Instan & Indeks Topik" title="Cari Masalah Hidupmu">
        Ketik keluhan, kata sehari-hari (mis. <em>hp</em>, <em>utang</em>, <em>kerokan</em>, <em>terserah</em>), atau nomor bait{" "}
        <code>1:3:3</code>.
      </PageHead>

      <SearchField
        value={input}
        onChange={setInput}
        onSubmit={(val) => applyParams(val)}
        sticky
        autoFocus
      />

      <TopicChips
        activeQuery={input}
        onSelect={(q) => applyParams(q)}
      />

      {hasQuery && (
        <div className="search-controls" role="region" aria-label="Filter hasil pencarian">
          <div className="pills search-tabs" role="tablist" aria-label="Sumber konten">
            {TABS.map((t) => {
              const count = response.counts[t.id];
              const isCurrent = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-current={isCurrent ? "true" : undefined}
                  className="pill"
                  onClick={() => applyParams(input, t.id, activeJilid)}
                >
                  {t.label} <span className="tab-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="pills search-jilids" role="group" aria-label="Filter Jilid">
            <button
              type="button"
              className="pill pill-sm"
              aria-current={!activeJilid ? "true" : undefined}
              onClick={() => applyParams(input, activeTab, "")}
            >
              Semua Jilid
            </button>
            {jilids.map((j) => (
              <button
                key={j.no}
                type="button"
                className="pill pill-sm"
                aria-current={activeJilid === j.no ? "true" : undefined}
                onClick={() => applyParams(input, activeTab, activeJilid === j.no ? "" : j.no)}
              >
                Jilid {j.no}
              </button>
            ))}
          </div>
        </div>
      )}

      {!hasQuery && (
        <section className="search-empty card">
          <div className="kicker">Beranda Pak Abi</div>
          <p className="search-empty-quote">
            “Mau cari nasihat soal apa hari ini, Nak? Ketik masalahmu di atas, atau pilih salah satu situasi di atas.”
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <ButtonLink primary to="/acak">
              <Icon name="dice" /> Coba Acak
            </ButtonLink>
            <ButtonLink to="/kitab">
              <Icon name="scroll" /> Buka Kitab
            </ButtonLink>
          </div>
        </section>
      )}

      {hasQuery && totalShown === 0 && (
        <section className="search-empty card" role="status">
          <div className="kicker">Pencarian</div>
          <p className="search-empty-quote">“Belum ketemu, Nak. Coba kata lain.”</p>
          <p className="search-empty-sub">
            Tidak ada hasil untuk <b>“{debouncedQuery.trim()}”</b>
            {activeJilid ? ` di Jilid ${activeJilid}` : ""}
            {activeTab !== "semua" ? ` pada tab ${activeTab}` : ""}.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            {(activeTab !== "semua" || activeJilid !== "") && response.counts.semua > 0 && (
              <Button primary onClick={() => applyParams(input, "semua", "")}>
                Lihat semua hasil ({response.counts.semua})
              </Button>
            )}
            <Button onClick={() => applyParams("")}>Reset pencarian</Button>
            <ButtonLink to="/acak">
              <Icon name="dice" /> Coba Acak
            </ButtonLink>
          </div>
        </section>
      )}

      {hasQuery && totalShown > 0 && (
        <div className="search-results">
          {response.baitResults.length > 0 && (
            <section className="search-section" aria-label="Hasil Bait Kitab & Kutipan">
              {activeTab === "semua" && response.kisahResults.length > 0 && (
                <h2 className="search-section-title">
                  Nasihat & Kutipan Bapak <span>({response.baitResults.length})</span>
                </h2>
              )}
              {response.baitResults.map((r) => (
                <BaitCard
                  key={r.code}
                  bait={r.bait}
                  selection={sel && sel.bab === r.bait.bab && sel.bait === r.bait.no ? sel : null}
                  asliOpen={r.matchedIn.kutipan}
                  highlightTerms={r.highlightTerms}
                  onVerse={(sub) => onVerse(r.bait, sub)}
                  onShare={() => share(baitPagePath(r.bait), `Kitab ${r.code}`)}
                />
              ))}
            </section>
          )}

          {response.kisahResults.length > 0 && (
            <section className="search-section" aria-label="Hasil Kisah Pak Abi">
              {activeTab === "semua" && (
                <h2 className="search-section-title">
                  Kisah Pak Abi <span>({response.kisahResults.length})</span>
                </h2>
              )}
              {response.kisahResults.map((r) => (
                <KisahResultCard key={r.story.slug} result={r} />
              ))}
            </section>
          )}
        </div>
      )}

      <SelectionBar
        label={sel ? refText(sel) : null}
        onClose={() => setSel(null)}
        onCopy={() => {
          if (!sel) return;
          const text = versesOf(sel)
            .map((v) => v.text)
            .join(" ");
          copy(`${text}\n— Kitab Abi ${refText(sel)}\n${linkTo(refPath(sel))}`, `Disalin ${refText(sel)}`);
        }}
        onShare={() => sel && share(refPath(sel), `Kitab Abi ${refText(sel)}`)}
      />
    </div>
  );
}
