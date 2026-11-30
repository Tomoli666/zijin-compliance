import { useEffect, useState } from 'react'

// 首页顶部背景视频轮播：原生定时切换，替代旧项目 Swiper fade 效果
export default function HeroVideoSwiper({ slides }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!slides || slides.length <= 1) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [slides])

  const handleError = (e) => {
    e.target.style.display = 'none'
  }

  return (
    <section className="hero-video" aria-label="首页视频背景">
      <div className="video-fallback" />
      {slides.map((slide, index) => (
        <video
          key={slide.src}
          className="background-video"
          style={{ opacity: index === active ? 1 : 0 }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={handleError}
        >
          <source src={slide.src} type="video/mp4" />
        </video>
      ))}
      <style>{`
        .hero-video { position: absolute; inset: 0; z-index: 1; overflow: hidden; }
        .video-fallback { position: absolute; inset: 0; z-index: 0;
          background:
            radial-gradient(ellipse at 20% 20%, rgba(255,107,157,0.22) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(168,85,247,0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(236,72,153,0.1) 0%, transparent 70%),
            linear-gradient(180deg, #1a0a20 0%, #2d1b3d 50%, #1a0a20 100%);
        }
        .background-video { display: block; position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; transform: scale(1.02); transition: opacity 1.2s var(--ease-premium); }
      `}</style>
    </section>
  )
}
