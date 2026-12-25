
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import type { Article } from "@/lib/articles";
import { articles } from "@/lib/articles";
import type { ReactNode } from "react";

const mathsArticleIllustrations: Record<string, { src: string; alt: string }> = {
  "7 Signs Your Child Is Memorising Maths Instead of Understanding It": {
    src: "/maths-understanding-signs.jpeg",
    alt: "A child thinks through a maths problem with coloured counting blocks.",
  },
  "Why Does Conceptual Understanding Matter?": {
    src: "/maths-conceptual-understanding.jpeg",
    alt: "A child explores number patterns and geometric shapes while working on maths.",
  },
  "4 Simple Ways Parents Can Help Children Understand Maths": {
    src: "/maths-practical-learning.jpeg",
    alt: "A child learns maths by building patterns with geometric blocks.",
  },
};

const articleHeroImages: Partial<
  Record<Article["slug"], { src: string; alt: string }>
> = {
  "maths-memorisation-vs-understanding": {
    src: "/maths-learning-tutor.jpeg",
    alt: "A tutor and child work through a maths problem together.",
  },
  "maths-anxiety-in-children": {
    src: "/maths-anxiety-classroom.png",
    alt: "A student looks anxious while working on a maths problem in class.",
  },
  "coding-for-kids-before-13": {
    src: "/coding-for-kids-learning.png",
    alt: "A child uses a computer to explore an educational game.",
  },
  "why-singapore-maths-is-effective": {
    src: "/singapore-maths-principles.png",
    alt: "A student uses visual models while learning mathematics.",
  },
  "aeis-exam-preparation-guide": {
    src: "/aeis-singapore-preparation.png",
    alt: "A student studies at home in Singapore.",
  },
  "ai-gamified-learning-for-kids": {
    src: "/ai-games-learning.png",
    alt: "A child learns with an educational game on a tablet and a friendly robot.",
  },
  "why-children-struggle-with-mathematics": {
    src: "/maths-learning-gaps.png",
    alt: "A child works through maths problems using model blocks.",
  },
  "growth-mindset-in-children": {
    src: "/growth-mindset-not-yet.png",
    alt: "A child builds a step-by-step tower of blocks while learning from mistakes.",
  },
  "ai-for-kids-essential-skills": {
    src: "/ai-skills-for-kids.png",
    alt: "A child works with a laptop surrounded by symbols for AI and creative thinking.",
  },
  "singapore-maths-curriculum-guide-parents": {
    src: "/singapore-maths-adaptation.png",
    alt: "A parent helps a child practise Singapore Maths with visual models.",
  },
  "future-of-education-classroom-2030": {
    src: "/future-classroom-2030.png",
    alt: "Children explore a future classroom with an AI assistant and digital learning tools.",
  },
};


