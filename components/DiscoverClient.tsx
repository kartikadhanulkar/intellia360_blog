

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowUpRight,
  ChevronLeft,
  Clock3,
  Sparkles,
  Gamepad2,
  ChevronRight,
  Hourglass,
  Command,
  Lightbulb,
  Puzzle,
  Sigma,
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
  10: "/images/articles/article_thumbnails/Singapore- curriculum.png",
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
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isFeaturedHovered, setIsFeaturedHovered] = useState(false);
  const [isFeaturedFocused, setIsFeaturedFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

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

  const featuredArticle = articles[featuredIndex];
  const isFeaturedPaused =
    isFeaturedHovered || isFeaturedFocused || prefersReducedMotion;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isFeaturedPaused || articles.length < 2) return;

    const timeoutId = window.setTimeout(() => {
      setFeaturedIndex((currentIndex) => (currentIndex + 1) % articles.length);
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [featuredIndex, isFeaturedPaused]);

  const selectFeaturedArticle = (index: number) => {
    setFeaturedIndex((index + articles.length) % articles.length);
  };

  return (
    <main>
      {/* HERO SECTION */}
      <section className="discover-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>THE INTELLIA360 DISCOVERY HUB</span>
          </div>

          <h1>
            <span className="hero-heading-first">Curiosity is the</span>
            <br />
            <span className="hero-heading-second">start of everything.</span>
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
            <span className="hero-planet" />
            <Sigma
              className="hero-decoration hero-decoration-sigma"
              size={30}
            />
            <Lightbulb
              className="hero-decoration hero-decoration-lightbulb"
              size={32}
            />
            <Puzzle
              className="hero-decoration hero-decoration-puzzle"
              size={34}
            />
            <Sparkles
              className="hero-decoration hero-decoration-sparkle"
              size={24}
            />
            <span className="hero-math-symbol math-symbol-two">2</span>
            <span className="hero-math-symbol math-symbol-times">×</span>
            <span className="hero-math-symbol math-symbol-three">3</span>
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
                    src="/images/articles/categories/mathematics-and-learning-thumbnail.png"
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
        <section
          className="featured-section"
          id="featured-article-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Editor's Pick"
          onMouseEnter={() => setIsFeaturedHovered(true)}
          onMouseLeave={() => setIsFeaturedHovered(false)}
          onFocus={() => setIsFeaturedFocused(true)}
          onBlur={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              !(nextTarget instanceof Node) ||
              !event.currentTarget.contains(nextTarget)
            ) {
              setIsFeaturedFocused(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              selectFeaturedArticle(featuredIndex - 1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              selectFeaturedArticle(featuredIndex + 1);
            }
          }}
        >
          <div className="featured-label">
            <Sparkles size={15} /> EDITOR'S PICK
          </div>

          <div
            className="featured-content"
            role="group"
            aria-roledescription="slide"
            aria-label={`Article ${featuredIndex + 1} of ${articles.length}`}
            id={`featured-slide-${featuredArticle.id}`}
          >
            <div
              className="featured-copy featured-slide"
              key={`copy-${featuredArticle.id}`}
              aria-live={isFeaturedPaused ? "polite" : "off"}
              aria-atomic="true"
            >
              <span className="pill">{featuredArticle.category}</span>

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
              <div
                className="featured-image-slide featured-slide"
                key={`image-${featuredArticle.id}`}
              >
                <Image
                  src={articleThumbnails[featuredArticle.id]}
                  alt={featuredArticle.title}
                  fill
                  sizes="(max-width: 650px) calc(100vw - 64px), (max-width: 900px) calc(100vw - 80px), 460px"
                  className="featured-thumbnail"
                />
              </div>
              <div className="featured-image-overlay" aria-hidden="true" />
              <div
                className="featured-carousel-controls"
                role="group"
                aria-label="Featured article navigation"
              >
                <button
                  className="featured-arrow"
                  type="button"
                  aria-label="Previous featured article"
                  onClick={() => selectFeaturedArticle(featuredIndex - 1)}
                >
                  <ChevronLeft size={17} />
                </button>

                <div
                  className="featured-dots"
                  role="group"
                  aria-label="Choose a featured article"
                >
                  {articles.map((article, index) => (
                    <button
                      className={`featured-dot${index === featuredIndex ? " active" : ""}`}
                      key={article.id}
                      type="button"
                      aria-label={`Show article ${index + 1}: ${article.title}`}
                      aria-pressed={index === featuredIndex}
                      aria-controls={`featured-slide-${featuredArticle.id}`}
                      onClick={() => selectFeaturedArticle(index)}
                    />
                  ))}
                </div>

                <button
                  className="featured-arrow"
                  type="button"
                  aria-label="Next featured article"
                  onClick={() => selectFeaturedArticle(featuredIndex + 1)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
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
