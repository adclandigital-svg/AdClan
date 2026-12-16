"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./case-study-layout.css";

function CountUp({ value, count, prefix = "", suffix = "", decimals = 0 }) {
  const [display, setDisplay] = useState(count !== undefined ? "0" : value);
  const elRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (count === undefined) return;
    const node = elRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        const dur = 1100;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = count * eased;
          const formatted = decimals
            ? val.toFixed(decimals)
            : Math.round(val).toLocaleString("en-IN");
          setDisplay(`${prefix}${formatted}${suffix}`);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [count, prefix, suffix, decimals]);

  return <span ref={elRef}>{count !== undefined ? display : value}</span>;
}

export function DonutChart({ title, centerValue, centerLabel, segments, source }) {
  const C = 2 * Math.PI * 60;
  let acc = 0;

  return (
    <div className="cs-ref-chart-block">
      <p className="cs-ref-chart-title">{title}</p>
      <div className="cs-ref-donut-wrap">
        <div className="cs-ref-donut">
          <svg viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="60" className="donut-track" />
            {segments.map((s) => {
              const len = C * (s.value / 100);
              const offset = -acc;
              acc += len;
              return (
                <circle
                  key={s.label}
                  cx="75"
                  cy="75"
                  r="60"
                  stroke={s.color}
                  strokeDasharray={`${len} ${C - len}`}
                  strokeDashoffset={offset}
                />
              );
            })}
          </svg>
          <div className="cs-ref-donut-center">
            <div>
              <div className="dc-v">{centerValue}</div>
              <div className="dc-k">{centerLabel}</div>
            </div>
          </div>
        </div>
        <div className="cs-ref-legend">
          {segments.map((s) => (
            <div className="li" key={s.label}>
              <span className="sw" style={{ background: s.color }} />
              {s.label}
              <b>{s.display || `${s.value}%`}</b>
            </div>
          ))}
        </div>
      </div>
      {source && <p className="cs-ref-chart-source">{source}</p>}
    </div>
  );
}

export function BarChart({ title, badge, rows, caption, source }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div className="cs-ref-chart-block" ref={ref}>
      <p className="cs-ref-chart-title">
        {title}
        {badge && <span className="cs-ref-benchmark-tag">{badge}</span>}
      </p>
      <div className="cs-ref-bar-chart">
        {rows.map((r) => (
          <div className="cs-ref-bar-row" key={r.name}>
            <span className="cs-ref-bar-name">{r.name}</span>
            <div className="cs-ref-bar-track">
              <div
                className={`cs-ref-bar-fill ${r.variant === "bench" ? "bench" : ""}`}
                style={{ width: visible ? r.width : "0%" }}
              />
            </div>
            <span className="cs-ref-bar-val">{r.value}</span>
          </div>
        ))}
      </div>
      {caption && <p className="cs-ref-chart-source">{caption}</p>}
      {source && <p className="cs-ref-chart-source">{source}</p>}
    </div>
  );
}

export function VerticalBars({ title, note, bars, source }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div className="cs-ref-chart-block" ref={ref}>
      <p className="cs-ref-chart-title">
        {title}
        {note && <span className="cs-ref-chart-note">{note}</span>}
      </p>
      <div className="cs-ref-vbars">
        {bars.map((b) => (
          <div className={`cs-ref-vbar ${b.highlight ? "hi" : ""}`} key={b.label}>
            <span className="vb-val">{b.value}</span>
            <div
              className="vb-col"
              style={{ height: visible ? b.height : "0%" }}
            />
          </div>
        ))}
      </div>
      <div className="cs-ref-vbar-names">
        {bars.map((b) => (
          <span key={b.label} className={b.highlight ? "hi-name" : ""}>
            {b.label}
          </span>
        ))}
      </div>
      {source && <p className="cs-ref-chart-source">{source}</p>}
    </div>
  );
}

