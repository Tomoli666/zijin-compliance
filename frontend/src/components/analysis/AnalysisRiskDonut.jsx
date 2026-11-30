import { useMemo } from 'react'

const COLORS = ['#fb7185', '#fbbf24', '#a78bfa']
const CIRCUMFERENCE = 2 * Math.PI * 70

export default function AnalysisRiskDonut({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  const segments = useMemo(() => {
    let offset = 0
    return data.map((item, index) => {
      const percentage = total > 0 ? item.value / total : 0
      const dashArray = `${percentage * CIRCUMFERENCE} ${CIRCUMFERENCE}`
      const dashOffset = -offset
      offset += percentage * CIRCUMFERENCE
      return { color: COLORS[index] || '#ccc', dashArray, dashOffset }
    })
  }, [data, total])

  const highCount = data.find((d) => d.name === '高风险')?.value || 0
  const mediumCount = data.find((d) => d.name === '中风险')?.value || 0
  const lowCount = data.find((d) => d.name === '低风险')?.value || 0

  return (
    <div className="chart-card risk-donut-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">风险等级分布</h3>
        <div className="legend">
          <span className="legend-item"><span className="legend-color" style={{ background: '#fb7185' }} /><span>高风险</span></span>
          <span className="legend-item"><span className="legend-color" style={{ background: '#fbbf24' }} /><span>中风险</span></span>
          <span className="legend-item"><span className="legend-color" style={{ background: '#a78bfa' }} /><span>低风险</span></span>
        </div>
      </div>
      <div className="chart-content">
        <div className="donut-wrapper">
          <svg viewBox="0 0 200 200" className="donut-svg">
            {segments.map((segment, index) => (
              <circle
                key={index}
                cx="100" cy="100" r="70"
                fill="none"
                stroke={segment.color}
                strokeWidth="24"
                strokeDasharray={segment.dashArray}
                strokeDashoffset={segment.dashOffset}
                transform="rotate(-90 100 100)"
                className="donut-segment"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </svg>
          <div className="donut-center">
            <div className="donut-value">{total}</div>
            <div className="donut-label">文献总数</div>
          </div>
        </div>
        <div className="risk-stats">
          <div className="risk-stat-item">
            <div className="risk-stat-value high">{highCount}</div>
            <div className="risk-stat-label">高风险</div>
          </div>
          <div className="risk-stat-item">
            <div className="risk-stat-value medium">{mediumCount}</div>
            <div className="risk-stat-label">中风险</div>
          </div>
          <div className="risk-stat-item">
            <div className="risk-stat-value low">{lowCount}</div>
            <div className="risk-stat-label">低风险</div>
          </div>
        </div>
      </div>
      <style>{`
        .chart-card { position: relative; padding: clamp(20px,2.6vw,28px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-bg-card); backdrop-filter: blur(18px); }
        .chart-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
        .chart-card-title { font-size: 16px; font-weight: 600; color: var(--color-text); margin: 0; }
        .legend { display: flex; gap: 16px; }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--color-text-muted); }
        .legend-color { width: 12px; height: 12px; border-radius: 50%; }
        .chart-content { display: flex; align-items: center; gap: clamp(20px,4vw,32px); }
        .donut-wrapper { position: relative; flex-shrink: 0; }
        .donut-svg { width: 160px; height: 160px; transform: rotate(-90deg); }
        .donut-segment { opacity: 0; animation: draw-donut 1s ease-out forwards; }
        @keyframes draw-donut { from { opacity: 0; stroke-dasharray: 0 440; } to { opacity: 1; } }
        .donut-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; }
        .donut-value { font-size: 32px; font-weight: 700; color: var(--color-primary); }
        .donut-label { font-size: 12px; color: var(--color-text-muted); }
        .risk-stats { flex: 1; display: flex; flex-direction: column; gap: 12px; }
        .risk-stat-item { display: flex; justify-content: space-between; align-items: center; }
        .risk-stat-value { font-size: 24px; font-weight: 700; }
        .risk-stat-value.high { color: #fb7185; }
        .risk-stat-value.medium { color: #fbbf24; }
        .risk-stat-value.low { color: #a78bfa; }
        .risk-stat-label { font-size: 14px; color: var(--color-text-muted); }
        @media (max-width: 700px) { .chart-content { flex-direction: column; } .risk-stats { width: 100%; flex-direction: row; justify-content: space-around; } }
      `}</style>
    </div>
  )
}
