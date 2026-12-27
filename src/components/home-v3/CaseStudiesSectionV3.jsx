"use client";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./caseStudiesV3.css";

// Curated Real Case Studies from AdClan Portfolio
const CASE_STUDIES = [
  {
    id: "cs-right-gold",
    title:
      "Right Gold — Turning Trust into Sales Through Strategic Video Marketing",
    client: "Right Gold Jewellers",
    category: "HIGH JEWELLERY",
    filterCat: "HIGH JEWELLERY",
    metric: "3.8x ROAS",
    tag: "National Video Campaign",
    image: "/case-studies/front/right-gold-n.webp",
    link: "/case-studies/right-gold-case-study",
    excerpt:
      "Crafted royal bridal campaign films and multi-city digital storytelling driving massive footfall and sales conversion.",
  },
  {
    id: "cs-galaxy",
    title:
      "Galaxy Sawasdee Heights — Real Estate Luxury Commercial & Experiential Launch",
    client: "Galaxy Group",
    category: "REAL ESTATE",
    filterCat: "REAL ESTATE",
    metric: "450K+ Footfall",
    tag: "Experiential & 3D Visuals",
    image: "/case-studies/front/galaxy-n.webp",
    link: "/case-studies/galaxy-sawasdee-heights-case-study",
    excerpt:
      "Targeted high-net-worth property buyers through cinematic architectural unveilings, interactive digital touchpoints, and premium experiential events.",
  },
  {
    id: "cs-vikram-mills",
    title:
      "Vikram Mills — FMCG Heritage Packaging, Rebranding & National Scale",
    client: "Vikram Mills",
    category: "FMCG PACKAGING",
    filterCat: "FMCG PACKAGING",
    metric: "32% Market Expansion",
    tag: "Packaging Architecture & TVC",
    image: "/case-studies/front/vikram-mills-n.webp",
    link: "/case-studies/vikram-mills-case-study",
    excerpt:
      "Re-engineered household staple packaging with modern nutritional clarity, accompanied by high-impact commercials establishing market leadership.",
  },
  {
    id: "cs-ace-hanei",
    title:
      "Ace Hanei — Luxury Architectural Unveiling & Masterclass Campaign Launch",
    client: "Ace Group",
    category: "REAL ESTATE",
    filterCat: "REAL ESTATE",
    metric: "100% Sold Out",
    tag: "Integrated Launch Masterclass",
    image: "/case-studies/front/ace-n.webp",
    link: "/case-studies/adclan-media-triumph-ace-hanei",
    excerpt:
      "Delivered an omnichannel marketing masterclass combining celebrity handling, CGI walkthroughs, and high-frequency targeted digital media.",
  },
  {
    id: "cs-kidsmate",
    title: "Kidsmate by Leader Cycles — Shweta Tiwari National TVC Campaign",
    client: "Kidsmate Cycles",
    category: "CELEBRITY PR",
    filterCat: "CELEBRITY PR",
    metric: "1 Lakh+ Customers",
    tag: "Celebrity Endorsement",
    image: "/case-studies/front/kidsmate-n.webp",
    link: "/case-studies/adclan-onboard-shweta-tiwari",
    excerpt:
      "Onboarded celebrated actress Shweta Tiwari for an emotional prime-time TV commercial capturing commanding market share.",
  },
  {
    id: "cs-radio",
    title:
      "5 Radio Advertising Strategies Engineered for Exponential Business Growth",
    client: "AdClan Audio Desk",
    category: "MEDIA BUYING",
    filterCat: "MEDIA BUYING",
    metric: "12M+ Broadcast Reach",
    tag: "Audio Jingles & Frequency",
    image: "/case-studies/artboard-5.webp",
    link: "/case-studies/5-radio-ads-strategies-for-buisness-growth",
    excerpt:
      "Engineered high-recall signature radio campaign, prime-drive time sponsorships, and multi-station frequency planning driving instant inquiries.",
  },
  {
    id: "cs-digital-growth",
    title:
      "Digital Marketing Agency in Delhi NCR — Hyperlocal Omnichannel Scale",
    client: "AdClan Digital Desk",
    category: "DIGITAL MARKETING",
    filterCat: "DIGITAL MARKETING",
    metric: "5X Conversions",
    tag: "Hyperlocal Strategy",
    image: "/case-studies/artboard-1.webp",
    link: "/case-studies/Digital-Marketing-Agencyin-Delhi-NCR",
    excerpt:
      "Engineered full-funnel digital strategy, intent mapping, and multi-channel performance marketing to scale conversions and online dominance.",
  },
  {
    id: "cs-360-branding",
    title:
      "AdClan Media — Full-Funnel Growth & 360° Marketing Engine for Brands",
    client: "AdClan Growth Lab",
    category: "DIGITAL MARKETING",
    filterCat: "DIGITAL MARKETING",
    metric: "10X Reach",
    tag: "360° Brand Strategy",
    image: "/case-studies/artboard-3.webp",
    link: "/case-studies/adclan-media-marketing-agency-delhi",
    excerpt:
      "Delivered end-to-end multi-channel branding, high-visibility digital campaigns, and targeted media positioning across major NCR hubs.",
  },
];

