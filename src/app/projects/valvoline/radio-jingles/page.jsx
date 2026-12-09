"use client";

import { BarChart3, Clock, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import "./radio.css";

const reels = [
  {
    id: 1,
    title: "Valvoline Brand Spot",
    subtitle: "Core Automotive Performance",
    audio: "/projects/valvoline/radio/brand-spot.mp3",
    description:
      "A flagship brand radio spot for Valvoline engineered to highlight engine protection, reliability, and high-performance lubrication for everyday drivers and commuters.",
    platform: "National FM Radio",
    reach: "Daily Commuters & Vehicle Owners",
    impact: "High Brand Authority",
    duration: "Core Brand Campaign",
    client: "Valvoline",
    result:
      "Delivered consistent audio recall across prime-time radio slots, reinforcing Valvoline's positioning as a trusted engine care leader.",
  },
  {
    id: 2,
    title: "Valvoline Hourly Tag",
    subtitle: "Time-Check Sponsorship Stinger",
    audio: "/projects/valvoline/radio/hourly-tag.mp3",
    description:
      "A crisp hourly time-check sponsorship tag designed for high-frequency rotation throughout the day, keeping Valvoline top-of-mind with zero listener fatigue.",
    platform: "Hourly FM Sponsorships",
    reach: "All-Day Radio Listeners",
    impact: "24x Daily Brand Mentions",
    duration: "High-Frequency Tag",
    client: "Valvoline",
    result:
      "Maximized daily repetition and brand familiarity across morning, afternoon, and evening drive-time bands.",
  },
  {
    id: 3,
    title: "Valvoline Traffic Update Tag",
    subtitle: "Drive-Time Contextual Integration",
    audio: "/projects/valvoline/radio/traffic-update-tag.mp3",
    description:
      "A contextual traffic-update radio tag connecting Valvoline directly with motorists on the road during peak congestion hours.",
    platform: "Drive-Time Traffic Updates",
    reach: "On-Road Motorists & Commuters",
    impact: "Contextual Moment Relevance",
    duration: "Peak-Hour Tag",
    client: "Valvoline",
    result:
      "Captured high-intent driver attention at the exact moment of road travel, driving strong recall among vehicle owners.",
  },
];

export default function ValvolineRadioPage() {
  const router = useRouter();
  const swiperRef = useRef(null);
  const [active, setActive] = useState(reels[0]);

  const videoRefs = useRef([]);
  const audioRefs = useRef([]);
  const [progress, setProgress] = useState([]);
  const [volume, setVolume] = useState([]);

  const handleSlideChange = (swiper) => {
    const current = reels[swiper.realIndex] || reels[0];
    setActive(current);

    audioRefs.current.forEach((audio) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });

    videoRefs.current.forEach((video) => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  };

  const updateProgress = (index) => {
    const audio = audioRefs.current[index];
    if (!audio || !audio.duration) return;
    const value = (audio.currentTime / audio.duration) * 100;
    setProgress((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const handleSeek = (e, index) => {
    const audio = audioRefs.current[index];
    if (!audio || !audio.duration) return;
    audio.currentTime = (e.target.value / 100) * audio.duration;
  };

  const handleVolume = (e, index) => {
    const audio = audioRefs.current[index];
    if (!audio) return;
    const value = e.target.value;
    audio.volume = value;
    setVolume((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const toggleMute = (index) => {
    const audio = audioRefs.current[index];
    if (!audio) return;
    const newVolume = audio.volume > 0 ? 0 : 1;
    audio.volume = newVolume;
    setVolume((prev) => {
      const updated = [...prev];
      updated[index] = newVolume;
      return updated;
    });
  };

  return (
    <>
      <div className="vm-hero">
        <h1>Valvoline – Radio Jingle &amp; Sponsorship Campaign</h1>

        <p className="vm-hero-desc">
          We executed a multi-format radio campaign for Valvoline combining
          core brand spots, hourly time-check tags, and drive-time traffic
          update integrations for maximum motorist recall.
        </p>

        <div className="vm-info-bar">
          <div className="vm-info-item">
            <Users size={16} /> Motorist &amp; Commuter Reach
          </div>
          <div className="vm-info-item">
            <BarChart3 size={16} /> 3 Audio Formats
          </div>
          <div className="vm-info-item">
            <Clock size={16} /> High-Frequency Drive-Time
          </div>
        </div>

        <div className="vm-cta">
          <button type="button" onClick={() => router.push("/contact")}>
            Discuss Similar Campaign →
          </button>
        </div>
      </div>

      <div className="vm-section">
        <div
          className="vm-left"
          onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
          onMouseLeave={() => swiperRef.current?.autoplay?.start()}
        >
          <button
            type="button"
            className="vm-nav prev"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            ←
          </button>

          <button
            type="button"
            className="vm-nav next"
            onClick={() => swiperRef.current?.slideNext()}
          >
            →
          </button>

          <Swiper
            className="vm-swiper"
            modules={[Pagination]}
            slidesPerView={1}
            loop={true}
            spaceBetween={20}
            pagination={{ clickable: true }}
            speed={500}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              handleSlideChange(swiper);
            }}
            onSlideChange={handleSlideChange}
          >
            {reels.map((item, index) => (
              <SwiperSlide key={item.id}>
                <div className="vm-audio-card">
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    className="vm-video"
                    src="/projects/vikram-mills/sound-wave.mov"
                    muted
                    loop
                    playsInline
                  />

                  <div className="vm-audio">
                    <button
                      type="button"
                      className="vm-play"
                      onClick={() => {
                        const audio = audioRefs.current[index];
                        const video = videoRefs.current[index];
                        if (!audio) return;
                        if (audio.paused) {
                          audio.play();
                          video?.play();
                          swiperRef.current?.autoplay?.stop();
                        } else {
                          audio.pause();
                          video?.pause();
                          swiperRef.current?.autoplay?.start();
                        }
                      }}
                    >
                      {audioRefs.current[index]?.paused ? "▶" : "❚❚"}
                    </button>

                    <input
                      type="range"
                      className="vm-progress"
                      min="0"
                      max="100"
                      value={progress[index] || 0}
                      onChange={(e) => handleSeek(e, index)}
                    />

                    <button
                      type="button"
                      className="vm-volume-btn"
                      onClick={() => toggleMute(index)}
                    >
                      {volume[index] === 0 ? "🔇" : "🔊"}
                    </button>

                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume[index] ?? 1}
                      onChange={(e) => handleVolume(e, index)}
                      className="vm-volume"
                    />

                    <audio
                      ref={(el) => {
                        audioRefs.current[index] = el;
                      }}
                      src={item.audio}
                      onTimeUpdate={() => updateProgress(index)}
                      onEnded={() => {
                        videoRefs.current[index]?.pause();
                        swiperRef.current?.slideNext();
                        swiperRef.current?.autoplay?.start();
                      }}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="vm-right">
          <div className="vm-title-block">
            <div>
              <h2>{active.title}</h2>
              <p className="vm-sub">{active.subtitle}</p>
            </div>
            <span className="vm-tag">🎧 Radio Case Study</span>
          </div>

          <p className="vm-desc">{active.description}</p>

          <div className="vm-metrics">
            <div className="vm-metric-card">
              <span>📻 Platform</span>
              <p>{active.platform}</p>
            </div>

            <div className="vm-metric-card">
              <span>🎯 Reach</span>
              <p>{active.reach}</p>
            </div>

            <div className="vm-metric-card">
              <span>📊 Impact</span>
              <p>{active.impact}</p>
            </div>

            <div className="vm-metric-card">
              <span>⏱ Duration</span>
              <p>{active.duration}</p>
            </div>

            <div className="vm-metric-card full highlight">
              <span>🏢 Client</span>
              <p>{active.client}</p>
            </div>
          </div>

          <div className="vm-result-card">
            <h4>📌 Campaign Result</h4>
            <p>{active.result}</p>
          </div>
        </div>
      </div>
    </>
  );
}
