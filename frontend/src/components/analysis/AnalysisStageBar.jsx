import { useMemo } from 'react'
import * as echarts from 'echarts'
import EChart from '../EChart.jsx'

export default function AnalysisStageBar({ data }) {
  const sorted = [...data].sort((a, b) => a.value - b.value)

  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: 'rgba(10,22,40,0.88)',
        borderColor: 'rgba(0,212,255,0.15)',
        borderWidth: 1,
        textStyle: { color: '#e8eaed', fontSize: 12, fontFamily: 'inherit' },
      },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
      xAxis: {
        type: 'value',
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
        axisLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 11 },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      },
      yAxis: {
        type: 'category',
        data: sorted.map((item) => item.name),
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
        axisLabel: { color: 'rgba(255,255,255,0.72)', fontSize: 12 },
      },
      series: [
        {
          name: '数量',
          type: 'bar',
          data: sorted.map((item) => item.value),
          barWidth: '60%',
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#00d4ff' },
              { offset: 1, color: '#a855f7' },
            ]),
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#06b6d4' },
                { offset: 1, color: '#8b5cf6' },
              ]),
            },
          },
        },
      ],
    }),
    [data],
  )

  return (
    <div className="chart-card">
      <h3>业务环节分布</h3>
      <EChart option={option} height={300} />
      <style>{`
        .chart-card { padding: clamp(20px,3vw,28px); border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: linear-gradient(145deg, rgba(255,255,255,0.025), rgba(255,255,255,0.005)), rgba(16,16,16,0.48); backdrop-filter: blur(14px); box-shadow: var(--shadow-deep); display: flex; flex-direction: column; height: 380px; }
        h3 { font-size: 15px; font-weight: 900; margin: 0 0 16px; color: rgba(255,255,255,0.9); letter-spacing: 0.05em; }
      `}</style>
    </div>
  )
}
