"use client";

import Link from "next/link";
import "./work.css";

export default function AnytimeFitnessProjectPage() {
  const works = [
    {
      title: "Radio Jingles",
      desc: "High-energy 10-second FM radio spots engineered for peak metro commute recall and club membership inquiries.",
      icon: "🎧",
      link: "/projects/anytime-fitness/radio-jingles",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img
          src="/home/main_banner/anytime_fitness.webp"
          alt="Anytime Fitness Campaign"
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Fitness &amp; Audio Branding</div>

        <h1>Anytime Fitness</h1>

        <p className="hero-sub">
          We crafted a crisp, high-frequency radio jingle campaign for Anytime
          Fitness to drive top-of-mind brand recall and membership sign-ups
          across urban commute hours.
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
