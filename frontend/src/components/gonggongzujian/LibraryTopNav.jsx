import { useState } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import IconGlyph from '../library/IconGlyph.jsx'

// 全局顶部导航：品牌、菜单、搜索框（提交后跳转文本库并携带查询参数）
export default function LibraryTopNav() {
  const [keyword, setKeyword] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const handleSearchSubmit = () => {
    navigate({ pathname: '/library', search: keyword ? `?search=${encodeURIComponent(keyword)}` : '' })
  }

  return (
    <header className={`library-topnav ${isHome ? 'is-home' : ''}`}>
      <div className="topnav-inner">
        <NavLink className="brand" to="/">
          三亚紫金矿业文本分析与采集平台
        </NavLink>

        <nav className="main-nav" aria-label="导航菜单">
          <NavLink to="/" end>首页</NavLink>
          <NavLink to="/library">文本库</NavLink>
          <NavLink to="/keywords">关键词分析</NavLink>
          <NavLink to="/analysis">数据可视化</NavLink>
          <NavLink to="/about">项目介绍</NavLink>
        </nav>

        <div className="utility-zone">
          <label className="search-box">
            <span className="sr-only">搜索合规文本</span>
            <input
              value={keyword}
              type="search"
              placeholder="搜索合规文本..."
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
            />
            <IconGlyph name="search" style={{ cursor: 'pointer' }} />
          </label>
        </div>
      </div>
      <style>{`
        .library-topnav { position: sticky; top: 0; z-index: 10; border-bottom: 1px solid rgba(245,239,226,0.1); background: rgba(6,8,7,0.82); backdrop-filter: blur(22px); }
        .library-topnav.is-home { position: absolute; top: 0; left: 0; right: 0; background: transparent; border-bottom: none; backdrop-filter: none; }
        .topnav-inner { display: flex; width: min(1440px, calc(100% - 48px)); min-height: 72px; margin: 0 auto; align-items: center; justify-content: space-between; gap: 28px; }
        .brand { flex: 0 0 auto; color: var(--color-text); font-size: clamp(18px,2vw,24px); font-weight: 900; white-space: nowrap; }
        .main-nav { display: flex; align-items: center; margin-left: auto; margin-right: clamp(34px,5vw,68px); gap: clamp(28px,2.6vw,44px); }
        .main-nav a { position: relative; padding: 26px 0 22px; color: rgba(245,239,226,0.68); font-size: 14px; font-weight: 850; transition: color .32s var(--ease-premium); }
        .main-nav a::after { position: absolute; right: 0; bottom: 17px; left: 0; height: 2px; background: var(--color-gold); transform: scaleX(0); transform-origin: center; transition: transform .32s var(--ease-premium); content: ""; }
        .main-nav a:hover, .main-nav a.active { color: var(--color-gold); }
        .main-nav a:hover::after, .main-nav a.active::after { transform: scaleX(1); }
        .utility-zone { display: flex; flex: 0 0 auto; align-items: center; gap: 10px; }
        .search-box { position: relative; display: flex; align-items: center; }
        .search-box input { width: min(300px,24vw); height: 44px; border: 1px solid rgba(245,239,226,0.09); border-radius: 999px; outline: none; background: rgba(245,239,226,0.06); color: var(--color-text); font-size: 14px; font-weight: 700; padding: 0 46px 0 20px; }
        .search-box input::placeholder { color: rgba(245,239,226,0.48); }
        .search-box input:focus { border-color: rgba(200,168,102,0.62); background: rgba(245,239,226,0.09); }
        .search-box .icon-glyph { position: absolute; right: 17px; color: rgba(245,239,226,0.72); font-size: 18px; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
        @media (max-width: 1060px) { .main-nav { display: none; } .search-box input { width: 260px; } }
        @media (max-width: 700px) {
          .topnav-inner { width: min(1440px, calc(100% - 32px)); min-height: 68px; }
          .search-box { display: none; }
          .brand { font-size: 17px; }
        }
      `}</style>
    </header>
  )
}
