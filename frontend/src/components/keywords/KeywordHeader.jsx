import IconGlyph from '../library/IconGlyph.jsx'

export default function KeywordHeader({ totalKeywords, avgKeywords, topKeywords }) {
  return (
    <header className="keyword-header">
      <div className="header-stats">
        <div className="stat-item">
          <div className="stat-icon"><IconGlyph name="book-open" /></div>
          <div className="stat-info">
            <span className="stat-label">特征词总数</span>
            <strong className="stat-value">{totalKeywords}</strong>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-icon"><IconGlyph name="bar-chart-2" /></div>
          <div className="stat-info">
            <span className="stat-label">平均每篇文献关键词</span>
            <strong className="stat-value">{avgKeywords}</strong>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-icon"><IconGlyph name="trending-up" /></div>
          <div className="stat-info">
            <span className="stat-label">最高频词</span>
            <strong className="stat-value">
              {topKeywords.map((kw, index) => (
                <span key={kw.name}>{kw.name}{index < topKeywords.length - 1 ? ', ' : ''}</span>
              ))}
            </strong>
          </div>
        </div>
      </div>
      <style>{`
        .keyword-header { padding: 24px 32px; border-radius: var(--radius-xl); background: var(--color-bg-card); border: 1px solid var(--color-border); margin-bottom: 32px; }
        .header-stats { display: flex; align-items: center; justify-content: space-around; }
        .stat-item { display: flex; align-items: center; gap: 16px; }
        .stat-icon { display: flex; width: 48px; height: 48px; align-items: center; justify-content: center; border-radius: var(--radius-lg); background: rgba(0,212,255,0.1); color: var(--color-primary); }
        .stat-info { display: flex; flex-direction: column; gap: 4px; }
        .stat-label { font-size: 12px; font-weight: 700; color: var(--color-text-muted); }
        .stat-value { font-size: 24px; font-weight: 900; color: var(--color-text-light); }
        .stat-divider { width: 1px; height: 56px; background: var(--color-border); }
        @media (max-width: 860px) { .header-stats { flex-direction: column; gap: 20px; } .stat-divider { width: 100%; height: 1px; } }
      `}</style>
    </header>
  )
}
