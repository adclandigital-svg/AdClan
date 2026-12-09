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
    category: "Brand Ambassador",
    type: "video",
    title: "Hilary Rhoda – Brand Ambassador Film",
    client: "Hilary Rhoda",
    platform: "Instagram & Digital",
    duration: "Brand Campaign",
    src: "/projects/hilary-rhoda/hilary-rhoda-1.mp4",
  },
  {
    id: 2,
    category: "Festival Shoot",
    type: "video",
    title: "Hilary Rhoda – Festival Shoot Film",
    client: "Hilary Rhoda",
    platform: "Instagram & Digital",
    duration: "Festive Campaign",
    src: "/projects/hilary-rhoda/hilary-rhoda-2.mp4",
  },
];

export default function HilaryRhodaCreativesPage() {
  const [activeItem, setActiveItem] = useState(null);
  const router = useRouter();
  const swiperRef = useRef(null);

  return (
    <div className="cr-showcase">
      <div className="cr-hero">
        <h1>Hilary Rhoda</h1>

        <p className="cr-hero-desc">
          Celebrity brand ambassador and festive campaign films crafted for
          Hilary Rhoda, showcasing beauty, glamour, and high-engagement digital
          storytelling.
        </p>

        <div className="cr-info-bar">
          <div>
            <Users size={16} />
            Brand Ambassador Campaign
          </div>
          <div>
            <BarChart3 size={16} />
            Festival Video Production
          </div>
          <div>
            <Clock size={16} />
            Digital Beauty Promotions
          </div>
          <div>
            <Sparkles size={16} />
            High-Recall Beauty Visuals
          </div>
        </div>

        <div className="cr-hero-cta">
          <button type="button" onClick={() => router.push("/contact")}>
            Start Beauty &amp; Celebrity Campaign →
          </button>
        </div>
      </div>

      <div className="crs-section">
        <div className="crs-header">
          <h2>Brand Ambassador &amp; Festival Films</h2>
          <p>
            High-impact beauty reels produced for digital launches, festive
            collections, and social-first brand storytelling.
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
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={false}
            spaceBetween={20}
            centeredSlides={true}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1.1 },
              768: { slidesPerView: 2 },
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
                  <video
                    src={item.src}
                    className="crs-media"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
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
            <video src={activeItem.src} controls autoPlay />
            <button type="button" onClick={() => setActiveItem(null)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
