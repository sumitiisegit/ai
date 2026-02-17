import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { PageMeta } from './PageMeta'
import { getSeoForPath } from '../config/seo'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/learn', label: 'Learn AI' },
  { path: '/play', label: 'Play & Explore' },
  { path: '/tools', label: 'Tools & Agents' },
  { path: '/news', label: 'News & Research' },
  { path: '/profile', label: 'My Profile' },
]

export default function Layout({ children }: { children?: React.ReactNode }) {
  const location = useLocation()
  const seo = getSeoForPath(location.pathname)

  return (
    <div className="min-h-screen flex flex-col">
      {seo && (
        <PageMeta
          title={seo.title}
          description={seo.description}
          openGraph={seo.openGraph}
        />
      )}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <NavLink to="/" className="text-xl font-semibold text-indigo-600 hover:text-indigo-700">
              AI Hub
            </NavLink>
            <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2">
              {navItems.map(({ path, label }) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children != null ? children : <Outlet />}
      </main>
    </div>
  )
}
