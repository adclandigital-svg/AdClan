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
    title: "Pathkind Labs – 20-Second Diagnostic Spot",
    subtitle: "Trusted Healthcare & Preventive Testing",
    audio: "/projects/pathkind/radio/pathkind-20-sec.mp3",
    description:
      "A clear, reassuring 20-second radio spot for Pathkind Labs designed to communicate diagnostic accuracy, home sample collection convenience, and preventive health checkups.",
    platform: "FM Radio Networks",
    reach: "Urban & Semi-Urban Households",
    impact: "Increased Diagnostic Bookings",
    duration: "20-Second Spot",
    client: "Pathkind Labs",
    result:
      "Strengthened brand trust and drove higher call-in and online bookings for preventive health packages across target regions.",
  },
];

export default function PathkindRadioPage() {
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
        <h1>Pathkind Labs – Radio Jingle Campaign</h1>

        <p className="vm-hero-desc">
          We produced a 20-second radio campaign for Pathkind Labs focused on
          trusted diagnostics, preventive health awareness, and convenient home
          collection services.
        </p>

        <div className="vm-info-bar">
          <div className="vm-info-item">
            <Users size={16} /> Household Health Reach
          </div>
          <div className="vm-info-item">
            <BarChart3 size={16} /> Multi-City Radio Coverage
          </div>
          <div className="vm-info-item">
            <Clock size={16} /> 20-Second Audio Spot
          </div>
        </div>

        <div className="vm-cta">
          <button type="button" onClick={() => router.push("/contact")}>
            Discuss Similar Campaign →
          </button>
        </div>
      </div>

      <div className="vm-section">
        <div className="vm-left">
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
            loop={false}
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
                        } else {
                          audio.pause();
                          video?.pause();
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
