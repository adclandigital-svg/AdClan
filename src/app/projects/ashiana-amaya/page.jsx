"use client";

import Link from "next/link";
import "./work.css";

export default function AshianaAmayaProjectPage() {
  const works = [
    {
      title: "Digital & Print Creatives",
      desc: "Luxury real estate visual identity, architectural campaign banners, and high-intent digital launch creatives.",
      icon: "🎨",
      link: "/projects/ashiana-amaya/creatives",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img
          src="/projects/ashiana-amaya/ban-7.webp"
          alt="Ashiana Amaya Campaign"
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Luxury Real Estate Branding</div>

        <h1>Ashiana Amaya</h1>

        <p className="hero-sub">
          We crafted luxury real estate campaign creatives for Ashiana Amaya,
          blending refined architectural storytelling with high-conversion
          digital and print visuals.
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
