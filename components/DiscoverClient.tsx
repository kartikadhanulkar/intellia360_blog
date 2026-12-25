

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowUpRight,
  Clock3,
  Sparkles,
  Gamepad2,
  ChevronRight,
  Hourglass,
  Command,
} from "lucide-react";
import { articles, categories } from "@/lib/articles";

const intelliaPlayUrl = "https://intellia360.com/intelliaplay";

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

function ArticleCard({ a }: { a: (typeof articles)[number] }) {
  return (
    <Link
      href={`/articles/${a.slug}`}
      className={`article-card accent-${a.accent}`}
    >
      <div className="article-art">
        <Image
          src={articleThumbnails[a.id]}
          alt={a.title}
          fill
          sizes="(max-width: 760px) 100vw, 33vw"
          className="article-thumbnail"
        />

        <span className="art-kicker">
          {a.category.split("&")[0].trim()}
        </span>

        <span className="art-number">
          {String(a.id).padStart(2, "0")}
        </span>
      </div>

      <div className="article-card-body">
        <div className="card-meta">
          <span>{a.category}</span>
          <span>
            <Clock3 size={13} />
            {a.readTime}
          </span>
        </div>

        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>

        <span className="read-link">
          Read article <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}

export default function DiscoverClient() {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          (active === "all" || a.categorySlug === active) &&
          `${a.title} ${a.excerpt} ${a.category}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [active, query]
  );

  const featuredArticle = articles[0];

  return (
    <main>
      {/* HERO SECTION */}
      <section className="discover-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> THE INTELLIA360 DISCOVERY HUB
          </div>

          <h1>
            Curiosity is the
            <br />
            <span>start of everything.</span>
          </h1>

          <p>
            Explore ideas, discover new skills and turn every
            question into an opportunity to learn.
          </p>

          <div className="hero-buttons">
            <a className="btn-primary" href="#articles">
              Explore articles <ArrowUpRight size={17} />
            </a>

            <a className="btn-ghost" href={intelliaPlayUrl}>
              <Gamepad2 size={17} /> Play & learn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="infinite-stage" aria-hidden="true">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <span className="orbit-node node-one" />
            <span className="orbit-node node-two" />
            <span className="orbit-node node-three" />
            <div className="infinity-card">
              <span className="infinity-symbol">∞</span>
              <span className="infinity-label">Infinite Learning</span>
            </div>
          </div>

          <div className="feature-cards">
            <div className="feature-card feature-card-think">
              <span className="feature-icon feature-icon-blue" aria-hidden="true">
                <Hourglass size={20} />
              </span>
              <div>
                <b>Think deeper</b>
                <small>Math & discovery</small>
              </div>
            </div>

            <div className="feature-card feature-card-build">
              <span className="feature-icon feature-icon-purple" aria-hidden="true">
                <Command size={20} />
              </span>
              <div>
                <b>Build tomorrow</b>
                <small>AI & future skills</small>
              </div>
            </div>

            <div className="feature-card feature-card-play">
              <span className="feature-icon feature-icon-orange" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <div>
                <b>Learn by playing</b>
                <small>Challenges & games</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section-wrap category-section" id="categories">
        <div className="section-heading">
          <div>
            <div className="eyebrow">FIND YOUR NEXT DISCOVERY</div>
            <h2>
              Explore by <span>interest.</span>
            </h2>
            <p>Choose a topic and follow your curiosity.</p>
          </div>

          <a className="text-link" href="#articles">
            View all articles <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="category-grid">
          {categories.map((c) => {
            const count = articles.filter(
              (a) => a.categorySlug === c.slug
            ).length;

            const hasCategoryImage = [
              "parenting",
              "ai-coding",
              "singapore-education",
              "future-education",
            ].includes(c.slug);

            return (
              <button
                key={c.slug}
                onClick={() => {
                  setActive(c.slug);
                  document
                    .getElementById("articles")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`category-card cat-${c.color}${
                  c.slug === "mathematics"
                    ? " category-card-with-thumbnail"
                    : ""
                }${
                  hasCategoryImage ? " category-card-image" : ""
                }${c.slug === "ai-coding" ? " category-card-ai" : ""}${
                  c.slug === "singapore-education"
                    ? " category-card-singapore"
                    : ""
                }${c.slug === "future-education" ? " category-card-future" : ""}`}
                aria-label={
                  c.slug === "mathematics"
                    ? `${c.name}. ${c.description} ${count} articles`
                    : undefined
                }
              >
                {c.slug === "mathematics" ? (
                  <Image
                    className="category-thumbnail"
                    src="/mathematics-learning-thumbnail.png"
                    alt=""
                    fill
                    quality={100}
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                ) : (
                  <>
                    {hasCategoryImage ? (
                      <span className="category-image-full" />
                    ) : (
                      <span className="category-icon">{c.icon}</span>
                    )}

                    <span className="category-count">
                      {String(count).padStart(2, "0")} ARTICLES
                    </span>
                  </>
                )}

                <b>{c.name}</b>
                <small>{c.description}</small>

                <span className="category-arrow">
                  <ChevronRight size={17} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredArticle && (
        <section className="featured-section">
          <div className="featured-label">
            <Sparkles size={15} /> EDITOR'S PICK
          </div>

          <div className="featured-content">
            <div>
              <span className="pill">FEATURED ARTICLE</span>

              <h2>{featuredArticle.title}</h2>

              <p>{featuredArticle.excerpt}</p>

              <Link
                className="btn-primary"
                href={`/articles/${featuredArticle.slug}`}
              >
                Discover the story <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="featured-art">
              <div className="feature-ring">
                {featuredArticle.icon}
              </div>
              <span className="feature-chip chip-a">1/2 + 1/2 = 1</span>
              <span className="feature-chip chip-b">12:30</span>
              <span className="feature-chip chip-c">3 × 4 = 12</span>
            </div>
          </div>
        </section>
      )}

      {/* ARTICLE LIBRARY */}
      <section className="section-wrap articles-section" id="articles">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE LEARNING LIBRARY</div>
            <h2>
              Ideas worth <span>exploring.</span>
            </h2>
            <p>
              Useful reads for children, parents, teachers and schools.
            </p>
          </div>

          <div className="article-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
            />
          </div>
        </div>

        <div className="filter-row">
          <button
            className={active === "all" ? "filter active" : "filter"}
            onClick={() => setActive("all")}
          >
            All articles <span>{articles.length}</span>
          </button>

          {categories.map((c) => (
            <button
              key={c.slug}
              className={
                active === c.slug ? "filter active" : "filter"
              }
              onClick={() => setActive(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="article-grid">
          {filtered.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            No articles found. Try another search or category.
          </div>
        )}
      </section>

      {/* INTELLIAPLAY BANNER */}
      <section className="play-banner" id="activities">
        <div className="play-icon">
          <Gamepad2 size={31} />
        </div>

        <div>
          <div className="eyebrow">READ IT. TRY IT. PLAY IT.</div>
          <h2>Learning doesn't stop at the last paragraph.</h2>
          <p>
            Take what you've discovered into IntelliaPlay and
            practise through interactive challenges.
          </p>
        </div>

        <a href={intelliaPlayUrl} className="btn-primary">
          Explore IntelliaPlay <ArrowUpRight size={17} />
        </a>
      </section>

      {/* CLOSING CTA */}
      <section className="closing-cta">
        <div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>

        <h2>
          Keep your curiosity
          <br />
          <span>in motion.</span>
        </h2>

        <p>
          Explore Intellia360 and discover new ways to learn,
          practise and grow.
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
        </div>
      </section>
    </main>
  );
}
