import { useState } from 'react'

const getNodeById = (data, id) => data.nodes.find((n) => n.id === id)
const getNodeRadius = (value) => Math.max(15, Math.min(30, value / 2))
const getNodeColor = (node) => {
  const value = node.value || 0
  if (value > 25) return 'rgba(255,107,157,0.8)'
  if (value > 15) return 'rgba(168,85,247,0.8)'
  return 'rgba(168,85,247,0.4)'
}
const truncateLabel = (name) => (name.length <= 4 ? name : `${name.slice(0, 4)}...`)

export default function AnalysisCategoryNetwork({ data }) {
  const [hoverNode, setHoverNode] = useState(null)

  return (
    <div className="chart-card network-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">政策主题关联</h3>
        <p className="chart-card-desc">展示政策主题之间的关联关系</p>
      </div>
      <div className="chart-content">
        <svg viewBox="0 0 500 420" className="network-svg">
          <g className="links">
            {data.links.map((link, index) => {
              const source = getNodeById(data, link.source)
              const target = getNodeById(data, link.target)
              return (
                <line
                  key={`link${index}`}
                  x1={source?.x || 0} y1={source?.y || 0}
                  x2={target?.x || 0} y2={target?.y || 0}
                  stroke="rgba(255,107,157,0.2)"
                  strokeWidth="1"
                  className="link-line"
                />
              )
            })}
          </g>
          <g className="nodes">
            {data.nodes.map((node) => (
              <g
                key={node.id}
                className="node-group"
                onMouseEnter={() => setHoverNode(node.id)}
                onMouseLeave={() => setHoverNode(null)}
              >
                <circle
                  cx={node.x} cy={node.y}
                  r={getNodeRadius(node.value)}
                  fill={getNodeColor(node)}
                  className={`node-circle ${hoverNode === node.id ? 'node-hover' : ''}`}
                />
                <text
                  x={node.x}
                  y={node.y + getNodeRadius(node.value) + 12}
                  textAnchor="middle"
                  fill="var(--color-text-muted)"
                  fontSize="11"
                  className="node-label"
                >
                  {truncateLabel(node.name)}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <style>{`
        .chart-card { position: relative; padding: clamp(20px,2.6vw,28px); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-bg-card); backdrop-filter: blur(18px); }
        .chart-card-header { margin-bottom: 16px; }
        .chart-card-title { font-size: 16px; font-weight: 600; color: var(--color-text); margin: 0 0 4px; }
        .chart-card-desc { font-size: 12px; color: var(--color-text-muted); margin: 0; }
        .chart-content { display: flex; justify-content: center; align-items: center; }
        .network-svg { width: 100%; height: auto; min-height: 300px; }
        .link-line { opacity: 0; animation: link-fade-in .8s ease-out forwards; }
        @keyframes link-fade-in { to { opacity: 1; } }
        .node-circle { opacity: 0; transform: scale(0); animation: node-pop-in .5s ease-out forwards; transition: all .3s ease; }
        @keyframes node-pop-in { to { opacity: 1; transform: scale(1); } }
        .node-circle.node-hover { filter: drop-shadow(0 0 12px rgba(255,107,157,0.6)); transform: scale(1.1); }
        .node-label { opacity: 0; animation: label-fade-in .5s ease-out forwards; }
        @keyframes label-fade-in { to { opacity: 1; } }
      `}</style>
    </div>
  )
}
