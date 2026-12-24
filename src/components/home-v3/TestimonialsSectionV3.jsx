"use client";

import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import "./testimonialsV3.css";

const TESTIMONIALS = [
  {
    id: "t-right-gold",
    quote:
      "AdClan transformed our seasonal bridal campaigns into a high-converting growth engine. Their video storytelling and performance targeting delivered measurable store footfall and record ROAS across multiple cities.",
    name: "Dhruv Chawla",
    role: "CEO, Right Gold",
    initials: "DC",
    impact: "3.8x ROAS",
  },
  {
    id: "t-galaxy",
    quote:
      "From architectural 3D visuals to hyperlocal lead generation, the AdClan team understood our luxury buyer persona from day one. We saw unprecedented site visits during our flagship launch.",
    name: "Sheetal Kumar Agrawalla",
    role: "Managing Director, Galaxy Group",
    initials: "SA",
    impact: "450K+ Footfall",
  },
  {
    id: "t-vikram-mills",
    quote:
      "Rebranding a heritage FMCG staple is never easy, yet AdClan balanced shelf appeal with modern nutritional clarity. Our distribution expanded rapidly following the new packaging and TVC rollout.",
    name: "Shubham Garg",
    role: "Director, Vikram Mills",
    initials: "SG",
    impact: "32% Expansion",
  },
  {
    id: "t-ace",
    quote:
      "Their integrated launch masterclass—blending celebrity PR, CGI walkthroughs, and precision digital media—helped us achieve complete inventory sell-out ahead of schedule.",
    name: "Ajay Chaudhary",
    role: "Founder, Chairman & MD, ACE Group",
    initials: "AC",
    impact: "100% Sold Out",
  },
  {
    id: "t-kidsmate",
    quote:
      "Onboarding Shweta Tiwari and executing a prime-time national TVC with AdClan gave Kidsmate instant household recall. Their end-to-end production and media buying were seamless.",
    name: "Aman Jindal",
    role: "Managing Director, Kidsmate",
    initials: "AJ",
    impact: "1L+ Customers",
  },
  {
    id: "t-elmas",
    quote:
      "AdClan's digital strategy and high-intent SEO + Google Ads funnel lowered our cost per qualified lead significantly while keeping our brand positioning premium across Delhi NCR.",
    name: "Vijaya Kumar Gummadi",
    role: "Founder / CEO, Elmas Group",
    initials: "VG",
    impact: "5x Conversions",
  },
];

export default function TestimonialsSectionV3() {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 992) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleTestimonials = Array.from({ length: cardsPerView }, (_, i) => {
    return TESTIMONIALS[(startIndex + i) % TESTIMONIALS.length];
  });

  return (
    <section
      className="v3-testi-section"
      id="testimonials"
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container-fluid v3-section-container px-3 px-md-5 px-xl-5">
        {/* Section Header */}
        <div className="row mb-5 align-items-end justify-content-between g-4">
          <div className="col-12 col-lg-8">
            <div className="v3-testi-eyebrow-wrap">
              <span className="v3-testi-eyebrow-dash" />
              <span className="v3-testi-eyebrow">
                CLIENT VOICES • VERIFIED IMPACT
              </span>
            </div>
            <h2 className="v3-testi-headline">
              Client <span>Testimonials.</span>
            </h2>
          </div>

          <div className="col-12 col-lg-4 text-lg-end">
            <div className="v3-testi-controls">
              <button
                type="button"
                className="v3-testi-nav-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="v3-testi-nav-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="row g-4">
          {visibleTestimonials.map((item) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-4">
              <article className="v3-testi-card">
                <div>
                  <div className="v3-testi-card-top mb-3">
                    <span className="v3-testi-quote-icon" aria-hidden="true">
                      <Quote size={18} />
                    </span>
                    <span className="v3-testi-impact-pill">{item.impact}</span>
                  </div>

                  <div className="v3-testi-stars" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={`${item.id}-star-${idx}`}
                        size={14}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <p className="v3-testi-quote">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <div className="v3-testi-author">
                  <div className="v3-testi-avatar" aria-hidden="true">
                    {item.initials}
                  </div>
                  <div className="v3-testi-author-info">
                    <h3 className="v3-testi-author-name">{item.name}</h3>
                    <p className="v3-testi-author-role">{item.role}</p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="v3-testi-dots" role="tablist" aria-label="Testimonials">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={`v3-testi-dot ${startIndex === idx ? "is-active" : ""}`}
              onClick={() => setStartIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              aria-selected={startIndex === idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
