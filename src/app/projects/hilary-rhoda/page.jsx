"use client";

import Link from "next/link";
import "./work.css";

export default function HilaryRhodaProjectPage() {
  const works = [
    {
      title: "Brand Ambassador & Festival Films",
      desc: "High-impact celebrity brand ambassador films and festive campaign reels crafted for beauty and cosmetics storytelling.",
      icon: "🎬",
      link: "/projects/hilary-rhoda/creatives",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img
          src="/home/main_banner/hilaryrhoda.webp"
          alt="Hilary Rhoda Campaign"
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Beauty &amp; Celebrity Campaign</div>

        <h1>Hilary Rhoda</h1>

        <p className="hero-sub">
          We partnered with Hilary Rhoda to produce celebrity brand ambassador
          and festive beauty films designed for high-recall digital
          storytelling, social engagement, and product desirability.
        </p>

        <div className="hero-actions">
          <Link href="/contact" className="btn-secondary">
            Start Project →
          </Link>
        </div>
      </div>

      <div className="project-works" id="works">
        <h2>Work We Did</h2>

        <div className="work-grid">
          {works.map((item) => (
            <Link
              href={item.link}
              key={item.title}
              className="work-card"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--x",
                  `${e.clientX - rect.left}px`,
                );
                e.currentTarget.style.setProperty(
                  "--y",
                  `${e.clientY - rect.top}px`,
                );
              }}
            >
              <div className="work-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="work-arrow">→</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
