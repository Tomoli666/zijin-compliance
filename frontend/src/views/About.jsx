import SubpageBgVideo from '../components/gonggongzujian/SubpageBgVideo.jsx'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.jsx'
import LibraryFooter from '../components/library/LibraryFooter.jsx'
import IconGlyph from '../components/library/IconGlyph.jsx'
import useReveal from '../hooks/useReveal.js'

const STEPS = [
  { title: '数据来源采集', description: '从政府官网、行业报告、企业公告等多渠道采集公开合规文本资料', icon: 'download' },
  { title: '文本预处理', description: '对采集到的文本进行去噪、分词、实体识别等预处理操作', icon: 'file-text' },
  { title: '合规要素提取', description: '自动提取文本中的政策主题、关键词、风险等级等合规要素', icon: 'search' },
  { title: '数据标准化', description: '建立统一的数据格式和分类标准，确保数据的一致性', icon: 'database' },
]

const DIMENSIONS = [
  { name: '自贸港政策', description: '海南自贸港相关政策法规，包括税收优惠、资金流动便利等', icon: 'shield', tags: ['税收', '资金', '贸易'] },
  { name: '数据合规', description: '数据跨境流动、个人信息保护等数据安全合规要求', icon: 'database', tags: ['数据', '隐私', '安全'] },
  { name: 'ESG合规', description: '环境、社会和治理方面的合规要求与披露标准', icon: 'activity', tags: ['环境', '社会责任', '治理'] },
  { name: '跨境投资', description: '海外投资设立、资金结算、总部布局等跨境业务合规', icon: 'globe', tags: ['投资', '结算', '总部'] },
  { name: '供应链合规', description: '供应链管理、进出口贸易、海关合规等要求', icon: 'link', tags: ['供应链', '海关', '进出口'] },
  { name: '外汇合规', description: '跨境资金流动、外汇管理、汇率风险等合规要求', icon: 'trending-up', tags: ['外汇', '资金', '汇率'] },
  { name: '环保合规', description: '环境保护、碳排放、绿色发展等合规要求', icon: 'star', tags: ['环保', '碳', '绿色'] },
  { name: '税务合规', description: '企业所得税、关税、税收优惠等税务合规', icon: 'bar-chart-2', tags: ['税收', '关税', '优惠'] },
]

const FRONTEND = [
  { name: 'React 18', description: '组件化 JavaScript 框架', icon: 'activity' },
  { name: 'React Router', description: '前端路由管理器', icon: 'link' },
  { name: 'Axios', description: 'HTTP 请求客户端', icon: 'download' },
  { name: 'Vite', description: '下一代前端构建工具', icon: 'zap' },
]

const BACKEND = [
  { name: 'Node.js', description: '服务端 JavaScript 运行环境', icon: 'zap' },
  { name: 'Express', description: '轻量级 Web 服务框架', icon: 'layout' },
  { name: 'MySQL', description: '关系型数据库存储', icon: 'database' },
]

const VISUALIZATION = [
  { name: 'ECharts', description: '数据可视化图表库', icon: 'bar-chart-2' },
  { name: 'SVG 图表', description: '趋势、网络、环形图', icon: 'images' },
]

const TOOLS = [
  { name: 'Git', description: '版本控制与协作', icon: 'link' },
  { name: 'CORS', description: '前后端跨域通信', icon: 'globe' },
]

