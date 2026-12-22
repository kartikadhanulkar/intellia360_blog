
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { Article } from "@/lib/articles";
import { articles } from "@/lib/articles";

const intelliaPlayUrl = "https://intellia360.com/intelliaplay";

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

  return (
    <main className="article-page">
      {/* BREADCRUMB */}
      <div className="article-breadcrumb">
        <Link href="/discover">Blog</Link>
        <span>/</span>
        <Link href={`/category/${article.categorySlug}`}>
          {article.category}
        </Link>
        <span>/</span>
        <span>Article {String(article.id).padStart(2, "0")}</span>
      </div>

      {/* ARTICLE HEADER */}
      <header className={`article-hero accent-${article.accent}`}>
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

        <div className="article-hero-art">
          <span>{article.icon}</span>
          <small>DISCOVER · LEARN · GROW</small>
        </div>
      </header>

      {/* ARTICLE CONTENT */}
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

          <div className="aside-note">
            <Lightbulb size={18} />
            <b>Curiosity prompt</b>
            <p>
              As you read, think about one way you could use this
              idea in real life.
            </p>
          </div>
        </aside>

        <article className="article-content">
          <div className="article-intro">
            <span className="dropcap">{article.intro[0]}</span>
            {article.intro.slice(1)}
          </div>

          {article.sections.map((section, index) => (
            <section
              id={`section-${index}`}
              className="content-section"
              key={section.heading}
            >
              <span className="section-index">
                {String(index + 1).padStart(2, "0")} / EXPLORE
              </span>

              <h2>{section.heading}</h2>
              <p>{section.body}</p>

              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckCircle2 size={16} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* ACTIVITY */}
          <div className="try-card">
            <div className="try-card-icon">
              <Sparkles size={21} />
            </div>

            <span className="eyebrow">
              YOUR TURN · TRY IT YOURSELF
            </span>

            <h2>Make the idea your own.</h2>
            <p>{article.activity}</p>

            <span className="try-foot">
              Think it through · Try a strategy · Explain what you discovered
            </span>
          </div>

          {/* INTELLIAPLAY */}
          <div className="game-card">
            <div className="game-card-art">
              <Gamepad2 size={38} />
              <span>INTELLIAPLAY</span>
            </div>

            <div className="game-card-copy">
              <span className="eyebrow">TAKE IT INTO PLAY</span>

              <h2>{article.game}</h2>
              <p>{article.gameDescription}</p>

              <a
                href={intelliaPlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Explore IntelliaPlay <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* REFLECTION */}
          <section className="article-faq">
            <span className="eyebrow">KEEP EXPLORING</span>

            <h2>Questions to think about</h2>

            <p>
              What is one idea from this article you would like
              to explore further? How could you test it, explain
              it or share it with someone else?
            </p>
          </section>
        </article>
      </div>

      {/* RELATED ARTICLES */}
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
                  <span className="art-orbit" />
                  <span className="art-icon">{item.icon}</span>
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

      {/* CLOSING CTA */}
      <section className="article-end-cta">
        <span className="eyebrow">
          ONE DISCOVERY LEADS TO ANOTHER
        </span>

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
