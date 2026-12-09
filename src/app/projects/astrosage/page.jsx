"use client";

import Link from "next/link";
import "./work.css";

export default function AstrosageProjectPage() {
  const works = [
    {
      title: "Newspaper & Magazine Print",
      desc: "National print and magazine feature creatives spotlighting Astrosage AI with high-trust editorial positioning.",
      icon: "📰",
      link: "/projects/astrosage/creatives",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img
          src="/projects/our-craft/astrosage.webp"
          alt="Astrosage Print & Media Campaign"
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Newspaper &amp; Magazine Media</div>

        <h1>Astrosage</h1>

        <p className="hero-sub">
          We partnered with Astrosage to craft high-impact national newspaper
          and magazine feature creatives, spotlighting Astrosage AI and driving
          nationwide brand credibility and reader engagement.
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
