import { Navigate, NavLink, Route, Routes } from 'react-router-dom'

const navigation = [
  { label: 'Dashboard', to: '/' },
  { label: 'Customers', to: '/customers' },
  { label: 'Orders', to: '/orders' },
  { label: 'Invoices', to: '/invoices' },
  { label: 'Settings', to: '/settings' },
]

// Renders a simple phase placeholder until its real page is implemented.
function PlaceholderPage({ title }: { title: string }) {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
      <p className="mt-2 text-slate-600">This area is ready for a future Phase implementation.</p>
    </section>
  )
}

// Defines the shared application layout and maps browser paths to page components.
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-slate-950 px-4 py-3 md:hidden">
        <span className="font-semibold text-white">Creator Business Hub</span>
      </header>

      <div className="md:grid md:min-h-screen md:grid-cols-[240px_1fr]">
        <aside className="hidden border-r border-slate-800 bg-slate-950 px-4 py-6 md:block">
          <p className="px-3 text-sm font-semibold text-white">Creator Business Hub</p>
          <nav className="mt-8 space-y-1" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <nav
            className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-md px-3 py-2 text-sm ${
                    isActive ? 'bg-blue-600 text-white' : 'text-slate-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<PlaceholderPage title="Dashboard" />} />
              <Route path="/customers" element={<PlaceholderPage title="Customers" />} />
              <Route path="/orders" element={<PlaceholderPage title="Orders" />} />
              <Route path="/invoices" element={<PlaceholderPage title="Invoices" />} />
              <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}
