import { useNavigate } from 'react-router-dom'
import IconGlyph from '../library/IconGlyph.jsx'

const FEATURES = [
  { title: '政策文本智能解析', desc: '自动识别政策文件中的合规要点与风险提示', icon: 'check' },
  { title: '风险等级自动评估', desc: '基于关键词分析实现风险等级智能化评定', icon: 'clock' },
  { title: '多维度合规分析', desc: '从地域、业务环节、主题类别等多视角进行联动分析', icon: 'users' },
  { title: '可视化数据驾驶舱', desc: '直观展示合规数据分布与趋势分析', icon: 'activity' },
]

export default function HomeVisualSection() {
  const navigate = useNavigate()

  return (
    <section className="visual-section" id="analysis">
      <div className="visual-inner">
        <div className="visual-copy">
          <span className="section-label motion-reveal">FEATURES</span>
          <h2 className="motion-reveal">智能分析核心能力</h2>
          <p className="motion-reveal">基于自然语言处理技术，自动提取文本中的合规要素，构建智能化的跨境矿业合规分析体系。</p>

          <ul className="feature-list">
            {FEATURES.map((f) => (
              <li className="feature-item motion-reveal" key={f.title}>
                <div className="feature-icon"><IconGlyph name={f.icon} /></div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="action-btn-group motion-reveal">
            <button className="btn-primary" onClick={() => navigate('/analysis')}>
              进入数据驾驶舱 <IconGlyph name="arrow-right" />
            </button>
          </div>
        </div>

        <div className="visual-frame">
          <div className="frame-card motion-reveal-right">
            <div className="card-header"><div className="dot" /><div className="dot" /><div className="dot" /></div>
            <div className="card-content">
              <div className="chart-preview">
                <div className="chart-bar" style={{ height: '60%', animationDelay: '0.1s' }} />
                <div className="chart-bar" style={{ height: '85%', animationDelay: '0.2s' }} />
                <div className="chart-bar" style={{ height: '45%', animationDelay: '0.3s' }} />
                <div className="chart-bar" style={{ height: '70%', animationDelay: '0.4s' }} />
                <div className="chart-bar" style={{ height: '95%', animationDelay: '0.5s' }} />
              </div>
              <div className="chart-label">合规风险分布</div>
            </div>
          </div>

          <div className="frame-card frame-card-secondary motion-reveal-right">
            <div className="card-header"><div className="dot" /><div className="dot" /><div className="dot" /></div>
            <div className="card-content">
              <div className="pie-preview" />
              <div className="chart-label">政策主题分类</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .visual-section { position: relative; z-index: 3; padding: 100px clamp(20px,5vw,64px); background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-soft) 100%); }
        .visual-inner { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px,6vw,80px); max-width: 1240px; margin: 0 auto; align-items: center; }
        .section-label { display: block; font-size: 12px; font-weight: 950; letter-spacing: 0.18em; color: var(--color-primary); margin-bottom: 12px; text-transform: uppercase; }
        .visual-copy h2 { font-size: clamp(28px,3.5vw,42px); font-weight: 900; line-height: 1.2; margin: 0 0 20px; color: var(--color-text-light); }
        .visual-copy > p { font-size: 16px; line-height: 1.7; color: var(--color-text-muted); margin: 0 0 40px; }
        .feature-list { list-style: none; padding: 0; margin: 0 0 40px; }
        .feature-item { display: flex; gap: 20px; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,0.06); transition: transform .3s var(--ease-premium); }
        .feature-item:last-child { border-bottom: none; }
        .feature-item:hover { transform: translateX(8px); }
        .feature-icon { display: flex; width: 44px; height: 44px; align-items: center; justify-content: center; border-radius: var(--radius-lg); background: rgba(0,212,255,0.1); color: var(--color-primary); flex-shrink: 0; }
        .feature-item h3 { font-size: 16px; font-weight: 800; margin: 0 0 6px; color: var(--color-text-light); }
        .feature-item p { font-size: 14px; line-height: 1.5; margin: 0; color: var(--color-text-muted); }
        .action-btn-group { display: flex; gap: 16px; }
        .btn-primary { display: inline-flex; align-items: center; gap: 10px; min-height: 52px; padding: 0 30px; border: none; border-radius: var(--radius-full); background: var(--color-primary); color: var(--color-bg); font-size: 14px; font-weight: 900; cursor: pointer; transition: all .3s var(--ease-spring); }
        .btn-primary:hover { background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); transform: translateY(-2px); box-shadow: var(--shadow-glow); }
        .visual-frame { position: relative; display: flex; flex-direction: column; gap: 20px; }
        .frame-card { position: relative; border-radius: var(--radius-xl); background: var(--color-bg-card); border: 1px solid var(--color-border); overflow: hidden; box-shadow: var(--shadow-deep); }
        .frame-card-secondary { width: 70%; align-self: flex-end; }
        .card-header { display: flex; gap: 8px; padding: 12px 16px; background: rgba(0,0,0,0.3); }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.3); }
        .card-content { padding: 24px; }
        .chart-preview { display: flex; align-items: flex-end; justify-content: space-between; height: 120px; margin-bottom: 16px; }
        .chart-bar { width: 15%; border-radius: var(--radius-md); background: linear-gradient(180deg, var(--color-primary), var(--color-secondary)); animation: chart-grow 1s var(--ease-premium) forwards; opacity: 0; }
        @keyframes chart-grow { from { height: 0; opacity: 0; } to { opacity: 1; } }
        .pie-preview { position: relative; width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(var(--color-primary) 60%, var(--color-secondary) 60% 85%, rgba(255,255,255,0.2) 85%); margin-bottom: 16px; }
        .pie-preview::before { content: ''; position: absolute; inset: 30%; border-radius: 50%; background: var(--color-bg-card); }
        .chart-label { font-size: 12px; font-weight: 700; color: var(--color-text-muted); text-align: center; }
        @media (max-width: 860px) {
          .visual-inner { grid-template-columns: 1fr; }
          .visual-frame { order: -1; }
          .frame-card-secondary { width: 100%; }
        }
      `}</style>
    </section>
  )
}
