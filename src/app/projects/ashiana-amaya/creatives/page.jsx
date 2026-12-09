"use client";

import { BarChart3, Clock, Sparkles, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./reels-page.css";

import "swiper/css";
import "swiper/css/pagination";

const showcaseData = [
  {
    id: 1,
    category: "Creatives",
    type: "image",
    title: "Ashiana Amaya – Campaign Visual",
    client: "Ashiana Amaya",
    platform: "Digital & Print",
    duration: "Launch Campaign",
    src: "/projects/ashiana-amaya/ban-7.webp",
  },
];

export default function AshianaAmayaCreativesPage() {
  const [activeItem, setActiveItem] = useState(null);
  const router = useRouter();
  const swiperRef = useRef(null);

  return (
    <div className="cr-showcase">
      <div className="cr-hero">
        <h1>Ashiana Amaya</h1>

        <p className="cr-hero-desc">
          Luxury real estate branding and campaign creatives crafted for Ashiana
          Amaya, blending architectural elegance with high-conversion visual
          storytelling.
        </p>

        <div className="cr-info-bar">
          <div>
            <Users size={16} />
            Real Estate Branding
          </div>
          <div>
            <BarChart3 size={16} />
            High-Intent Buyer Reach
          </div>
          <div>
            <Clock size={16} />
            Digital &amp; Print Campaign
          </div>
          <div>
            <Sparkles size={16} />
            Luxury Visual Identity
          </div>
        </div>

        <div className="cr-hero-cta">
          <button type="button" onClick={() => router.push("/contact")}>
            Start Real Estate Branding →
          </button>
        </div>
      </div>

      <div className="crs-section">
        <div className="crs-header">
          <h2>Campaign Creative Showcase</h2>
          <p>
            Architectural lifestyle visuals designed for digital campaigns,
            outdoor displays, and modern real estate branding.
          </p>
        </div>

        <div
          className="crs-slider"
          onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
          onMouseLeave={() => swiperRef.current?.autoplay?.start()}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={false}
            spaceBetween={20}
            centeredSlides={true}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1.1 },
              768: { slidesPerView: 1.5 },
              1024: { slidesPerView: 2 },
            }}
          >
            {showcaseData.map((item) => (
              <SwiperSlide key={item.id}>
                <div
                  className="crs-card"
                  onClick={() => setActiveItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveItem(item);
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <img src={item.src} className="crs-media" alt={item.title} />
                  <div className="crs-overlay">
                    <h3>{item.title}</h3>
                    <p>{item.client}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {activeItem && (
        <div
          className="cr-modal"
          onClick={() => setActiveItem(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setActiveItem(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="cr-modal-content"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <img src={activeItem.src} alt={activeItem.title} />
            <button type="button" onClick={() => setActiveItem(null)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