function StackCategory({ title, items }) {
  return (
    <div className="stack-category">
      <h3>{title}</h3>
      <div className="stack-items">
        {items.map((item) => (
          <div key={item.name} className="stack-item">
            <IconGlyph name={item.icon} />
            <div>
              <span className="item-name">{item.name}</span>
              <span className="item-desc">{item.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const containerRef = useReveal('.about-motion')

  return (
    <main className="about-page" ref={containerRef}>
      <SubpageBgVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260422_112520_ee819691-f2e8-4c54-bb77-3fb72c84eaa5.mp4" />
      <LibraryTopNav />

      <div className="about-shell">
        <section className="about-hero about-motion reveal-hero">
          <div className="hero-content">
            <div className="hero-logo"><IconGlyph name="globe" /></div>
            <h1>三亚紫金矿业文本分析平台</h1>
            <p className="hero-description">
              本项目旨在构建一个基于自然语言处理技术的跨境矿业合规智能分析系统，通过对公开政策文本与企业信息的采集、清洗与分析，为矿业企业提供全方位的合规风险评估服务。
            </p>
            <div className="hero-stats">
              <div className="stat-item"><span className="stat-value">6</span><span className="stat-label">核心功能模块</span></div>
              <div className="stat-item"><span className="stat-value">30</span><span className="stat-label">合规文献</span></div>
              <div className="stat-item"><span className="stat-value">142</span><span className="stat-label">特征关键词</span></div>
            </div>
          </div>
        </section>

        <section className="about-standard about-motion reveal-standard">
          <div className="section-header">
            <h2>数据采集清洗标准</h2>
            <p>建立完善的数据采集与清洗流程，确保合规文献数据的准确性和可靠性</p>
          </div>
          <div className="standard-timeline">
            {STEPS.map((step, index) => (
              <div key={step.title} className="timeline-item">
                <div className="timeline-icon"><IconGlyph name={step.icon} /></div>
                <div className="timeline-content">
                  <span className="step-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < STEPS.length - 1 && <div className="timeline-line" />}
              </div>
            ))}
          </div>
        </section>

        <section className="about-dimensions about-motion reveal-dimensions">
          <div className="section-header">
            <h2>合规分类体系</h2>
            <p>建立多层次的合规分类体系，覆盖跨境矿业运营的主要合规领域</p>
          </div>
          <div className="dimensions-grid">
            {DIMENSIONS.map((dimension) => (
              <div key={dimension.name} className="dimension-card">
                <div className="dimension-icon"><IconGlyph name={dimension.icon} /></div>
                <h3>{dimension.name}</h3>
                <p className="dimension-desc">{dimension.description}</p>
                <div className="dimension-tags">
                  {dimension.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-stack about-motion reveal-stack">
          <div className="section-header">
            <h2>技术架构</h2>
            <p>采用前后端分离技术栈，构建高性能、可扩展的合规分析平台</p>
          </div>
          <div className="stack-grid">
            <StackCategory title="前端框架" items={FRONTEND} />
            <StackCategory title="后端服务" items={BACKEND} />
            <StackCategory title="数据可视化" items={VISUALIZATION} />
            <StackCategory title="工具库" items={TOOLS} />
          </div>
        </section>
      </div>

      <LibraryFooter />

      <style>{`
        .about-page { position: relative; min-height: 100vh; overflow: hidden; color: var(--color-text); }
        .about-page::before { position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px);
          background-size: 80px 80px; mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.76) 50%, transparent 100%); content: ''; }
        .about-shell { position: relative; z-index: 1; width: min(1240px, calc(100% - 48px)); margin: 0 auto; padding: clamp(60px,8vw,100px) 0 92px; }
        .about-motion { opacity: 0; filter: blur(8px); transform: translate3d(0,26px,0); transition: opacity .76s var(--ease-premium), filter .76s var(--ease-premium), transform .76s var(--ease-premium); }
        .about-motion.is-visible { opacity: 1; filter: blur(0); transform: translate3d(0,0,0); }
        .reveal-hero { transition-delay: 50ms; }
        .reveal-standard { transition-delay: 150ms; }
        .reveal-dimensions { transition-delay: 250ms; }
        .reveal-stack { transition-delay: 350ms; }
        .about-hero { text-align: center; padding: 40px 0 60px; }
        .hero-content { max-width: 800px; margin: 0 auto; }
        .hero-logo { display: inline-flex; width: 80px; height: 80px; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2)); border: 2px solid var(--color-border); margin-bottom: 24px; }
        .hero-logo .icon-glyph { width: 40px; height: 40px; color: var(--color-primary); }
        h1 { font-size: clamp(32px,4vw,48px); font-weight: 900; line-height: 1.2; margin: 0 0 20px; background: linear-gradient(135deg, var(--color-text-light) 60%, var(--color-primary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-description { font-size: 16px; line-height: 1.8; color: var(--color-text-muted); margin: 0 0 40px; }
        .hero-stats { display: flex; justify-content: center; gap: 48px; }
        .stat-item { display: flex; flex-direction: column; align-items: center; }
        .stat-value { font-size: 36px; font-weight: 900; color: var(--color-primary); }
        .stat-label { font-size: 13px; color: var(--color-text-muted); margin-top: 4px; }
        .section-header { text-align: center; margin-bottom: 48px; }
        .section-header h2 { font-size: clamp(28px,3vw,36px); font-weight: 900; color: var(--color-text); margin: 0 0 12px; }
        .section-header p { font-size: 15px; color: var(--color-text-muted); margin: 0; }
        .about-standard, .about-dimensions, .about-stack { padding: 60px 0; }
        .standard-timeline { display: grid; grid-template-columns: repeat(2,1fr); gap: 32px; max-width: 1000px; margin: 0 auto; }
        .timeline-item { position: relative; display: flex; flex-direction: column; gap: 16px; padding: 24px; border-radius: var(--radius-lg); background: var(--color-bg-card); border: 1px solid var(--color-border); transition: all .3s var(--ease-premium); }
        .timeline-item:hover { border-color: var(--color-border-hover); transform: translateY(-4px); }
        .timeline-icon { display: flex; width: 52px; height: 52px; align-items: center; justify-content: center; border-radius: var(--radius-lg); background: rgba(0,212,255,0.1); color: var(--color-primary); }
        .step-number { display: inline-block; font-size: 12px; font-weight: 950; color: var(--color-primary); margin-bottom: 8px; }
        .timeline-content h3 { font-size: 18px; font-weight: 800; color: var(--color-text-light); margin: 0 0 10px; }
        .timeline-content p { font-size: 14px; color: var(--color-text-muted); line-height: 1.6; margin: 0; }
        .timeline-line { position: absolute; top: 50%; right: -16px; width: 32px; height: 1px; background: var(--color-border); transform: translateY(-50%); }
        .dimensions-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 24px; }
        .dimension-card { padding: 24px; border-radius: var(--radius-lg); background: var(--color-bg-card); border: 1px solid var(--color-border); transition: all .3s var(--ease-premium); }
        .dimension-card:hover { border-color: var(--color-border-hover); transform: translateY(-4px); }
        .dimension-icon { display: flex; width: 48px; height: 48px; align-items: center; justify-content: center; border-radius: var(--radius-lg); background: rgba(0,212,255,0.1); color: var(--color-primary); margin-bottom: 16px; }
        .dimension-card h3 { font-size: 18px; font-weight: 800; color: var(--color-text-light); margin: 0 0 8px; }
        .dimension-desc { font-size: 14px; color: var(--color-text-muted); line-height: 1.6; margin: 0 0 16px; }
        .dimension-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag { padding: 4px 10px; border-radius: var(--radius-full); background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.7); font-size: 11px; font-weight: 700; }
        .stack-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 24px; }
        .stack-category { padding: 24px; border-radius: var(--radius-lg); background: var(--color-bg-card); border: 1px solid var(--color-border); }
        .stack-category h3 { font-size: 14px; font-weight: 900; color: var(--color-primary); margin: 0 0 16px; letter-spacing: 0.08em; }
        .stack-items { display: flex; flex-direction: column; gap: 12px; }
        .stack-item { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: var(--radius-md); background: rgba(255,255,255,0.04); transition: all .2s var(--ease-premium); }
        .stack-item:hover { background: rgba(255,255,255,0.08); }
        .stack-item .icon-glyph { width: 24px; height: 24px; color: rgba(0,212,255,0.7); }
        .stack-item > div { display: flex; flex-direction: column; gap: 2px; }
        .item-name { font-size: 14px; font-weight: 800; color: var(--color-text-light); }
        .item-desc { font-size: 12px; color: var(--color-text-muted); }
        @media (max-width: 768px) {
          .standard-timeline, .dimensions-grid, .stack-grid { grid-template-columns: 1fr; }
          .timeline-line { display: none; }
          .hero-stats { gap: 24px; }
        }
      `}</style>
    </main>
  )
}
