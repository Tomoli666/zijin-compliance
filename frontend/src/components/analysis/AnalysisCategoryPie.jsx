import { useMemo } from 'react'
import EChart from '../EChart.jsx'

const PALETTE = ['#00d4ff', '#a855f7', '#06b6d4', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']

export default function AnalysisCategoryPie({ data }) {
  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      color: PALETTE,
      tooltip: {
        trigger: 'item',
        formatter: '{b} : {c} 篇 ({d}%)',
        backgroundColor: 'rgba(10,22,40,0.88)',
        borderColor: 'rgba(0,212,255,0.15)',
        borderWidth: 1,
        textStyle: { color: '#e8eaed', fontSize: 12, fontFamily: 'inherit' },
      },
      series: [
        {
          name: '合规主题',
          type: 'pie',
          radius: ['15%', '70%'],
          center: ['50%', '50%'],
          roseType: 'radius',
          itemStyle: { borderRadius: 5 },
          label: { show: true, color: 'rgba(255,255,255,0.72)', fontSize: 11, formatter: '{b}\n{c}篇' },
          labelLine: { lineStyle: { color: 'rgba(255,255,255,0.16)' }, smooth: 0.2, length: 10, length2: 12 },
          data,
        },
      ],
    }),
    [data],
  )

  return (
    <div className="chart-card">
      <h3>合规主题类别分布</h3>
      <EChart option={option} height={300} />
      <style>{`
        .chart-card { padding: clamp(20px,3vw,28px); border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: linear-gradient(145deg, rgba(255,255,255,0.025), rgba(255,255,255,0.005)), rgba(16,16,16,0.48); backdrop-filter: blur(14px); box-shadow: var(--shadow-deep); display: flex; flex-direction: column; height: 380px; }
        h3 { font-size: 15px; font-weight: 900; margin: 0 0 16px; color: rgba(255,255,255,0.9); letter-spacing: 0.05em; }
      `}</style>
    </div>
  )
}
