// Client-side search index & query engine across Kitab, Kutipan, and Kisah.
// Groups bait results by address (jilid:bab:bait) so searching "hp" finds Kutipan 1:3:3 ("HP di-charge...")
// alongside Kitab 1:3:3 ("gawai pun butuh jeda...") and the Kisah that quote it.

import {
  asliOf,
  babTitle,
  babs,
  baitCode,
  baits,
  findJilid,
  stories,
  usedIn,
  type Bait,
  type Ref,
  type Story,
} from "./content";
import { REF_RE } from "./parse";
import { expandSynonyms, normaliseSearchText } from "./search-synonyms";

export type SearchTab = "semua" | "kitab" | "kutipan" | "kisah";

export type BaitSearchResult = {
  bait: Bait;
  code: string;
  babTitle: string;
  jilidTitle: string;
  asli?: string;
  stories: Story[];
  matchedIn: {
    kitab: boolean;
    kutipan: boolean;
    title: boolean;
    kisah: boolean;
  };
  score: number;
  highlightTerms: string[];
};

export type MatchedParagraph = {
  /** 1-based paragraph index inside the story (matches #p-1, #p-2, ...) */
  index: number;
  text: string;
  refs: Ref[];
  score: number;
};

export type KisahSearchResult = {
  story: Story;
  storyIndex: number;
  matchedParagraphs: MatchedParagraph[];
  titleMatched: boolean;
  score: number;
  highlightTerms: string[];
};

export type SearchResponse = {
  query: string;
  tab: SearchTab;
  jilid: string;
  baitResults: BaitSearchResult[];
  kisahResults: KisahSearchResult[];
  counts: {
    semua: number;
    kitab: number;
    kutipan: number;
    kisah: number;
  };
};

type IndexedBait = {
  bait: Bait;
  code: string;
  babTitle: string;
  jilidTitle: string;
  asli: string;
  stories: Story[];
  normKitab: string;
  kitabWords: string[];
  normKutipan: string;
  kutipanWords: string[];
  normTitle: string;
  titleWords: string[];
  order: number;
};

type IndexedParagraph = {
  index: number;
  cleanText: string;
  normText: string;
  words: string[];
  refs: Ref[];
};

type IndexedStory = {
  story: Story;
  storyIndex: number;
  normTitle: string;
  titleWords: string[];
  paragraphs: IndexedParagraph[];
  jilids: Set<string>;
};

let cachedBaits: IndexedBait[] | null = null;
let cachedStories: IndexedStory[] | null = null;

function cleanStoryParagraph(raw: string): string {
  return raw
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractParagraphRefs(raw: string, fallbackJilid = "1"): Ref[] {
  return [...raw.matchAll(new RegExp("`" + REF_RE.source + "`", "g"))].map(([, jilid, bab, bait, from, to]) => ({
    jilid: jilid || fallbackJilid,
    bab,
    bait,
    from: Number(from),
    to: Number(to ?? from),
  }));
}

function ensureIndex() {
  if (cachedBaits && cachedStories) return { indexedBaits: cachedBaits, indexedStories: cachedStories };

  cachedBaits = baits.map((b, idx) => {
    const code = baitCode(b);
    const bTitle = babTitle(b.bab);
    const jTitle = findJilid(b.jilid)?.title ?? "";
    const asli = asliOf(b) ?? "";
    const kitabText = b.verses.map((v) => v.text).join(" ");
    const normKitab = normaliseSearchText(kitabText);
    const normKutipan = normaliseSearchText(asli);
    const normTitle = normaliseSearchText(`Bab ${b.bab} ${bTitle} Jilid ${b.jilid} ${jTitle}`);
    return {
      bait: b,
      code,
      babTitle: bTitle,
      jilidTitle: jTitle,
      asli,
      stories: usedIn.get(`${b.bab}:${b.no}`) ?? [],
      normKitab,
      kitabWords: normKitab.split(" ").filter(Boolean),
      normKutipan,
      kutipanWords: normKutipan.split(" ").filter(Boolean),
      normTitle,
      titleWords: normTitle.split(" ").filter(Boolean),
      order: idx,
    };
  });

  cachedStories = stories.map((s, storyIndex) => {
    const normTitle = normaliseSearchText(s.title);
    const rawParas = s.body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p && !/^-{3,}$/.test(p));

    const paragraphs: IndexedParagraph[] = rawParas.map((raw, i) => {
      const cleanText = cleanStoryParagraph(raw);
      const normText = normaliseSearchText(cleanText);
      const refs = extractParagraphRefs(raw, s.refs[0]?.jilid ?? "1");
      return {
        index: i + 1,
        cleanText,
        normText,
        words: normText.split(" ").filter(Boolean),
        refs,
      };
    });

    const jilidSet = new Set<string>(s.refs.map((r) => r.jilid));
    return {
      story: s,
      storyIndex,
      normTitle,
      titleWords: normTitle.split(" ").filter(Boolean),
      paragraphs,
      jilids: jilidSet,
    };
  });

  return { indexedBaits: cachedBaits, indexedStories: cachedStories };
}