export function PairedBars({ title, badge, groups, source }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div className="cs-ref-chart-block" ref={ref}>
      <p className="cs-ref-chart-title">
        {title}
        {badge && <span className="cs-ref-benchmark-tag">{badge}</span>}
      </p>
      <div className="cs-ref-paired">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="pg-label">{g.label}</p>
            {g.rows.map((r, idx) => (
              <div
                className="p-row"
                key={r.name}
                style={idx > 0 ? { marginTop: "6px" } : undefined}
              >
                <span className="p-name">{r.name}</span>
                <div className="p-track">
                  <div
                    className={`p-fill ${r.variant}`}
                    style={{ width: visible ? r.width : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
        <div className="p-legend">
          <span>
            <span className="sw" style={{ background: "var(--cs-blue)" }} />
            Male
          </span>
          <span>
            <span className="sw" style={{ background: "var(--cs-blue-soft)" }} />
            Female
          </span>
        </div>
      </div>
      {source && <p className="cs-ref-chart-source">{source}</p>}
    </div>
  );
}

export function FilmShortsSlider({ films }) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth <= 560) setPerView(1);
      else if (window.innerWidth <= 900) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, films.length - perView);
  const clampedIndex = Math.min(index, maxIndex);

  return (
    <div className="cs-ref-film-slider-wrap">
      <div className="cs-ref-film-slider-controls">
        <button
          type="button"
          className="cs-ref-slider-btn"
          aria-label="Previous film"
          disabled={clampedIndex === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          ←
        </button>
        <button
          type="button"
          className="cs-ref-slider-btn"
          aria-label="Next film"
          disabled={clampedIndex >= maxIndex}
          onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
        >
          →
        </button>
      </div>

      <div className="cs-ref-film-slider-viewport">
        <div
          className="cs-ref-film-slider-track"
          style={{
            transform: `translateX(calc(-${clampedIndex} * ((100% + 20px) / ${perView})))`,
          }}
        >
          {films.map((film) => (
            <article className="cs-ref-film-card" key={film.title}>
              <div className="cs-ref-film-thumb--shorts">
                <iframe
                  src={film.embedUrl}
                  title={film.iframeTitle}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="cs-ref-film-meta">
                <span className="cs-ref-film-kind">{film.kind}</span>
                <h3 className="cs-ref-film-title">{film.title}</h3>
                <p className="cs-ref-film-desc">{film.desc}</p>
                <span className="cs-ref-film-views">{film.views}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyLayout({
  breadcrumb,
  title,
  subtitle,
  tagline,
  tags = [],
  factLine,
  featuredImage,
  stats = [],
  navItems = [],
  ctaTitle = "Ready to scale your brand with Adclan?",
  children,
}) {
  const [activeId, setActiveId] = useState(navItems[0]?.id || "");

  useEffect(() => {
    if (!navItems.length) return;
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [navItems]);

  return (
    <div className="cs-ref-page">
      {/* HERO */}
      <section className="cs-ref-hero">
        <div className="cs-ref-hero-inner">
          <Link className="cs-ref-breadcrumb" href="/case-studies">
            Case Studies › {breadcrumb}
          </Link>
          <h1>
            {title}
            {subtitle && <span className="cs-ref-hero-sub">{subtitle}</span>}
          </h1>
          {tagline && <p className="cs-ref-hero-tagline">{tagline}</p>}
          {tags.length > 0 && (
            <div className="cs-ref-hero-tags">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
          {factLine && <p className="cs-ref-hero-fact">{factLine}</p>}
        </div>
      </section>

      {/* RESULTS BAND */}
      {stats.length > 0 && (
        <div className="cs-ref-results-band">
          {stats.map((s) => (
            <div className="cs-ref-stat-card" key={s.label}>
              <div className="cs-ref-stat-value">
                <CountUp
                  value={s.value}
                  count={s.count}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </div>
              <div className="cs-ref-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* FEATURED IMAGE */}
      {featuredImage?.src && (
        <div className="cs-ref-featured-wrap">
          <img
            src={featuredImage.src}
            alt={featuredImage.alt || title}
            className="cs-ref-featured-img"
          />
        </div>
      )}

      {/* BODY + ANCHOR RAIL */}
      <div className="cs-ref-page-body">
        <aside className="cs-ref-anchor-rail">
          <nav>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "active" : ""}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="cs-ref-content">{children}</main>
      </div>

      {/* HOW WE WORK STRIP */}
      <section className="cs-ref-how-we-work">
        <div className="cs-ref-hww-inner">
          <p className="cs-ref-eyebrow">The Adclan Way</p>
          <h2>One Team. Every Discipline. 360°.</h2>
          <p>
            Every case study on this site ran through the same integrated engine
            — so strategy, creative and media never pull in different
            directions.
          </p>
          <div className="cs-ref-hww-steps">
            <div className="cs-ref-hww-step">
              <div className="n">01</div>
              <h3>Strategy</h3>
              <p>Positioning, audience research and campaign architecture.</p>
            </div>
            <div className="cs-ref-hww-step">
              <div className="n">02</div>
              <h3>Creative</h3>
              <p>Scripts, concepts and storytelling built for the platform.</p>
            </div>
            <div className="cs-ref-hww-step">
              <div className="n">03</div>
              <h3>Production</h3>
              <p>Films, shoots, styling and edit — in-house, end to end.</p>
            </div>
            <div className="cs-ref-hww-step">
              <div className="n">04</div>
              <h3>Media</h3>
              <p>Planning &amp; buying across publishers, apps and platforms.</p>
            </div>
            <div className="cs-ref-hww-step">
              <div className="n">05</div>
              <h3>Measurement</h3>
              <p>Impressions, CTR, engagement and business outcomes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cs-ref-cta-band" id="cta">
        <div className="cs-ref-cta-inner">
          <h2>{ctaTitle}</h2>
          <Link className="cs-ref-cta-btn" href="/contact">
            Work With Adclan →
          </Link>
        </div>
      </section>
    </div>
  );
}
