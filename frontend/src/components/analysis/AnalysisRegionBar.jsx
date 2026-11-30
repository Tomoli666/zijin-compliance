const COLORS = ['rgba(255,107,157,0.8)', 'rgba(168,85,247,0.8)', 'rgba(167,139,250,0.8)']

const getBarColor = (index) => COLORS[index % COLORS.length]

export default function AnalysisRegionBar({ data }) {
  const maxValue = Math.max(...data.map((d) => d.value), 1)
  const barHeight = (value) => (value / maxValue) * 130

  return (
    <div className="chart-card region-bar-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">区域文献分布</h3>
      </div>
      <div className="chart-content">
        <svg viewBox="0 0 300 200" className="region-svg">
          <g className="bars">
            {data.map((item, index) => (
              <g key={item.name} className="bar-group">
                <rect
                  x={50 + index * 80}
                  y={180 - barHeight(item.value)}
                  width="50"
                  height={barHeight(item.value)}
                  fill={getBarColor(index)}
                  rx="6"
                  className="bar-rect"
                />
                <text x={50 + index * 80 + 25} y="195" textAnchor="middle" fill="var(--color-text-muted)" fontSize="12">
                  {item.name}
                </text>
                <text x={50 + index * 80 + 25} y={175 - barHeight(item.value)} textAnchor="middle" fill="var(--color-text)" fontSize="14" fontWeight="600">
                  {item.value}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <style>{`
        .chart-card { position: relative; padding: clamp(20px,2.6vw,28px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-bg-card); backdrop-filter: blur(18px); }
        .chart-card-header { margin-bottom: 20px; }
        .chart-card-title { font-size: 16px; font-weight: 600; color: var(--color-text); margin: 0; }
        .chart-content { display: flex; justify-content: center; align-items: center; }
        .region-svg { width: 100%; height: auto; min-height: 180px; }
        .bar-rect { opacity: 0; transform: scaleY(0); transform-origin: bottom; animation: bar-grow .6s ease-out forwards; }
        @keyframes bar-grow { to { opacity: 1; transform: scaleY(1); } }
      `}</style>
    </div>
  )
}
