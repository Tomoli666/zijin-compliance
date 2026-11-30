import IconGlyph from '../library/IconGlyph.jsx'

export default function KeywordDashboard({ keyword, docCount, riskLevels, businessStages, categories }) {
  const getRiskPercent = (level) => {
    if (!docCount) return 0
    return Math.round(((riskLevels[level] || 0) / docCount) * 100)
  }

  return (
    <section className="keyword-dashboard">
      <div className="dashboard-header">
        <h3>关联数据透视</h3>
        {keyword && <span className="active-keyword-tag">{keyword}</span>}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header"><IconGlyph name="file-text" /><span>关联文献数量</span></div>
          <div className="card-content">
            <strong className="metric-value">{docCount}</strong>
            <span className="metric-label">篇文献</span>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header"><IconGlyph name="alert-triangle" /><span>风险等级分布</span></div>
          <div className="card-content">
            <div className="risk-bars">
              {['高', '中', '低'].map((level) => (
                <div key={level} className={`risk-bar risk-${level}`}>
                  <span className="bar-label">{level}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${getRiskPercent(level)}%` }} />
                  </div>
                  <span className="bar-value">{riskLevels[level] || 0}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header"><IconGlyph name="activity" /><span>业务阶段分布</span></div>
          <div className="card-content">
            <div className="stage-list">
              {(businessStages || []).slice(0, 4).map((stage) => (
                <div key={stage.name} className="stage-item">
                  <span className="stage-name">{stage.name}</span>
                  <span className="stage-count">{stage.count}</span>
                </div>
              ))}
              {!(businessStages || []).length && <span className="empty-tip">暂无数据</span>}
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header"><IconGlyph name="pie-chart" /><span>政策主题分类</span></div>
          <div className="card-content">
            <div className="category-list">
              {(categories || []).slice(0, 4).map((cat) => (
                <div key={cat.name} className="category-item">
                  <span className="category-name">{cat.name}</span>
                  <span className="category-count">{cat.count}</span>
                </div>
              ))}
              {!(categories || []).length && <span className="empty-tip">暂无数据</span>}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .keyword-dashboard { margin-bottom: 32px; }
        .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .dashboard-header h3 { font-size: 18px; font-weight: 900; color: var(--color-text); margin: 0; }
        .active-keyword-tag { padding: 6px 14px; border-radius: var(--radius-full); background: rgba(0,212,255,0.15); color: var(--color-primary); font-size: 12px; font-weight: 900; }
        .dashboard-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }
        .dashboard-card { padding: 20px; border-radius: var(--radius-lg); background: var(--color-bg-card); border: 1px solid var(--color-border); }
        .card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
        .card-header .icon-glyph { color: var(--color-primary); font-size: 18px; }
        .card-header span { font-size: 13px; font-weight: 700; color: var(--color-text-muted); }
        .card-content { display: flex; flex-direction: column; }
        .metric-value { font-size: 36px; font-weight: 900; color: var(--color-primary); margin-bottom: 4px; }
        .metric-label { font-size: 13px; color: var(--color-text-muted); }
        .risk-bars { display: flex; flex-direction: column; gap: 12px; }
        .risk-bar { display: flex; align-items: center; gap: 10px; }
        .bar-label { width: 20px; font-size: 12px; font-weight: 700; }
        .risk-高 .bar-label { color: var(--color-danger); }
        .risk-中 .bar-label { color: var(--color-warning); }
        .risk-低 .bar-label { color: var(--color-success); }
        .bar-track { flex: 1; height: 8px; border-radius: var(--radius-full); background: rgba(255,255,255,0.08); overflow: hidden; }
        .bar-fill { height: 100%; border-radius: var(--radius-full); transition: width .5s var(--ease-premium); }
        .risk-高 .bar-fill { background: var(--color-danger); }
        .risk-中 .bar-fill { background: var(--color-warning); }
        .risk-低 .bar-fill { background: var(--color-success); }
        .bar-value { width: 28px; font-size: 12px; font-weight: 900; color: var(--color-text); text-align: right; }
        .stage-list, .category-list { display: flex; flex-direction: column; gap: 10px; }
        .stage-item, .category-item { display: flex; justify-content: space-between; align-items: center; }
        .stage-name, .category-name { font-size: 13px; color: var(--color-text-muted); }
        .stage-count, .category-count { font-size: 14px; font-weight: 900; color: var(--color-primary); }
        .empty-tip { font-size: 13px; color: rgba(255,255,255,0.4); }
        @media (max-width: 768px) { .dashboard-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  )
}