/** Fast bounded Levenshtein distance ≤ 1 check for words ≥ 5 letters. */
function isOneTypoAway(a: string, b: string): boolean {
  if (a.length < 5 || b.length < 5) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a === b) return true;

  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

type TokenQuery = {
  raw: string;
  synonyms: string[];
};

function buildTokenQueries(rawQuery: string): { normPhrase: string; phraseSynonyms: string[]; tokens: TokenQuery[] } {
  const normPhrase = normaliseSearchText(rawQuery);
  const rawTokens = normPhrase.split(" ").filter(Boolean);
  const phraseSynonyms = expandSynonyms(normPhrase);

  const tokens: TokenQuery[] = rawTokens.map((t) => {
    const syns = new Set<string>(expandSynonyms(t));
    // Also include phrase-level synonyms if the whole query triggered a multi-word synonym group
    for (const ps of phraseSynonyms) {
      syns.add(ps);
      for (const part of ps.split(" ")) {
        if (part.length >= 2) syns.add(part);
      }
    }
    return {
      raw: t,
      synonyms: [...syns],
    };
  });

  return { normPhrase, phraseSynonyms, tokens };
}

type FieldMatch = {
  score: number;
  matchedTokens: number;
  matchedWords: string[];
};

function scoreField(
  normText: string,
  words: string[],
  normPhrase: string,
  phraseSynonyms: string[],
  tokens: TokenQuery[],
): FieldMatch {
  if (!normText || tokens.length === 0) {
    return { score: 0, matchedTokens: 0, matchedWords: [] };
  }

  let score = 0;
  let matchedTokens = 0;
  const matchedWords = new Set<string>();

  // 1. Exact full phrase match bonus
  if (normPhrase.length >= 2 && normText.includes(normPhrase)) {
    score += 45;
  } else {
    for (const ps of phraseSynonyms) {
      if (ps.length >= 3 && normText.includes(ps)) {
        score += 30;
        for (const w of ps.split(" ")) {
          if (w.length >= 2) matchedWords.add(w);
        }
      }
    }
  }

  // 2. Per-token matching: exact word > prefix > synonym > 1-typo fuzzy
  for (const tq of tokens) {
    const q = tq.raw;
    let tokenBest = 0;

    // Direct word / prefix match
    for (const w of words) {
      if (w === q) {
        tokenBest = Math.max(tokenBest, 24);
        matchedWords.add(w);
      } else if (q.length >= 2 && w.startsWith(q)) {
        tokenBest = Math.max(tokenBest, 16);
        matchedWords.add(w);
      } else if (q.length >= 4 && w.includes(q)) {
        tokenBest = Math.max(tokenBest, 12);
        matchedWords.add(q);
      }
    }

    // Synonym match (phrase or word)
    if (tokenBest < 20) {
      for (const syn of tq.synonyms) {
        if (syn.includes(" ")) {
          if (normText.includes(syn)) {
            tokenBest = Math.max(tokenBest, 18);
            for (const sw of syn.split(" ")) {
              if (sw.length >= 2) matchedWords.add(sw);
            }
          }
        } else {
          for (const w of words) {
            if (w === syn) {
              tokenBest = Math.max(tokenBest, 16);
              matchedWords.add(w);
            } else if (syn.length >= 3 && w.startsWith(syn)) {
              tokenBest = Math.max(tokenBest, 11);
              matchedWords.add(w);
            }
          }
        }
      }
    }

    // 1-typo fuzzy match for words ≥ 5 chars
    if (tokenBest === 0 && q.length >= 5) {
      for (const w of words) {
        if (isOneTypoAway(q, w)) {
          tokenBest = 9;
          matchedWords.add(w);
          break;
        }
      }
    }

    if (tokenBest > 0) {
      matchedTokens++;
      score += tokenBest;
    }
  }

  // All query tokens matched bonus
  if (tokens.length > 1 && matchedTokens === tokens.length) {
    score += 35;
  }

  return {
    score,
    matchedTokens,
    matchedWords: [...matchedWords],
  };
}

