import { useMemo } from 'react'
import EChart from '../EChart.jsx'

export default function AnalysisRiskRadar({ data }) {
  const option = useMemo(() => {
    const maxOf = (key) => Math.max(...data.map((item) => item[key]), 1)
    return {
      backgroundColor: 'transparent',
      tooltip: {
        backgroundColor: 'rgba(10,22,40,0.88)',
        borderColor: 'rgba(0,212,255,0.15)',
        borderWidth: 1,
        textStyle: { color: '#e8eaed', fontSize: 12, fontFamily: 'inherit' },
      },
      legend: {
        data: data.map((item) => item.region),
        bottom: '2%',
        textStyle: { color: 'rgba(255,255,255,0.72)', fontSize: 11 },
      },
      radar: {
        indicator: [
          { name: '高风险', max: maxOf('high') },
          { name: '中风险', max: maxOf('medium') },
          { name: '低风险', max: maxOf('low') },
        ],
        center: ['50%', '45%'],
        radius: '65%',
        axisName: { color: '#9ca3af', fontSize: 12 },
        splitArea: { areaStyle: { color: ['rgba(0,212,255,0.03)', 'rgba(168,85,247,0.03)'] } },
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
      },
      series: [
        {
          type: 'radar',
          data: data.map((item) => ({ name: item.region, value: [item.high, item.medium, item.low] })),
          lineStyle: { width: 2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(0,212,255,0.4)' },
                { offset: 1, color: 'rgba(168,85,247,0.1)' },
              ],
            },
          },
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: { color: '#00d4ff' },
        },
      ],
    }
  }, [data])

  return (
    <div className="chart-card">
      <h3>地域风险分布</h3>
      <EChart option={option} height={300} />
      <style>{`
        .chart-card { padding: clamp(20px,3vw,28px); border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: linear-gradient(145deg, rgba(255,255,255,0.025), rgba(255,255,255,0.005)), rgba(16,16,16,0.48); backdrop-filter: blur(14px); box-shadow: var(--shadow-deep); display: flex; flex-direction: column; height: 380px; }
        h3 { font-size: 15px; font-weight: 900; margin: 0 0 16px; color: rgba(255,255,255,0.9); letter-spacing: 0.05em; }
      `}</style>
    </div>
  )
}
