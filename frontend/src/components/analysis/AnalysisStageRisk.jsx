const getPercent = (value, total) => (total ? Math.round((value / total) * 100) : 0)

export default function AnalysisStageRisk({ data }) {
  return (
    <div className="chart-card stage-risk-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">阶段风险分布</h3>
      </div>
      <div className="chart-content">
        <div className="stage-risk-list">
          {data.map((item) => (
            <div key={item.stage} className="stage-risk-item">
              <div className="stage-risk-header">
                <span className="stage-name">{item.stage}</span>
                <span className="stage-total">{item.total}篇</span>
              </div>
              <div className="stage-risk-bars">
                <div className="stage-bar-row">
                  <span className="bar-label">高</span>
                  <div className="bar-track"><div className="bar-fill high" style={{ width: `${getPercent(item.high, item.total)}%` }} /></div>
                  <span className="bar-value">{item.high}</span>
                </div>
                <div className="stage-bar-row">
                  <span className="bar-label">中</span>
                  <div className="bar-track"><div className="bar-fill medium" style={{ width: `${getPercent(item.medium, item.total)}%` }} /></div>
                  <span className="bar-value">{item.medium}</span>
                </div>
                <div className="stage-bar-row">
                  <span className="bar-label">低</span>
                  <div className="bar-track"><div className="bar-fill low" style={{ width: `${getPercent(item.low, item.total)}%` }} /></div>
                  <span className="bar-value">{item.low}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .chart-card { position: relative; padding: clamp(20px,2.6vw,28px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-bg-card); backdrop-filter: blur(18px); }
        .chart-card-header { margin-bottom: 20px; }
        .chart-card-title { font-size: 16px; font-weight: 600; color: var(--color-text); margin: 0; }
        .chart-content { max-height: 400px; overflow-y: auto; }
        .stage-risk-list { display: flex; flex-direction: column; gap: 16px; }
        .stage-risk-item { padding: 12px; background: rgba(255,255,255,0.03); border-radius: var(--radius-lg); }
        .stage-risk-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .stage-name { font-size: 14px; font-weight: 500; color: var(--color-text); }
        .stage-total { font-size: 12px; color: var(--color-text-muted); padding: 2px 8px; background: var(--color-bg-soft); border-radius: var(--radius-md); }
        .stage-risk-bars { display: flex; flex-direction: column; gap: 6px; }
        .stage-bar-row { display: flex; align-items: center; gap: 8px; }
        .bar-label { width: 16px; font-size: 11px; color: var(--color-text-muted); }
        .bar-track { flex: 1; height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden; }
        .bar-fill { height: 100%; border-radius: 3px; transition: width .6s ease-out; }
        .bar-fill.high { background: linear-gradient(90deg, #fb7185, #f43f5e); }
        .bar-fill.medium { background: linear-gradient(90deg, #fbbf24, #f59e0b); }
        .bar-fill.low { background: linear-gradient(90deg, #a78bfa, #8b5cf6); }
        .bar-value { width: 24px; font-size: 12px; color: var(--color-text-muted); text-align: right; }
      `}</style>
    </div>
  )
}
