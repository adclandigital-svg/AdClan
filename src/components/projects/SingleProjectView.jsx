"use client";

import Link from "next/link";
import "@/app/projects/vikram-mills/work.css";

export default function SingleProjectView({ project }) {
  const { badge, title, image, description, works = [] } = project;

  return (
    <div className="project-page">
      <div className="project-hero-image">
        <img src={image} alt={title} />
      </div>

      <div className="project-hero1">
        <div className="hero-badge">{badge}</div>

        <h1>{title}</h1>

        <p className="hero-sub">{description}</p>

        <div className="hero-actions">
          <Link href="/contact" className="btn-secondary">
            Start Project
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
