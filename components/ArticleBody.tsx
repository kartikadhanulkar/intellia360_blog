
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

type ArticleSectionIllustration = { src: string; alt: string };

const articleSectionIllustrations: Partial<
  Record<Article["slug"], Record<string, ArticleSectionIllustration>>
> = {
  "maths-memorisation-vs-understanding": {
    "7 Signs Your Child Is Memorising Maths Instead of Understanding It": {
      src: "/images/articles/article-content/Article 1/art 1(1).jpeg",
      alt: "A child pauses over a maths worksheet while thinking through shapes and number blocks.",
    },
    "Why Does Conceptual Understanding Matter?": {
      src: "/images/articles/article-content/Article 1/art 1(2).jpeg",
      alt: "A child studies a maths problem with coloured manipulatives and a workbook.",
    },
    "4 Simple Ways Parents Can Help Children Understand Maths": {
      src: "/images/articles/article-content/Article 1/art 1(3).jpeg",
      alt: "A child builds geometric patterns with hands-on maths blocks.",
    },
  },
  "maths-anxiety-in-children": {
    "Why Do Children Develop a Fear of Maths?": {
      src: "/images/articles/article-content/Article 2/art 2 (1).jpeg",
      alt: "A child looks worried while working through a maths worksheet alone.",
    },
    "5 Signs Your Child May Have Maths Anxiety": {
      src: "/images/articles/article-content/Article 2/art 2 (2).jpeg",
      alt: "A parent reassures a child who is struggling with maths homework.",
    },
    "5 Simple Ways Parents Can Build Maths Confidence": {
      src: "/images/articles/article-content/Article 2/art 2 (3).jpeg",
      alt: "A parent and child practise maths together with coloured manipulatives.",
    },
  },
  "coding-for-kids-before-13": {
    "5 Reasons Children Should Learn Coding": {
      src: "/images/articles/article-content/Article 3/art 3 (1).jpeg",
      alt: "A child explores coding on a laptop at home.",
    },
    "How Can Parents Introduce Coding?": {
      src: "/images/articles/article-content/Article 3/art 3 (2).jpeg",
      alt: "A child studies visual coding patterns on a laptop.",
    },
    "What Is the Right Age to Start Coding?": {
      src: "/images/articles/article-content/Article 3/art 3 (3).jpeg",
      alt: "A teacher introduces coding concepts to a classroom of children.",
    },
  },
  "why-singapore-maths-is-effective": {
    "1. Understanding Before Memorising": {
      src: "/images/articles/article-content/Article 4/art 4 (1).jpeg",
      alt: "A student learns maths concepts by arranging concrete blocks.",
    },
    "2. Learning Through Visuals": {
      src: "/images/articles/article-content/Article 4/art 4 (2).jpeg",
      alt: "A student writes and draws visual maths models in a workbook.",
    },
    "3. Moving from Simple to Complex": {
      src: "/images/articles/article-content/Article 4/art 4 (3).jpeg",
      alt: "A parent and child explore geometric shapes with hands-on pieces.",
    },
    "4. Focus on Problem-Solving": {
      src: "/images/articles/article-content/Article 4/art 4 (4).jpeg",
      alt: "A student uses a tablet to explore visual maths problems.",
    },
  },
  "aeis-exam-preparation-guide": {
    "5 Ways to Prepare Your Child for AEIS": {
      src: "/images/articles/article-content/Article 5/art 5 (1).jpeg",
      alt: "A student prepares for an exam with maths books and practice papers.",
    },
    "How Can Parents Support Their Children?": {
      src: "/images/articles/article-content/Article 5/art 5 (2).jpeg",
      alt: "A parent supports a student arriving at a Singapore school.",
    },
    "What Is the AEIS Exam?": {
      src: "/images/articles/article-content/Article 5/art 5 (3).jpeg",
      alt: "Students walk together through a school campus.",
    },
  },
  "ai-gamified-learning-for-kids": {
    "What Is AI-Powered Gamified Learning?": {
      src: "/images/articles/article-content/Article 6/art 6 (1).jpeg",
      alt: "A child explores an interactive learning game with an AI assistant.",
    },
    "5 Ways AI and Gamification Can Improve Learning": {
      src: "/images/articles/article-content/Article 6/art 6 (2).jpeg",
      alt: "A student practises a learning game on a tablet.",
    },
    "What Should Parents Look for in an AI Learning Platform?": {
      src: "/images/articles/article-content/Article 6/art 6 (3).jpeg",
      alt: "A child uses a computer with an AI learning companion.",
    },
  },
  "why-children-struggle-with-mathematics": {
    "1. Weak Number Sense": {
      src: "/images/articles/article-content/Article 7/art 7 (1).jpeg",
      alt: "A child builds a structure with blocks while exploring numbers and patterns.",
    },
    "2. Difficulty Understanding Place Value": {
      src: "/images/articles/article-content/Article 7/art 7 (2).jpeg",
      alt: "A parent guides a child through a hands-on maths activity with blocks.",
    },
    "More Practice Isn't Always the Answer": {
      src: "/images/articles/article-content/Article 7/art 7 (3).jpeg",
      alt: "A child experiments with geometric blocks instead of repeating worksheets.",
    },
  },
  "growth-mindset-in-children": {
    "What Is a Growth Mindset?": {
      src: "/images/articles/article-content/Article 8/art 8 (1).jpeg",
      alt: "A child feels frustrated while working through a challenging puzzle.",
    },
    "5 Ways Parents Can Build a Growth Mindset": {
      src: "/images/articles/article-content/Article 8/art 8 (2).jpeg",
      alt: "A child keeps experimenting with blocks to solve a problem.",
    },
    "Can Interactive Learning Encourage a Growth Mindset?": {
      src: "/images/articles/article-content/Article 8/art 8 (3).jpeg",
      alt: "A grandparent helps a child build shapes with learning blocks.",
    },
  },
  "ai-for-kids-essential-skills": {
    "What Is AI? A Simple Explanation for Children": {
      src: "/images/articles/article-content/Article 9/art 9 (1).jpeg",
      alt: "A child uses creative digital tools alongside an AI assistant.",
    },
    "5 Important AI Skills Children Should Learn": {
      src: "/images/articles/article-content/Article 9/art 9 (2).jpeg",
      alt: "A student explores an interactive AI learning activity in class.",
    },
    "How Can Parents Introduce AI to Children?": {
      src: "/images/articles/article-content/Article 9/art 9 (3).jpeg",
      alt: "Children explore a garden together with a digital learning device.",
    },
  },
  "singapore-maths-curriculum-guide-parents": {
    "1. Understanding Singapore's Mathematics Curriculum": {
      src: "/images/articles/article-content/Article 10/art 10(1).jpeg",
      alt: "Students work with maths models in a Singapore classroom.",
    },
    "2. Signature Methods Your Child Will Meet": {
      src: "/images/articles/article-content/Article 10/art 10(2).jpeg",
      alt: "Classmates collaborate on visual maths activities at their desks.",
    },
    "4. How Parents Can Prepare Before Moving": {
      src: "/images/articles/article-content/Article 10/art 10 (3).jpeg",
      alt: "A parent and child use everyday shopping to practise maths.",
    },
  },
  "future-of-education-classroom-2030": {
    "3. Collaborative Quests Replacing Solo Drills": {
      src: "/images/articles/article-content/Article 11/art 11 ( 1).jpeg",
      alt: "Children collaborate around a hands-on activity in a future classroom.",
    },
    "2. AI as an Everyday Learning Assistant": {
      src: "/images/articles/article-content/Article 11/art 11 (2).jpeg",
      alt: "A student uses a tablet with an AI learning assistant.",
    },
    "4. Virtual and Augmented Reality Classrooms": {
      src: "/images/articles/article-content/Article 11/art 11 (3).jpeg",
      alt: "Students explore a high-tech greenhouse with a tablet.",
    },
  },
};

