import { NavLink } from 'react-router-dom'
import IconGlyph from './IconGlyph.jsx'

export default function LibraryFooter() {
  return (
    <footer className="home-footer" id="about">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-name">三亚紫金矿业文本分析平台</span>
          <p className="brand-desc">跨境矿业合规智能分析系统</p>
        </div>

        <nav className="footer-nav">
          <div className="nav-group">
            <h4>导航</h4>
            <ul>
              <li><NavLink to="/">首页</NavLink></li>
              <li><NavLink to="/library">文本库</NavLink></li>
              <li><NavLink to="/keywords">关键词分析</NavLink></li>
              <li><NavLink to="/analysis">数据可视化</NavLink></li>
              <li><NavLink to="/about">项目介绍</NavLink></li>
            </ul>
          </div>
          <div className="nav-group">
            <h4>资源</h4>
            <ul>
              <li><a href="#classification">合规分类</a></li>
              <li><a href="#keyword-analysis">关键词分析</a></li>
              <li><a href="#risk-assessment">风险评估</a></li>
              <li><a href="#data-sources">数据来源</a></li>
            </ul>
          </div>
          <div className="nav-group">
            <h4>关于</h4>
            <ul>
              <li><a href="#project">项目背景</a></li>
              <li><a href="#team">开发团队</a></li>
              <li><a href="#contact">联系方式</a></li>
            </ul>
          </div>
        </nav>

        <div className="footer-contact">
          <h4>联系我们</h4>
          <div className="contact-item"><IconGlyph name="mail" /><span>contact@zijinkuangye.com</span></div>
          <div className="contact-item"><IconGlyph name="phone" /><span>0898-12345678</span></div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 三亚紫金矿业文本分析平台. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">隐私政策</a>
          <a href="#terms">服务条款</a>
          <a href="#cookies">Cookie设置</a>
        </div>
      </div>

      <style>{`
        .home-footer { position: relative; z-index: 3; padding: 60px clamp(20px,5vw,64px) 30px; background: linear-gradient(180deg, var(--color-bg) 0%, #0f0815 100%); border-top: 1px solid var(--color-border); }
        .footer-inner { display: grid; grid-template-columns: 1.5fr 2fr 1fr; gap: 48px; max-width: 1240px; margin: 0 auto 40px; }
        .footer-brand { padding-right: 20px; }
        .brand-name { display: block; font-size: 20px; font-weight: 900; color: var(--color-text-light); margin-bottom: 8px; }
        .brand-desc { font-size: 14px; color: var(--color-text-muted); margin: 0; }
        .footer-nav { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
        .nav-group h4 { font-size: 13px; font-weight: 900; color: var(--color-text-light); margin: 0 0 16px; letter-spacing: 0.05em; }
        .nav-group ul { list-style: none; padding: 0; margin: 0; }
        .nav-group li { margin-bottom: 10px; }
        .nav-group a { font-size: 14px; color: var(--color-text-muted); transition: color .3s var(--ease-premium); }
        .nav-group a:hover { color: var(--color-primary); }
        .footer-contact { padding-left: 20px; border-left: 1px solid var(--color-border); }
        .footer-contact h4 { font-size: 13px; font-weight: 900; color: var(--color-text-light); margin: 0 0 16px; letter-spacing: 0.05em; }
        .contact-item { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; font-size: 14px; color: var(--color-text-muted); }
        .contact-item .icon-glyph { width: 18px; height: 18px; color: var(--color-primary); flex: 0 0 auto; }
        .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 20px; border-top: 1px solid var(--color-border); max-width: 1240px; margin: 0 auto; }
        .footer-bottom p { font-size: 13px; color: rgba(255,255,255,0.4); margin: 0; }
        .footer-links { display: flex; gap: 24px; }
        .footer-links a { font-size: 13px; color: rgba(255,255,255,0.4); transition: color .3s var(--ease-premium); }
        .footer-links a:hover { color: var(--color-primary); }
        @media (max-width: 860px) {
          .footer-inner { grid-template-columns: 1fr; gap: 32px; }
          .footer-nav { grid-template-columns: repeat(3,1fr); }
          .footer-contact { border-left: none; padding-left: 0; padding-top: 20px; border-top: 1px solid var(--color-border); }
        }
        @media (max-width: 640px) {
          .footer-nav { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
          .footer-links { gap: 16px; }
        }
      `}</style>
    </footer>
  )
}