const articleVideos: Record<string, { title: string; id: string }> = {
  "maths-memorisation-vs-understanding": {
    title: "Master Number Patterns & Sequences",
    id: "-z3kQhUlKLI",
  },
  "maths-anxiety-in-children": {
    title: "How to Find the Area of Rectangles",
    id: "-z3kQhUlKLI",
  },
  "why-singapore-maths-is-effective": {
    title: "How to Find the Area of Rectangles",
    id: "-z3kQhUlKLI",
  },
  "ai-gamified-learning-for-kids": {
    title: "Tug of War – The Ultimate Math Battle!",
    id: "FPaPKkQXB20",
  },
  "why-children-struggle-with-mathematics": {
    title: "Intellia Counting Numbers up to 100 – Part 1",
    id: "JVMaTKHyx9g",
  },
  "growth-mindset-in-children": {
    title: "Welcome to Intellia360 – Where Learning Becomes a Game!",
    id: "T7tZ6GHe9KU",
  },
  "ai-for-kids-essential-skills": {
    title: "Start Your Own AI-Powered Learning Centre",
    id: "6hyYVLv8hzY",
  },
  "singapore-maths-curriculum-guide-parents": {
    title: "Numbers & Counting – Reading and Writing Numbers (Part 2)",
    id: "-h24RrzRyGI",
  },
  "future-of-education-classroom-2030": {
    title: "Discover a Smarter Way to Learn with Intellia!",
    id: "Fxcp481F7VQ",
  },
};

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokenPattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\bMath Runner\b)/g;

  const externalLinkStyle = {
    color: "#123B66",
    textDecoration: "underline",
    textDecorationThickness: "1px",
    textUnderlineOffset: "3px",
    fontWeight: 600,
    cursor: "pointer",
  } as const;

  return text.split(tokenPattern).map((part, index) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

    if (linkMatch) {
      const [, label, url] = linkMatch;

      if (/^https?:\/\//i.test(url)) {
        return (
          <a
            key={`${keyPrefix}-${index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            style={externalLinkStyle}
          >
            {label}↗
          </a>
        );
      }

      return (
        <Link
          key={`${keyPrefix}-${index}`}
          href={url}
          style={externalLinkStyle}
        >
          {label}↗
        </Link>
      );
    }

    if (part === "Math Runner") {
      return (
        <a
          key={`${keyPrefix}-${index}`}
          href="https://intellia360.com/intelliaplay"
          target="_blank"
          rel="noopener noreferrer"
          style={externalLinkStyle}
        >
          {part}
        </a>
      );
    }

    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);

    if (boldMatch) {
      return (
        <strong key={`${keyPrefix}-${index}`}>
          {boldMatch[1]}
        </strong>
      );
    }

    const colonMatch = part.match(/^([^:\n]{1,80}:)(\s*)([\s\S]*)$/);

    if (colonMatch) {
      return (
        <>
          <strong>{colonMatch[1]}</strong>
          {colonMatch[2]}
          {colonMatch[3]}
        </>
      );
    }

    return part;
  });
}
function renderBody(body: string): ReactNode[] {
  const lines = body.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let paragraphLines: string[] = [];
  let i = 0;

  const flushParagraph = () => {
    const content = paragraphLines.join("\n").trim();

    if (content) {
      blocks.push(
        <p key={`paragraph-${blocks.length}`} style={{ whiteSpace: "pre-line" }}>
          {renderInline(content, `paragraph-${blocks.length}`)}
        </p>
      );
    }

    paragraphLines = [];
  };

  const parseCells = (line: string) =>
    line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());

  const isSeparatorRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .every((cell) => /^:?-{3,}:?$/.test(cell.trim()));

  while (i < lines.length) {
    const line = lines[i].trim();
    const nextLine = lines[i + 1]?.trim() ?? "";

    if (line.includes("|") && nextLine.includes("|") && isSeparatorRow(nextLine)) {
      flushParagraph();

      const headers = parseCells(line);
      i += 2;
      const rows: string[][] = [];

      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(parseCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`table-${blocks.length}`}
          style={{ overflowX: "auto", margin: "20px 0" }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {headers.map((header, index) => (
                  <th
                    key={index}
                    style={{
                      padding: "12px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    {renderInline(header, `table-head-${index}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {headers.map((_, cellIndex) => (
                    <td
                      key={cellIndex}
                      style={{
                        padding: "12px",
                        border: "1px solid #ddd",
                        verticalAlign: "top",
                      }}
                    >
                      {renderInline(
                        row[cellIndex] ?? "",
                        `table-${rowIndex}-${cellIndex}`
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

      continue;
    }

    const listMatch = line.match(/^([-*]|\d+\.)\s+(.+)$/);

    if (listMatch) {
      flushParagraph();

      const ordered = /^\d+\./.test(listMatch[1]);
      const items: string[] = [];

      while (i < lines.length) {
        const itemMatch = lines[i].trim().match(/^([-*]|\d+\.)\s+(.+)$/);

        if (!itemMatch || /^\d+\./.test(itemMatch[1]) !== ordered) break;

        items.push(itemMatch[2]);
        i++;
      }

      const ListTag = ordered ? "ol" : "ul";

      blocks.push(
        <ListTag key={`list-${blocks.length}`}>
          {items.map((item, index) => (
            <li key={index}>
              <span>
                {renderInline(item, `list-${blocks.length}-${index}`)}
              </span>
            </li>
          ))}
        </ListTag>
      );

      continue;
    }

    if (!line) {
      flushParagraph();
    } else {
      paragraphLines.push(lines[i]);
    }

    i++;
  }

  flushParagraph();
  return blocks;
}

export default function ArticleBody({ article }: { article: Article }) {
  const relatedArticles = articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        item.categorySlug === article.categorySlug
    )
    .slice(0, 2);

  const fallbackArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  const recommendations =
    relatedArticles.length >= 2 ? relatedArticles : fallbackArticles;

  const hasFinalThoughts = article.sections.some(
    (section) => section.heading.trim().toLowerCase() === "final thoughts"
  );
  const articleVideo = articleVideos[article.slug];

  const articleHeroImage = articleHeroImages[article.slug];
  const usesMathsSectionIllustrations =
    article.slug === "maths-memorisation-vs-understanding";

  const renderArticleCta = () => (
    article.ctaHeading &&
    article.ctas &&
    article.ctas.length > 0 && (
    <div className={`game-card${articleVideo ? " game-card-with-video" : ""}`}>
        <div className="game-card-copy">
          <span className="eyebrow">CONTINUE YOUR LEARNING</span>
          <h2>{article.ctaHeading}</h2>

          {article.ctaBody && (
            <p>{renderInline(article.ctaBody, "article-cta-body")}</p>
          )}

          <div className="cta-row">
            {article.ctas.map((cta) => (
              <a
                key={`${cta.label}-${cta.url}`}
                href={cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {cta.label} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        {articleVideo && (
          <div className="game-card-video">
            <h3>Explore Intellia360 in Action</h3>
            <iframe
              src={`https://www.youtube.com/embed/${articleVideo.id}`}
              title={articleVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
      </div>
    )
  );

  return (
    <main className="article-page">
      <div className="article-breadcrumb">
        <Link href="/discover">Blog</Link>
        <span>/</span>
        <Link href={`/category/${article.categorySlug}`}>
          {article.category}
        </Link>
        <span>/</span>
        <span>Article {String(article.id).padStart(2, "0")}</span>
      </div>

      <header
        className={`article-hero accent-${article.accent}${
          articleHeroImage ? " article-hero-with-photo" : ""
        }`}
      >
        <div className="article-hero-copy">
          <span className="pill">{article.category}</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>

          <div className="article-byline">
            <span className="author-avatar">i</span>
            <span>
              <b>Intellia360 Editorial Team</b>
              <small>Learning & Discovery</small>
            </span>
            <i />
            <span>
              <Clock3 size={14} />
              {article.readTime}
            </span>
          </div>
        </div>

        <div
          className={`article-hero-art${
            articleHeroImage ? " article-hero-photo" : ""
          }`}
        >
          {articleHeroImage ? (
            <Image
              src={articleHeroImage.src}
              alt={articleHeroImage.alt}
              fill
              priority
              quality={100}
              sizes="(max-width: 450px) calc(100vw - 24px), (max-width: 650px) 426px, (max-width: 900px) 52vw, (max-width: 1180px) 52vw, 614px"
              className="article-hero-image"
            />
          ) : (
            <>
              <span>{article.icon}</span>
              <small>DISCOVER · LEARN · GROW</small>
            </>
          )}
        </div>
      </header>

      <div className="article-layout">
        <aside className="article-aside">
          <div className="aside-box">
            <b>
              <BookOpen size={16} /> In this article
            </b>

            {article.sections.map((section, index) => (
              <a key={section.heading} href={`#section-${index}`}>
                {section.heading}
              </a>
            ))}
          </div>
        </aside>

        <article className="article-content">
          <div className="article-intro">
            <span className="dropcap">{article.intro[0]}</span>
            {article.intro.slice(1)}
          </div>

          {article.sections.map((section, index) => {
            const illustration = usesMathsSectionIllustrations
              ? mathsArticleIllustrations[section.heading]
              : undefined;

            return (
              <div key={section.heading}>
                {article.ctaPosition === "before-final-thoughts" &&
                  section.heading.trim().toLowerCase() === "final thoughts" &&
                  renderArticleCta()}

                <section id={`section-${index}`} className="content-section">
                  <span className="section-index">
                    {String(index + 1).padStart(2, "0")} / EXPLORE
                  </span>

                  <h2>{section.heading}</h2>

                  {renderBody(section.body)}
{section.bullets && (
  <ul>
    {section.bullets.map((bullet) => {
      const colonIndex = bullet.indexOf(":");

      return (
        <li key={bullet}>
          <CheckCircle2 size={16} />
          <span>
            {colonIndex !== -1 ? (
              <>
                <strong>{bullet.slice(0, colonIndex + 1)}</strong>
                {bullet.slice(colonIndex + 1)}
              </>
            ) : (
              bullet
            )}
          </span>
        </li>
      );
    })}
  </ul>
)}
                  {section.closing && (
                    <p>{renderInline(section.closing, `closing-${index}`)}</p>
                  )}
                </section>

                {illustration && (
                  <figure className="article-section-illustration">
                    <Image
                      src={illustration.src}
                      alt={illustration.alt}
                      width={1344}
                      height={756}
                      quality={100}
                      sizes="(max-width: 650px) calc(100vw - 36px), (max-width: 1120px) 65vw, 720px"
                    />
                  </figure>
                )}
              </div>
            );
          })}

          {article.ctaPosition !== "before-final-thoughts" || !hasFinalThoughts
            ? renderArticleCta()
            : null}
        </article>
      </div>

      {recommendations.length > 0 && (
        <section className="section-wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">CONTINUE YOUR DISCOVERY</div>
              <h2>
                Read <span>next.</span>
              </h2>
              <p>Explore more ideas and keep learning.</p>
            </div>

            <Link href="/discover" className="text-link">
              All articles <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="article-grid">
            {recommendations.map((item) => (
              <Link
                key={item.slug}
                href={`/articles/${item.slug}`}
                className={`article-card accent-${item.accent}`}
              >
                <div className="article-art">
  <Image
    src={
      ({
        1: "/images/articles/article_thumbnails/maths-understanding.png",
        2: "/images/articles/article_thumbnails/maths-anxiety.png",
        3: "/images/articles/article_thumbnails/coding-kids.png",
        4: "/images/articles/article_thumbnails/singapore-maths.png",
        5: "/images/articles/article_thumbnails/aeis-guide.png",
        6: "/images/articles/article_thumbnails/ai-gamified-learning.png",
        7: "/images/articles/article_thumbnails/maths-gaps.png",
        8: "/images/articles/article_thumbnails/icant-not yet.png",
        9: "/images/articles/article_thumbnails/ai-literacy.png",
        10: "/images/articles/article_thumbnails/Singapore-%20curriculum.png",
        11: "/images/articles/article_thumbnails/future-classroom.png",
      } as Record<number, string>)[item.id]
    }
    alt={item.title}
    fill
    sizes="(max-width: 768px) 100vw, 50vw"
    className="article-thumbnail"
  />

  <span className="art-kicker">{item.category}</span>
  <span className="art-number">
    {String(item.id).padStart(2, "0")}
  </span>
</div>

                <div className="article-card-body">
                  <div className="card-meta">
                    <span>{item.category}</span>
                    <span>
                      <Clock3 size={13} />
                      {item.readTime}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>

                  <span className="read-link">
                    Read article <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="article-end-cta">
        <span className="eyebrow">ONE DISCOVERY LEADS TO ANOTHER</span>

        <h2>
          Where will your curiosity
          <br />
          <span>take you next?</span>
        </h2>

        <p>
          Keep exploring with Intellia360. Discover new learning
          experiences and turn curiosity into meaningful skills.
        </p>

        <div className="cta-row">
          <a
            href="https://intellia360.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Explore Intellia360 <ArrowUpRight size={17} />
          </a>

          <Link href="/discover" className="btn-outline">
            Explore more articles
          </Link>
        </div>

        <Link href="/discover" className="back-link">
          <ArrowLeft size={15} /> Back to all articles
        </Link>
      </section>
    </main>
  );
}