/** Check if the user typed a bait/bab address like "1:3:3", "3:3", or "2:11:9:1-3". */
function parseAddressQuery(rawQuery: string): { jilid?: string; bab: string; bait?: string } | null {
  const m = rawQuery
    .trim()
    .match(/^(?:(\d+):)?(\d+)(?::(\d+))?(?::\d+(?:[–-]\d+)?)?$/);
  if (!m) return null;
  const [, first, second, third] = m;
  if (first && second && third) {
    return { jilid: first, bab: second, bait: third };
  }
  if (first && second && !third) {
    // Could be jilid:bab or bab:bait. Prefer bab:bait if such a bait exists!
    const hasBabBait = babs.some((b) => b.no === first && b.baits.some((bt) => bt.no === second));
    if (hasBabBait) return { bab: first, bait: second };
    return { jilid: first, bab: second };
  }
  return null;
}

export function searchAll(rawQuery: string, tab: SearchTab = "semua", jilidFilter = ""): SearchResponse {
  const query = rawQuery.trim();
  if (!query) {
    return {
      query: "",
      tab,
      jilid: jilidFilter,
      baitResults: [],
      kisahResults: [],
      counts: { semua: 0, kitab: 0, kutipan: 0, kisah: 0 },
    };
  }

  const { indexedBaits, indexedStories } = ensureIndex();
  const addr = parseAddressQuery(query);
  const { normPhrase, phraseSynonyms, tokens } = buildTokenQueries(query);

  // First, search Kisah so we also know which baits were referenced in matched kisah paragraphs
  const kisahResultsAll: KisahSearchResult[] = [];
  const baitKisahBoost = new Map<string, { score: number; terms: string[] }>();

  for (const is of indexedStories) {
    if (jilidFilter && !is.jilids.has(jilidFilter)) continue;

    const titleMatch = scoreField(is.normTitle, is.titleWords, normPhrase, phraseSynonyms, tokens);
    const matchedParagraphs: MatchedParagraph[] = [];
    const highlightSet = new Set<string>(titleMatch.matchedWords);

    for (const p of is.paragraphs) {
      let pScore = 0;
      const pMatch = scoreField(p.normText, p.words, normPhrase, phraseSynonyms, tokens);
      pScore += pMatch.score;
      for (const w of pMatch.matchedWords) highlightSet.add(w);

      // Direct address match inside story paragraph
      if (addr) {
        const hasRef = p.refs.some(
          (r) => r.bab === addr.bab && (!addr.bait || r.bait === addr.bait) && (!addr.jilid || r.jilid === addr.jilid),
        );
        if (hasRef) {
          pScore += 80;
          highlightSet.add(`${addr.bab}:${addr.bait ?? ""}`);
        }
      }

      if (pScore > 0) {
        matchedParagraphs.push({
          index: p.index,
          text: p.cleanText,
          refs: p.refs,
          score: pScore,
        });
        for (const r of p.refs) {
          const key = `${r.bab}:${r.bait}`;
          const prev = baitKisahBoost.get(key);
          if (!prev || pScore > prev.score) {
            baitKisahBoost.set(key, { score: pScore, terms: pMatch.matchedWords });
          }
        }
      }
    }

    matchedParagraphs.sort((a, b) => b.score - a.score || a.index - b.index);

    const totalStoryScore =
      titleMatch.score * 1.4 +
      (matchedParagraphs.length > 0 ? matchedParagraphs[0].score + Math.min(matchedParagraphs.length - 1, 3) * 6 : 0);

    if (totalStoryScore > 0) {
      // If only the story title matched, include the first paragraph as preview
      if (matchedParagraphs.length === 0 && is.paragraphs.length > 0) {
        const first = is.paragraphs[0];
        matchedParagraphs.push({
          index: first.index,
          text: first.cleanText,
          refs: first.refs,
          score: titleMatch.score,
        });
      }
      kisahResultsAll.push({
        story: is.story,
        storyIndex: is.storyIndex,
        matchedParagraphs: matchedParagraphs.slice(0, 3),
        titleMatched: titleMatch.score > 0,
        score: totalStoryScore,
        highlightTerms: [...highlightSet],
      });
    }
  }

  kisahResultsAll.sort((a, b) => b.score - a.score || a.storyIndex - b.storyIndex);

  // Second, search Baits (Kitab + Kutipan + Title + Address)
  const baitResultsAll: BaitSearchResult[] = [];

  for (const ib of indexedBaits) {
    if (jilidFilter && ib.bait.jilid !== jilidFilter) continue;

    let addrScore = 0;
    if (addr) {
      if (
        ib.bait.bab === addr.bab &&
        (!addr.bait || ib.bait.no === addr.bait) &&
        (!addr.jilid || ib.bait.jilid === addr.jilid)
      ) {
        addrScore = 200;
      }
    } else if (ib.code.startsWith(query)) {
      addrScore = 150;
    }

    const kutipanMatch = scoreField(ib.normKutipan, ib.kutipanWords, normPhrase, phraseSynonyms, tokens);
    const kitabMatch = scoreField(ib.normKitab, ib.kitabWords, normPhrase, phraseSynonyms, tokens);
    const titleMatch = scoreField(ib.normTitle, ib.titleWords, normPhrase, phraseSynonyms, tokens);

    const matchedIn = {
      kutipan: kutipanMatch.score > 0 || addrScore > 0,
      kitab: kitabMatch.score > 0 || addrScore > 0,
      title: titleMatch.score > 0,
      kisah: baitKisahBoost.has(`${ib.bait.bab}:${ib.bait.no}`),
    };

    // Combine scores: Kutipan and Kitab matches reinforce each other when both hit!
    let totalScore =
      addrScore +
      kutipanMatch.score * 1.25 +
      kitabMatch.score * 1.15 +
      titleMatch.score * 0.65 +
      (kutipanMatch.score > 0 && kitabMatch.score > 0 ? 20 : 0);

    // Check if the combined text of (kutipan + kitab + title) satisfies multi-word queries where one word is in kutipan and another in kitab
    if (tokens.length > 1) {
      const combinedTokens = new Set<number>();
      tokens.forEach((tq, idx) => {
        const single = [tq];
        if (
          scoreField(ib.normKutipan, ib.kutipanWords, tq.raw, [], single).score > 0 ||
          scoreField(ib.normKitab, ib.kitabWords, tq.raw, [], single).score > 0 ||
          scoreField(ib.normTitle, ib.titleWords, tq.raw, [], single).score > 0
        ) {
          combinedTokens.add(idx);
        }
      });
      if (combinedTokens.size === tokens.length) {
        totalScore += 30;
      }
    }

    if (totalScore > 0) {
      const highlightSet = new Set<string>([
        ...kutipanMatch.matchedWords,
        ...kitabMatch.matchedWords,
        ...titleMatch.matchedWords,
      ]);
      baitResultsAll.push({
        bait: ib.bait,
        code: ib.code,
        babTitle: ib.babTitle,
        jilidTitle: ib.jilidTitle,
        asli: ib.asli || undefined,
        stories: ib.stories,
        matchedIn,
        score: totalScore,
        highlightTerms: [...highlightSet],
      });
    }
  }

  baitResultsAll.sort((a, b) => b.score - a.score || a.bait.bab.localeCompare(b.bait.bab, undefined, { numeric: true }));

  const kitabOnly = baitResultsAll.filter((r) => r.matchedIn.kitab || r.matchedIn.title);
  const kutipanOnly = baitResultsAll.filter((r) => r.matchedIn.kutipan);

  const counts = {
    semua: baitResultsAll.length + kisahResultsAll.length,
    kitab: kitabOnly.length,
    kutipan: kutipanOnly.length,
    kisah: kisahResultsAll.length,
  };

  let filteredBaits = baitResultsAll;
  let filteredKisah = kisahResultsAll;

  if (tab === "kitab") {
    filteredBaits = kitabOnly;
    filteredKisah = [];
  } else if (tab === "kutipan") {
    filteredBaits = kutipanOnly;
    filteredKisah = [];
  } else if (tab === "kisah") {
    filteredBaits = [];
    filteredKisah = kisahResultsAll;
  }

  return {
    query,
    tab,
    jilid: jilidFilter,
    baitResults: filteredBaits,
    kisahResults: filteredKisah,
    counts,
  };
}

export type HighlightPart = {
  text: string;
  match: boolean;
};

/**
 * Splits `text` into segments so matched words/prefixes can be wrapped in `<mark>`.
 */
export function highlightParts(text: string, terms: string[]): HighlightPart[] {
  if (!text || !terms || terms.length === 0) {
    return [{ text, match: false }];
  }

  const cleanTerms = [...new Set(terms.map((t) => t.trim().toLowerCase()).filter((t) => t.length >= 2))].sort(
    (a, b) => b.length - a.length,
  );
  if (cleanTerms.length === 0) {
    return [{ text, match: false }];
  }

  const escaped = cleanTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");

  const parts: HighlightPart[] = [];
  let lastIndex = 0;
  for (const m of text.matchAll(re)) {
    const idx = m.index ?? 0;
    if (idx > lastIndex) {
      parts.push({ text: text.slice(lastIndex, idx), match: false });
    }
    parts.push({ text: m[0], match: true });
    lastIndex = idx + m[0].length;
  }
  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), match: false });
  }
  return parts.length > 0 ? parts : [{ text, match: false }];
}
