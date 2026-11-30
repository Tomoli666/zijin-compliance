import { useMemo } from 'react'
import EChart from '../EChart.jsx'

export default function AnalysisGauge({ value, title = '合规安全度' }) {
  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      series: [
        {
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          splitNumber: 4,
          radius: '85%',
          center: ['50%', '55%'],
          axisLine: {
            lineStyle: {
              width: 14,
              color: [
                [0.3, '#6bcb77'],
                [0.7, '#ffd93d'],
                [1, '#ff6b6b'],
              ],
            },
          },
          pointer: { itemStyle: { color: '#a855f7' }, length: '60%', width: 4 },
          axisTick: { distance: -20, length: 8, lineStyle: { color: '#fff', width: 2 } },
          splitLine: { distance: -25, length: 20, lineStyle: { color: '#fff', width: 3 } },
          axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 12, distance: 30, formatter: '{value}%' },
          detail: { valueAnimation: true, formatter: '{value}%', color: '#00d4ff', fontSize: 28, fontWeight: 'bold', offsetCenter: [0, '75%'] },
          title: { offsetCenter: [0, '92%'], color: 'rgba(255,255,255,0.5)', fontSize: 12 },
          data: [{ value, name: title }],
        },
      ],
    }),
    [value, title],
  )

  return (
    <div className="chart-card">
      <h3>{title}</h3>
      <EChart option={option} height={300} />
      <style>{`
        .chart-card { padding: clamp(20px,3vw,28px); border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: linear-gradient(145deg, rgba(255,255,255,0.025), rgba(255,255,255,0.005)), rgba(16,16,16,0.48); backdrop-filter: blur(14px); box-shadow: var(--shadow-deep); display: flex; flex-direction: column; height: 380px; }
        h3 { font-size: 15px; font-weight: 900; margin: 0 0 16px; color: rgba(255,255,255,0.9); letter-spacing: 0.05em; }
      `}</style>
    </div>
  )
}
