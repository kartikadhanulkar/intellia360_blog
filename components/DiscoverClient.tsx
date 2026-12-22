
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  Clock3,
  Sparkles,
  Gamepad2,
  ChevronRight,
} from "lucide-react";
import { articles, categories } from "@/lib/articles";

const intelliaPlayUrl = "https://intellia360.com/intelliaplay";

function ArticleCard({ a }: { a: (typeof articles)[number] }) {
  return (
    <Link
      href={`/articles/${a.slug}`}
      className={`article-card accent-${a.accent}`}
    >
      <div className="article-art">
        <span className="art-orbit" />
        <span className="art-icon">{a.icon}</span>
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

          <div className="hero-proof">
            <span>
              <b>{articles.length}</b> curated articles
            </span>
            <i />
            <span>
              <b>{categories.length}</b> learning categories
            </span>
            <i />
            <span>
              <b>∞</b> ways to explore
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />

          <div className="floating-card float-one">
            <span className="float-symbol blue">∑</span>
            <div>
              <b>Think deeper</b>
              <small>Maths & discovery</small>
            </div>
          </div>

          <div className="floating-card float-two">
            <span className="float-symbol purple">⌘</span>
            <div>
              <b>Build tomorrow</b>
              <small>AI & future skills</small>
            </div>
          </div>

          <div className="hero-orb">
            <div className="orb-inner">
              <span>i</span>
              <b>360°</b>
            </div>
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
          </div>

          <div className="floating-card float-three">
            <span className="float-symbol orange">✳</span>
            <div>
              <b>Learn by playing</b>
              <small>Challenges & games</small>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="quick-stats">
        <div>
          <b>{articles.length}</b>
          <span>Curated articles</span>
        </div>
        <div>
          <b>{categories.length}</b>
          <span>Learning categories</span>
        </div>
        <div>
          <b>04</b>
          <span>Reader perspectives</span>
        </div>
        <div>
          <b>∞</b>
          <span>Ways to explore</span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section-wrap" id="categories">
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

            return (
              <button
                key={c.slug}
                onClick={() => {
                  setActive(c.slug);
                  document
                    .getElementById("articles")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`category-card cat-${c.color}`}
              >
                <span className="category-icon">{c.icon}</span>

                <span className="category-count">
                  {String(count).padStart(2, "0")} ARTICLES
                </span>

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
          <a href="https://intellia360.com" className="btn-primary">
            Explore Intellia360 <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
