import { useEffect, useState } from 'react'
import SubpageBgVideo from '../components/gonggongzujian/SubpageBgVideo.jsx'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.jsx'
import LibraryFooter from '../components/library/LibraryFooter.jsx'
import AnalysisHero from '../components/analysis/AnalysisHero.jsx'
import AnalysisCategoryPie from '../components/analysis/AnalysisCategoryPie.jsx'
import AnalysisStageBar from '../components/analysis/AnalysisStageBar.jsx'
import AnalysisRiskRadar from '../components/analysis/AnalysisRiskRadar.jsx'
import AnalysisGauge from '../components/analysis/AnalysisGauge.jsx'
import AnalysisRiskDonut from '../components/analysis/AnalysisRiskDonut.jsx'
import AnalysisRiskTrend from '../components/analysis/AnalysisRiskTrend.jsx'
import AnalysisStageRisk from '../components/analysis/AnalysisStageRisk.jsx'
import AnalysisCategoryNetwork from '../components/analysis/AnalysisCategoryNetwork.jsx'
import AnalysisRegionBar from '../components/analysis/AnalysisRegionBar.jsx'
import useReveal from '../hooks/useReveal.js'
import { fetchAnalysisStats } from '../api/index.js'

const EMPTY = {
  totalDocs: 0,
  highMediumRatio: 0,
  totalCategories: 0,
  totalStages: 0,
  riskDistribution: { high: 0, medium: 0, low: 0 },
  riskDonutData: [],
  categoryPieData: [],
  stageBarData: [],
  stageRiskData: [],
  riskRadarData: [],
  regionBarData: [],
  riskTrendData: [],
  categoryNetworkData: { nodes: [], links: [] },
  lowRiskPercent: 0,
  policyCoverage: 0,
  complianceScore: 0,
}

