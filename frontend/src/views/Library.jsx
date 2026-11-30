import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SubpageBgVideo from '../components/gonggongzujian/SubpageBgVideo.jsx'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.jsx'
import LibrarySidebar from '../components/library/LibrarySidebar.jsx'
import LibraryToolbar from '../components/library/LibraryToolbar.jsx'
import LibraryCard from '../components/library/LibraryCard.jsx'
import LibraryPagination from '../components/library/LibraryPagination.jsx'
import LibraryFooter from '../components/library/LibraryFooter.jsx'
import { fetchDocs, fetchAllDocs } from '../api/index.js'

const CATEGORY_DEFS = [
  { key: 'all', label: '全部文献', match: () => true },
  { key: 'policy', label: '政策法规', match: (d) => d.sourceType.includes('政策') || d.sourceType === '法律法规' },
  { key: 'news', label: '行业动态', match: (d) => d.sourceType.includes('新闻') },
  { key: 'corporate', label: '企业公告', match: (d) => d.sourceType.includes('企业') },
  { key: 'mining', label: '矿业合规专题', match: (d) =>
    ['环保', '供应链', '外汇', '关税', '数据'].some((kw) => d.category.includes(kw) || (d.keywords || []).join('').includes(kw)) },
  { key: 'cross-border', label: '跨境投资布局', match: (d) =>
    ['总部布局', '投资设立', '跨境结算', '海外贸易'].some((stage) => d.businessStage.includes(stage)) },
  { key: 'esg', label: 'ESG与绿色贸易', match: (d) =>
    ['ESG', '环保', '碳', 'CBAM', '社区'].some((kw) => d.category.includes(kw) || (d.keywords || []).join('').includes(kw)) },
]

const PAGE_SIZE = 3