// Helper to ensure strictly 15 words description
function get15Words(text) {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  return words.slice(0, 15).join(" ");
}

export default function CaseStudiesSectionV3() {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const renderCaseStudyCard = (study) => (
    <Link href={study.link} className="v3-cs-card w-100">
      {/* Media Image Frame */}
      <div className="v3-cs-media">
        {/* biome-ignore lint/performance/noImgElement: static portfolio image asset */}
        <img
          src={study.image}
          alt={study.title}
          className="v3-cs-img"
          loading="lazy"
        />
        <div className="v3-cs-media-shade" />

        {/* Front Minimal Info: Client Badge (Top-Left) */}
        <div className="v3-cs-client-badge">
          <Sparkles size={10} />
          <span>{study.client}</span>
        </div>

        {/* Front Minimal Info: Metric Pill (Top-Right) */}
        <div className="v3-cs-metric-pill">
          <TrendingUp size={12} />
          <span>{study.metric}</span>
        </div>

        {/* On Hover Reveal Overlay (Title + 15 Words Description + Bottom Button) */}
        <div className="v3-cs-hover-overlay">
          <h3 className="v3-cs-hover-title">{study.title}</h3>
          <p className="v3-cs-hover-desc">{get15Words(study.excerpt)}</p>
          <div className="v3-cs-hover-btn">
            <span>READ CASE STUDY</span>
            <span className="v3-cs-hover-btn-arrow" aria-hidden="true">
              <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <section className="v3-cs-section" id="case-studies">
      <div className="container-fluid v3-section-container px-3 px-md-5 px-xl-5">
        {/* =====================================================================
            1. SECTION HEADER
            ===================================================================== */}
        <div className="row mb-4 align-items-end justify-content-between g-4">
          <div className="col-12 col-lg-8">
            <div className="v3-cs-eyebrow-wrap">
              <span className="v3-cs-eyebrow-dash" />
              <span className="v3-cs-eyebrow">
                PROVEN IMPACT • BENCHMARK DEPLOYMENTS
              </span>
            </div>
            <h2 className="v3-cs-headline">
              Case <span>Studies.</span>
            </h2>
          </div>

          <div className="col-12 col-lg-4 text-lg-end d-none d-md-block">
            <Link href="/case-studies" className="v3-cs-top-btn">
              <span>VIEW ALL CASE STUDIES</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* =====================================================================
            2. CASE STUDIES DESKTOP/TABLET GRID (Unchanged)
            ===================================================================== */}
        <div className="row g-4 v3-cs-grid d-none d-md-flex">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} className="col-12 col-md-6 col-lg-3">
              {renderCaseStudyCard(study)}
            </div>
          ))}
        </div>

        {/* =====================================================================
            3. CASE STUDIES MOBILE CAROUSEL (< 768px only)
            ===================================================================== */}
        <div className="d-md-none v3-cs-mobile-carousel">
          <div className="v3-mobile-carousel-controls">
            <button
              type="button"
              className="v3-mobile-carousel-btn"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous case study"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="v3-mobile-carousel-counter">
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(CASE_STUDIES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="v3-mobile-carousel-btn"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next case study"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <Swiper
            spaceBetween={16}
            slidesPerView={1}
            loop
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          >
            {CASE_STUDIES.map((study) => (
              <SwiperSlide key={study.id}>
                {renderCaseStudyCard(study)}
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className="v3-mobile-carousel-dots"
            role="tablist"
            aria-label="Case study slides"
          >
            {CASE_STUDIES.map((study, idx) => (
              <button
                key={study.id}
                type="button"
                role="tab"
                className={`v3-mobile-carousel-dot ${
                  activeSlide === idx ? "is-active" : ""
                }`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                aria-label={`Show case study ${idx + 1}`}
                aria-selected={activeSlide === idx}
              />
            ))}
          </div>

          <div className="text-center mt-4">
            <Link href="/case-studies" className="v3-cs-top-btn">
              <span>VIEW ALL CASE STUDIES</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* =====================================================================
            4. SIGNATURE BOTTOM ACTION BAR
            ===================================================================== */}
        {/* <div className="v3-cs-bottom-cta">
          <Link href="/case-studies" className="v3-cs-signature-link">
            <span>EXPLORE COMPLETE ADCLAN CASE STUDY ARCHIVE</span>
            <ArrowRight size={15} />
          </Link>
        </div> */}
      </div>
    </section>
  );
}
