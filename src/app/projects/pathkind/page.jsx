"use client";

import Link from "next/link";
import "./work.css";

export default function PathkindProjectPage() {
  const works = [
    {
      title: "Radio Campaign",
      desc: "Trusted 20-second healthcare radio spots promoting preventive diagnostic packages and convenient home sample collection.",
      icon: "🎧",
      link: "/projects/pathkind/radio-jingles",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img
          src="/home/main_banner/pathkind.webp"
          alt="Pathkind Labs Campaign"
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Healthcare &amp; Diagnostics Media</div>

        <h1>Pathkind Labs</h1>

        <p className="hero-sub">
          We produced an impactful radio awareness campaign for Pathkind Labs
          focused on diagnostic accuracy, preventive health checkups, and
          accessible household testing services.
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
