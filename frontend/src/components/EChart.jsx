import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

// 通用 ECharts 容器组件：接收 option，自动初始化、自适应窗口、销毁
export default function EChart({ option, height = 320, className }) {
  const chartRef = useRef(null)
  const instanceRef = useRef(null)

  useEffect(() => {
    if (!chartRef.current) return
    const chart = echarts.init(chartRef.current)
    instanceRef.current = chart

    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.dispose()
      instanceRef.current = null
    }
  }, [])

  useEffect(() => {
    if (instanceRef.current && option) {
      instanceRef.current.setOption(option, true)
    }
  }, [option])

  return <div ref={chartRef} className={className} style={{ width: '100%', height }} />
}
