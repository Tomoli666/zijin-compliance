import { useEffect, useState } from 'react'
import HeroVideoSwiper from '../components/home/HeroVideoSwiper.jsx'
import HeroCenter from '../components/home/HeroCenter.jsx'
import HomeStatsSection from '../components/home/HomeStatsSection.jsx'
import HomeVisualSection from '../components/home/HomeVisualSection.jsx'
import HomeCtaSection from '../components/home/HomeCtaSection.jsx'
import HomeFooter from '../components/library/LibraryFooter.jsx'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.jsx'
import useReveal from '../hooks/useReveal.js'
import { fetchOverview } from '../api/index.js'

const videoSlides = [
  { src: '/1pc.mp4', label: '跨境矿业政策文本' },
  { src: '/2pc.mp4', label: '海南自贸港合规场景' },
  { src: '/3pc.mp4', label: '全球运营风险分析' },
]

export default function Home() {
  const [metrics, setMetrics] = useState({ total: 0, sourceTypes: 0, policies: 0, news: 0, company: 0, keywords: 0, highRisk: 0 })
  const containerRef = useReveal()

  useEffect(() => {
    fetchOverview()
      .then((res) => setMetrics(res.data || {}))
      .catch((err) => console.error('首页统计加载失败', err))
  }, [])

  return (
    <main className="home-page" ref={containerRef}>
      <HeroVideoSwiper slides={videoSlides} />
      <LibraryTopNav />
      <HeroCenter metrics={metrics} />
      <HomeStatsSection metrics={metrics} />
      <HomeVisualSection />
      <HomeCtaSection />
      <HomeFooter />
      <style>{`
        .home-page { position: relative; width: 100%; min-height: 100vh; overflow-x: hidden; background: var(--color-bg); color: var(--color-text); }
        .home-page::after { position: absolute; top: 0; left: 0; right: 0; height: 100vh; z-index: 2; pointer-events: none;
          background: radial-gradient(circle at 50% 42%, rgba(255,107,157,0.1), transparent 35%), radial-gradient(circle at 20% 80%, rgba(168,85,247,0.08), transparent 45%), linear-gradient(180deg, rgba(26,10,32,0.45) 0%, rgba(26,10,32,0.15) 50%, rgba(26,10,32,0.6) 100%); content: ""; }
        @media (max-width: 768px) { .home-page { min-height: 620px; } }
      `}</style>
    </main>
  )
}
