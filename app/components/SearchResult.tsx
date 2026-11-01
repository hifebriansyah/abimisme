import { Link } from "react-router";
import { refPath, refText } from "~/lib/content";
import { type KisahSearchResult } from "~/lib/search";
import { useShare } from "~/lib/share";
import { Highlighted } from "./BaitCard";
import { Button, ButtonLink } from "./Button";
import { Icon } from "./Icon";

export type KisahSearchResultProps = {
  result: KisahSearchResult;
};

/**
 * Kisah search result card with deep-links to matching paragraphs (`/kisah/:slug#p-N`).
 */
export function KisahResultCard({ result }: KisahSearchResultProps) {
  const { share } = useShare();
  const { story, storyIndex, matchedParagraphs, highlightTerms } = result;

  return (
    <article className="search-result kisah-result card">
      <div className="kicker">
        Kisah {storyIndex + 1}
        {story.who ? ` · bersama ${story.who}` : ""}
      </div>
      <h2>
        <Link to={`/kisah/${story.slug}`}>
          <Highlighted text={story.title} terms={highlightTerms} />
        </Link>
      </h2>
      <div className="search-paras">
        {matchedParagraphs.map((p) => (
          <div key={p.index} className="search-para">
            <p>
              <Highlighted text={p.text} terms={highlightTerms} />
            </p>
            <div className="search-para-links">
              <Link className="search-para-jump" to={`/kisah/${story.slug}#p-${p.index}`}>
                Paragraf {p.index} →
              </Link>
              {p.refs.map((r, i) => (
                <Link key={i} className="tag" to={refPath(r)}>
                  Kitab {refText(r)}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <footer className="search-footer">
        <div className="tags">
          {story.refs.slice(0, 4).map((r, i) => (
            <Link key={i} className="tag" to={refPath(r)}>
              {refText(r)}
            </Link>
          ))}
        </div>
        <div className="search-actions">
          <ButtonLink
            primary
            to={
              matchedParagraphs[0]
                ? `/kisah/${story.slug}#p-${matchedParagraphs[0].index}`
                : `/kisah/${story.slug}`
            }
          >
            Baca kisah →
          </ButtonLink>
          <Button onClick={() => share(`/kisah/${story.slug}`, story.title)}>
            <Icon name="share" /> Bagikan
          </Button>
        </div>
      </footer>
    </article>
  );
}
