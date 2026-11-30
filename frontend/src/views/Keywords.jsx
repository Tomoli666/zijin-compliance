import { useEffect, useState } from 'react'
import SubpageBgVideo from '../components/gonggongzujian/SubpageBgVideo.jsx'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.jsx'
import LibraryFooter from '../components/library/LibraryFooter.jsx'
import KeywordHeader from '../components/keywords/KeywordHeader.jsx'
import KeywordCloud from '../components/keywords/KeywordCloud.jsx'
import KeywordDashboard from '../components/keywords/KeywordDashboard.jsx'
import KeywordRelatedList from '../components/keywords/KeywordRelatedList.jsx'
import { fetchKeywords, fetchKeywordRelated, fetchAllDocs } from '../api/index.js'

export default function Keywords() {
  const [keywordsList, setKeywordsList] = useState([])
  const [activeKeyword, setActiveKeyword] = useState('')
  const [related, setRelated] = useState({ docCount: 0, riskLevels: {}, businessStages: [], categories: [], docs: [] })
  const [avgKeywords, setAvgKeywords] = useState('0.0')

  // 加载词云与平均关键词数
  useEffect(() => {
    fetchKeywords()
      .then((res) => setKeywordsList(res.data || []))
      .catch((err) => console.error('关键词加载失败', err))

    fetchAllDocs()
      .then((res) => {
        const docs = res.data || []
        if (docs.length) {
          const total = docs.reduce((sum, d) => sum + (d.keywords ? d.keywords.length : 0), 0)
          setAvgKeywords((total / docs.length).toFixed(1))
        }
      })
      .catch(() => {})
  }, [])

  // 选中关键词后请求关联数据
  useEffect(() => {
    if (!activeKeyword) return
    fetchKeywordRelated(activeKeyword)
      .then((res) => setRelated(res.data || {}))
      .catch((err) => console.error('关键词关联数据加载失败', err))
  }, [activeKeyword])

  // 默认选中最高频词
  useEffect(() => {
    if (!activeKeyword && keywordsList.length) {
      setActiveKeyword(keywordsList[0].name)
    }
  }, [keywordsList, activeKeyword])

  const totalKeywords = keywordsList.length
  const topKeywords = [...keywordsList].sort((a, b) => b.count - a.count).slice(0, 3)

  return (
    <main className="keywords-page">
      <SubpageBgVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4" />
      <LibraryTopNav />

      <div className="keywords-shell">
        <KeywordHeader totalKeywords={totalKeywords} avgKeywords={avgKeywords} topKeywords={topKeywords} />
        <KeywordCloud keywords={keywordsList} activeKeyword={activeKeyword} onSelect={setActiveKeyword} />
        <KeywordDashboard
          keyword={activeKeyword}
          docCount={related.docCount}
          riskLevels={related.riskLevels}
          businessStages={related.businessStages}
          categories={related.categories}
        />
        <KeywordRelatedList keyword={activeKeyword} docs={related.docs || []} />
      </div>

      <LibraryFooter />

      <style>{`
        .keywords-page { position: relative; min-height: 100vh; overflow: hidden; color: var(--color-text); }
        .keywords-page::before { position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px);
          background-size: 80px 80px; mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.76) 50%, transparent 100%); content: ''; }
        .keywords-shell { position: relative; z-index: 1; width: min(1440px, calc(100% - 48px)); margin: 0 auto; padding: clamp(60px,8vw,100px) 0 92px; }
        @media (max-width: 700px) { .keywords-shell { width: min(1440px, calc(100% - 32px)); } }
      `}</style>
    </main>
  )
}
