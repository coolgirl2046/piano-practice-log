// 모든 페이지에 공통으로 붙는 헤더/네비게이션. <Outlet />자리에 현재 주소의 페이지가 들어간다
import { NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const links = [
  { to: '/', label: '홈', end: true },
  { to: '/practices', label: '연습 기록', end: true },
  { to: '/repertoire', label: '레퍼토리' },
  { to: '/practices/new', label: '새 기록' },
  { to: '/about', label: '소개' },
]

export default function Layout() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="app">
      <div className="header-wrap">
      <header className="header">
        <NavLink to="/" className="header__logo">
          <span className="header__clef" aria-hidden="true">𝄞</span> Practice Log
        </NavLink>
        <nav className="nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav__link">
              {l.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="테마 전환">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <div className="keys" aria-hidden="true" />
      </div>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">From Music to AI · React Mission</footer>
    </div>
  )
}