export default function Analysis() {
  const [stats, setStats] = useState(EMPTY)
  const containerRef = useReveal('.analysis-motion')

  useEffect(() => {
    fetchAnalysisStats()
      .then((res) => setStats({ ...EMPTY, ...(res.data || {}) }))
      .catch((err) => console.error('可视化数据加载失败', err))
  }, [])

  return (
    <main className="analysis-page" ref={containerRef}>
      <SubpageBgVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" />
      <LibraryTopNav />

      <div className="analysis-shell">
        <AnalysisHero
          className="analysis-motion reveal-hero"
          totalDocs={stats.totalDocs}
          highMediumRatio={stats.highMediumRatio}
          totalCategories={stats.totalCategories}
          totalStages={stats.totalStages}
          riskDistribution={stats.riskDistribution}
        />

        <div className="charts-section">
          <div className="charts-section-header">
            <h2 className="charts-section-title">风险等级分布分析</h2>
            <p className="charts-section-desc">从多个维度分析合规风险等级分布情况</p>
          </div>
          <div className="charts-row">
            <AnalysisRiskDonut className="analysis-motion reveal-risk-donut" data={stats.riskDonutData} />
            <AnalysisRiskTrend className="analysis-motion reveal-risk-trend" data={stats.riskTrendData} />
          </div>
        </div>

        <div className="charts-section">
          <div className="charts-section-header">
            <h2 className="charts-section-title">业务阶段覆盖分析</h2>
            <p className="charts-section-desc">项目全生命周期各关键节点的合规文献分布</p>
          </div>
          <div className="charts-row">
            <AnalysisStageBar className="analysis-motion reveal-bar" data={stats.stageBarData} />
            <AnalysisStageRisk className="analysis-motion reveal-stage-risk" data={stats.stageRiskData} />
          </div>
        </div>

        <div className="charts-section">
          <div className="charts-section-header">
            <h2 className="charts-section-title">政策主题分类体系</h2>
            <p className="charts-section-desc">多层次政策主题分类与关联性分析</p>
          </div>
          <div className="charts-row">
            <AnalysisCategoryPie className="analysis-motion reveal-pie" data={stats.categoryPieData} />
            <AnalysisCategoryNetwork className="analysis-motion reveal-network" data={stats.categoryNetworkData} />
          </div>
        </div>

        <div className="charts-section">
          <div className="charts-section-header">
            <h2 className="charts-section-title">区域与风险多维分析</h2>
            <p className="charts-section-desc">不同区域的风险分布与政策覆盖情况</p>
          </div>
          <div className="charts-row">
            <AnalysisRiskRadar className="analysis-motion reveal-radar" data={stats.riskRadarData} />
            <AnalysisRegionBar className="analysis-motion reveal-region-bar" data={stats.regionBarData} />
          </div>
        </div>

        <div className="charts-section">
          <div className="charts-section-header">
            <h2 className="charts-section-title">合规健康度评估</h2>
            <p className="charts-section-desc">综合评估合规管理体系健康状态</p>
          </div>
          <div className="gauge-row">
            <AnalysisGauge className="analysis-motion reveal-gauge" value={stats.lowRiskPercent} title="低风险比例" />
            <AnalysisGauge className="analysis-motion reveal-gauge-2" value={stats.policyCoverage} title="政策覆盖率" />
            <AnalysisGauge className="analysis-motion reveal-gauge-3" value={stats.complianceScore} title="合规评分" />
          </div>
        </div>
      </div>

      <LibraryFooter />

      <style>{`
        .analysis-page { position: relative; min-height: 100vh; overflow: hidden; color: var(--color-text); }
        .analysis-page::before { position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px);
          background-size: 80px 80px; mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.76) 50%, transparent 100%); content: ''; }
        .analysis-shell { position: relative; z-index: 1; width: min(1440px, calc(100% - 48px)); margin: 0 auto; padding: clamp(60px,8vw,100px) 0 92px; }
        .analysis-motion { opacity: 0; filter: blur(8px); transform: translate3d(0,26px,0) scale(0.99); transition: opacity .76s var(--ease-premium), filter .76s var(--ease-premium), transform .76s var(--ease-premium); will-change: opacity, filter, transform; }
        .analysis-motion.is-visible { opacity: 1; filter: blur(0); transform: translate3d(0,0,0) scale(1); }
        .reveal-hero { transition-delay: 50ms; }
        .reveal-risk-donut { transition-delay: 150ms; }
        .reveal-risk-trend { transition-delay: 200ms; }
        .reveal-bar { transition-delay: 250ms; }
        .reveal-stage-risk { transition-delay: 300ms; }
        .reveal-pie { transition-delay: 350ms; }
        .reveal-network { transition-delay: 400ms; }
        .reveal-radar { transition-delay: 450ms; }
        .reveal-region-bar { transition-delay: 500ms; }
        .reveal-gauge { transition-delay: 550ms; }
        .reveal-gauge-2 { transition-delay: 600ms; }
        .reveal-gauge-3 { transition-delay: 650ms; }
        .charts-section { margin-top: clamp(30px,4vw,48px); }
        .charts-section-header { margin-bottom: clamp(20px,2.6vw,32px); }
        .charts-section-title { font-size: clamp(22px,3vw,32px); font-weight: 700; color: var(--color-text); margin: 0 0 8px; }
        .charts-section-desc { font-size: 15px; color: var(--color-text-muted); margin: 0; }
        .charts-row { display: grid; grid-template-columns: 1fr; gap: clamp(20px,2.6vw,32px); }
        .gauge-row { display: grid; grid-template-columns: 1fr; gap: clamp(20px,2.6vw,32px); }
        @media (min-width: 860px) { .charts-row { grid-template-columns: 1fr 1fr; } .gauge-row { grid-template-columns: repeat(3,1fr); } }
        @media (max-width: 700px) { .analysis-shell { width: min(1440px, calc(100% - 32px)); } }
      `}</style>
    </main>
  )
}
