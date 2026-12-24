"use client";

import Link from "next/link";
import "./work.css";

export default function ValvolineProjectPage() {
  const works = [
    {
      title: "Radio Campaign & Tags",
      desc: "Multi-format FM radio spots, hourly time-check tags, and drive-time traffic integrations targeting motorists on the move.",
      icon: "🎧",
      link: "/projects/valvoline/radio-jingles",
    },
  ];

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <video
          src="/projects/vikram-mills/sound-wave.mov"
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            maxHeight: "460px",
            objectFit: "cover",
            borderRadius: "18px",
            display: "block",
          }}
        />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">Automotive Audio Campaign</div>

        <h1>Valvoline</h1>

        <p className="hero-sub">
          We executed a multi-format radio campaign for Valvoline combining core
          brand spots, hourly sponsorship tags, and peak-hour traffic update
          integrations for commanding motorist recall.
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
