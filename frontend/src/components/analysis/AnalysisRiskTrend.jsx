import { useMemo } from 'react'

const formatMonth = (month) => {
  const [, m] = month.split('-')
  return `${parseInt(m)}月`
}

export default function AnalysisRiskTrend({ data }) {
  const model = useMemo(() => {
    if (!data.length) return null
    const maxValue = Math.max(...data.map((i) => Math.max(i.high, i.medium, i.low)), 0) + 5
    const getY = (value) => 190 - (value / maxValue) * 170
    const makePoints = (key) => data.map((item, i) => ({ x: 40 + i * 70, y: getY(item[key]) }))
    const linePath = (points) => (points.length ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') : '')
    const areaPath = (points) => {
      if (!points.length) return ''
      return `${linePath(points)} L ${points[points.length - 1].x} 190 L ${points[0].x} 190 Z`
    }
    const high = makePoints('high')
    const medium = makePoints('medium')
    const low = makePoints('low')
    return {
      high: { points: high, line: linePath(high), area: areaPath(high) },
      medium: { points: medium, line: linePath(medium), area: areaPath(medium) },
      low: { points: low, line: linePath(low), area: areaPath(low) },
    }
  }, [data])

  return (
    <div className="chart-card risk-trend-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">风险趋势分析</h3>
        <select className="time-range-select">
          <option>近6个月</option>
          <option>近12个月</option>
        </select>
      </div>
      <div className="chart-content">
        <svg viewBox="0 0 400 200" className="trend-svg">
          <defs>
            <linearGradient id="highGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mediumGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="grid-lines">
            {[1, 2, 3, 4, 5].map((i) => (
              <line key={`h${i}`} x1="40" y1={20 + (i - 1) * 45} x2="390" y2={20 + (i - 1) * 45} stroke="rgba(255,255,255,0.05)" />
            ))}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <line key={`v${i}`} x1={40 + (i - 1) * 70} y1="20" x2={40 + (i - 1) * 70} y2="200" stroke="rgba(255,255,255,0.05)" />
            ))}
          </g>

          {model && (
            <>
              <g className="area high-area">
                <path d={model.high.area} fill="url(#highGradient)" />
                <path d={model.high.line} fill="none" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="trend-line" />
                {model.high.points.map((p, i) => <circle key={`h${i}`} cx={p.x} cy={p.y} r="4" fill="#fb7185" className="data-point" />)}
              </g>
              <g className="area medium-area">
                <path d={model.medium.area} fill="url(#mediumGradient)" />
                <path d={model.medium.line} fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="trend-line" />
                {model.medium.points.map((p, i) => <circle key={`m${i}`} cx={p.x} cy={p.y} r="4" fill="#fbbf24" className="data-point" />)}
              </g>
              <g className="area low-area">
                <path d={model.low.area} fill="url(#lowGradient)" />
                <path d={model.low.line} fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="trend-line" />
                {model.low.points.map((p, i) => <circle key={`l${i}`} cx={p.x} cy={p.y} r="4" fill="#a78bfa" className="data-point" />)}
              </g>
            </>
          )}

          <g className="x-labels">
            {data.map((item, i) => (
              <text key={`label${i}`} x={40 + i * 70} y="215" textAnchor="middle" fill="var(--color-text-muted)" fontSize="11">
                {formatMonth(item.month)}
              </text>
            ))}
          </g>
        </svg>
        <div className="trend-legend">
          <span className="trend-legend-item"><span className="trend-legend-line" style={{ background: '#fb7185' }} /><span>高风险</span></span>
          <span className="trend-legend-item"><span className="trend-legend-line" style={{ background: '#fbbf24' }} /><span>中风险</span></span>
          <span className="trend-legend-item"><span className="trend-legend-line" style={{ background: '#a78bfa' }} /><span>低风险</span></span>
        </div>
      </div>
      <style>{`
        .chart-card { position: relative; padding: clamp(20px,2.6vw,28px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-bg-card); backdrop-filter: blur(18px); }
        .chart-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .chart-card-title { font-size: 16px; font-weight: 600; color: var(--color-text); margin: 0; }
        .time-range-select { padding: 6px 12px; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-bg-soft); color: var(--color-text); font-size: 12px; }
        .trend-svg { width: 100%; height: auto; min-height: 220px; }
        .trend-line { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: draw-line 1s ease-out forwards; }
        @keyframes draw-line { to { stroke-dashoffset: 0; } }
        .data-point { opacity: 0; animation: fade-in .5s ease-out forwards; }
        @keyframes fade-in { to { opacity: 1; } }
        .trend-legend { display: flex; justify-content: center; gap: 24px; margin-top: 16px; }
        .trend-legend-item { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--color-text-muted); }
        .trend-legend-line { width: 20px; height: 3px; border-radius: 2px; }
      `}</style>
    </div>
  )
}