export default function Library() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [expandedId, setExpandedId] = useState(null)
  const [list, setList] = useState([])
  const [total, setTotal] = useState(0)
  const [allDocs, setAllDocs] = useState([])
  const [loading, setLoading] = useState(false)

  // 监听地址栏 search 参数（顶部导航跳转携带）
  useEffect(() => {
    const q = searchParams.get('search') || ''
    setSearch(q)
  }, [searchParams])

  // 拉取全部文档用于侧边栏分类计数与总览
  useEffect(() => {
    fetchAllDocs()
      .then((res) => setAllDocs(res.data || []))
      .catch((err) => console.error('文档库加载失败', err))
  }, [])

  // 条件变化时请求后端分页列表
  useEffect(() => {
    setLoading(true)
    fetchDocs({ search, category: activeCategory, sort: sortOrder, page: currentPage, pageSize: PAGE_SIZE })
      .then((res) => {
        setList(res.data.list || [])
        setTotal(res.data.total || 0)
      })
      .catch((err) => console.error('分页列表加载失败', err))
      .finally(() => setLoading(false))
  }, [search, activeCategory, sortOrder, currentPage])

  const categories = useMemo(
    () =>
      CATEGORY_DEFS.map((c) => ({
        ...c,
        count: allDocs.filter(c.match).length,
      })),
    [allDocs],
  )

  const activeCategoryConfig = categories.find((c) => c.key === activeCategory) || categories[0]

  const insight = useMemo(
    () => ({
      total: allDocs.length,
      sourceTypes: new Set(allDocs.map((d) => d.sourceType)).size,
      highRisk: allDocs.filter((d) => d.riskLevel === '高').length,
    }),
    [allDocs],
  )

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  const resetFilters = () => {
    setActiveCategory('all')
    setSearch('')
    setSearchParams({})
    setCurrentPage(1)
    setExpandedId(null)
  }

  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
    setCurrentPage(1)
  }

  const selectCategory = (key) => {
    setActiveCategory(key)
    setCurrentPage(1)
    setExpandedId(null)
  }

  const setPage = (page) => {
    const next = Math.min(Math.max(page, 1), totalPages)
    setCurrentPage(next)
    setExpandedId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleDetail = (id) => setExpandedId((prev) => (prev === id ? null : id))

  return (
    <main className="library-page">
      <SubpageBgVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_094440_a3592600-bd1e-49e5-9bce-a73662061d83.mp4" />
      <LibraryTopNav />

      <section className="library-shell">
        <LibrarySidebar
          categories={categories}
          activeCategory={activeCategory}
          insight={insight}
          onSelect={selectCategory}
        />

        <section className="library-content" aria-label="合规文献列表">
          <LibraryToolbar
            total={insight.total}
            filteredTotal={total}
            activeLabel={activeCategoryConfig.label}
            sortOrder={sortOrder}
            onReset={resetFilters}
            onToggleSort={toggleSort}
          />

          <label className="mobile-search">
            <span>搜索合规文本</span>
            <input
              value={search}
              type="search"
              placeholder="搜索标题、关键词、地区或风险..."
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />
          </label>

          {loading ? (
            <section className="empty-state"><h2>加载中...</h2></section>
          ) : list.length ? (
            <div className="document-list">
              {list.map((doc, index) => (
                <div className="document-motion-item" key={doc.id} style={{ '--library-delay': `${Math.min(index * 92, 260)}ms` }}>
                  <LibraryCard doc={doc} expanded={expandedId === doc.id} onToggle={toggleDetail} />
                </div>
              ))}
            </div>
          ) : (
            <section className="empty-state">
              <h2>没有找到匹配文本</h2>
              <p>可以换一个关键词，或者点击重置回到全部资料。</p>
              <button type="button" onClick={resetFilters}>查看全部资料</button>
            </section>
          )}

          <LibraryPagination currentPage={currentPage} totalPages={totalPages} onChange={setPage} />
        </section>
      </section>

      <span id="classification" className="anchor-target" />
      <span id="keyword-analysis" className="anchor-target" />
      <LibraryFooter />

      <style>{`
        .library-page { position: relative; min-height: 100vh; overflow: hidden; color: var(--color-text); }
        .library-page::before { position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 76px 76px; mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.72) 42%, transparent 100%); content: ''; }
        .library-shell { position: relative; z-index: 1; display: flex; width: min(1440px, calc(100% - 48px)); margin: 0 auto; gap: clamp(38px,5vw,72px); padding: clamp(54px,7vw,92px) 0 92px; }
        .library-content { min-width: 0; flex: 1; }
        .document-list { display: grid; gap: 24px; }
        .document-motion-item { min-width: 0; }
        .mobile-search { display: none; }
        .empty-state { padding: 42px; border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius-md); background: rgba(255,255,255,0.03); }
        .empty-state h2 { margin: 0; color: var(--color-text); }
        .empty-state p { margin: 10px 0 24px; color: var(--color-text-muted); }
        .empty-state button { min-height: 44px; padding: 0 18px; border: 0; border-radius: var(--radius-full); background: var(--color-primary); color: var(--color-bg); cursor: pointer; font-weight: 900; }
        .anchor-target { position: relative; top: -80px; display: block; width: 1px; height: 1px; }
        @media (max-width: 980px) {
          .library-shell { display: grid; width: min(1440px, calc(100% - 32px)); gap: 34px; padding-top: 40px; }
          .library-content { overflow: hidden; }
        }
        @media (max-width: 700px) {
          .mobile-search { display: grid; gap: 8px; margin: 0 0 22px; color: rgba(245,239,226,0.54); font-size: 12px; font-weight: 900; letter-spacing: 0.06em; }
          .mobile-search input { width: 100%; min-height: 46px; border: 1px solid rgba(245,239,226,0.12); border-radius: var(--radius-full); outline: none; background: rgba(245,239,226,0.055); color: var(--color-text); padding: 0 18px; }
          .mobile-search input:focus { border-color: rgba(0,212,255,0.55); background: rgba(245,239,226,0.08); }
        }
      `}</style>
    </main>
  )
}