const articleHeroImages: Partial<
  Record<Article["slug"], { src: string; alt: string }>
> = {
  "maths-memorisation-vs-understanding": {
    src: "/images/articles/Banner_images/article Banner 1.jpeg",
    alt: "A parent helps a child reason through a maths question.",
  },
  "maths-anxiety-in-children": {
    src: "/images/articles/Banner_images/article Banner 2.jpeg",
    alt: "A student looks anxious while working on a maths problem in class.",
  },
  "coding-for-kids-before-13": {
    src: "/images/articles/Banner_images/article Banner 3.jpeg",
    alt: "A child explores a coding project on a computer.",
  },
  "why-singapore-maths-is-effective": {
    src: "/images/articles/Banner_images/article Banner 4.jpeg",
    alt: "A student uses visual models while learning mathematics.",
  },
  "aeis-exam-preparation-guide": {
    src: "/images/articles/Banner_images/article Banner 5.jpeg",
    alt: "A student studies at home while preparing for school in Singapore.",
  },
  "ai-gamified-learning-for-kids": {
    src: "/images/articles/Banner_images/article Banner 6.jpeg",
    alt: "Two children explore an interactive learning game together.",
  },
  "why-children-struggle-with-mathematics": {
    src: "/images/articles/Banner_images/article Banner 7.jpeg",
    alt: "A child works through a maths problem with blocks and shapes.",
  },
  "growth-mindset-in-children": {
    src: "/images/articles/Banner_images/article Banner 8.jpeg",
    alt: "A child experiments with a geometric puzzle.",
  },
  "ai-for-kids-essential-skills": {
    src: "/images/articles/Banner_images/article Banner 9.jpeg",
    alt: "A child explores AI concepts using digital learning tools.",
  },
  "singapore-maths-curriculum-guide-parents": {
    src: "/images/articles/Banner_images/article Banner 10.jpeg",
    alt: "A parent helps a child practise Singapore Maths with visual models.",
  },
  "future-of-education-classroom-2030": {
    src: "/images/articles/Banner_images/article Banner 11.jpeg",
    alt: "Children explore an interactive learning experience in a future classroom.",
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
    "coding-for-kids-before-13": {
    title: "Teacher Testimonials",
    id: "85nPHfphECs",
  },
  "aeis-exam-preparation-guide": {
    title: "Start Your Own AI-Powered Learning Centre",
    id: "6hyYVLv8hzY",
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

const cubeFaces = ["front", "back", "right", "left", "top", "bottom"];
const triangleSides = ["front", "side-left", "side-right"];

const mathSymbols = [
  ["plus", "+"], ["times", "×"], ["divide", "÷"], ["root", "√"], ["pi", "π"],
  ["integral", "∫"], ["sigma", "Σ"], ["infinity", "∞"], ["theta", "θ"],
  ["power", "x²"], ["minus", "−"], ["percent", "%"],
];

const shapes = [
  "wire-cube decor-wire-one", "wire-cube decor-wire-two",
  "sphere decor-sphere-one", "sphere decor-sphere-two",
  "square decor-square-one", "square decor-square-two",
  "graph decor-graph-one", "graph decor-graph-two",
  "axis decor-axis-one", "axis decor-axis-two",
  "orbit decor-orbit-one", "orbit decor-orbit-two",
  "dots decor-dots-one", "dots decor-dots-two",
];

const articleThumbnails: Record<number, string> = {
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
};

export default function ArticleBody({ article }: { article: Article }) {
  const others = articles.filter((item) => item.slug !== article.slug);
  const related = others.filter((item) => item.categorySlug === article.categorySlug);
  const recommendations = (related.length >= 2 ? related : others).slice(0, 2);

  const hasFinalThoughts = article.sections.some(
    (section) => section.heading.trim().toLowerCase() === "final thoughts"
  );
  const articleVideo = articleVideos[article.slug];
  const articleHeroImage = articleHeroImages[article.slug];

  const renderArticleCta = () =>
    article.ctaHeading && article.ctas && article.ctas.length > 0 && (
      <div className={`game-card${articleVideo ? " game-card-with-video" : ""}`}>
        <div className="game-card-copy">
          <span className="eyebrow">CONTINUE YOUR LEARNING</span>
          <h2>{article.ctaHeading}</h2>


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
    );

  return (
    <main className="article-page">
      <div className="article-breadcrumb">
        <Link href="/discover">Blog</Link>
        <span>/</span>
        <Link href={`/category/${article.categorySlug}`}>{article.category}</Link>
        <span>/</span>
        <span>Article {String(article.id).padStart(2, "0")}</span>
      </div>

      <div className="article-floating-decor" aria-hidden="true">
        {["one", "two", "three"].map((name) => (
          <span key={name} className={`decor-cube decor-cube-${name}`}>
            {cubeFaces.map((face) => (
              <i key={face} className={`cube-face cube-${face}`} />
            ))}
          </span>
        ))}

        {["one", "two"].map((name) => (
          <span key={name} className={`decor-triangle decor-triangle-${name}`}>
            {triangleSides.map((side) => (
              <i key={side} className={`triangle-${side}`} />
            ))}
          </span>
        ))}

        {mathSymbols.map(([name, symbol]) => (
          <span key={name} className={`decor-math decor-${name}`}>{symbol}</span>
        ))}

        {shapes.map((shape) => (
          <span key={shape} className={`decor-${shape}`} />
        ))}

        <span className="decor-formula decor-formula-one">a² + b² = c²</span>
        <span className="decor-formula decor-formula-two">E = mc²</span>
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
              sizes="(max-width: 650px) calc(100vw - 24px), (max-width: 900px) calc(100vw - 36px), (max-width: 1236px) calc(100vw - 36px), 1180px"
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

      <div className="book-page">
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
              const illustration =
                articleSectionIllustrations[article.slug]?.[section.heading];

              return (
                <div key={section.heading}>
                  {article.ctaPosition === "before-final-thoughts" &&
                    section.heading.trim().toLowerCase() === "final thoughts" &&
                    renderArticleCta()}
                      {article.ctaBody && (
                     <p>{renderInline(article.ctaBody, "article-cta-body")}</p>
                                )}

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
                      src={articleThumbnails[item.id]}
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
      </div>
    </main>
  );
}