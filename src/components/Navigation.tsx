import { House, PlusCircle, Target } from '@phosphor-icons/react';
import { NavLink } from 'react-router-dom';

export function Navigation() {
  const navItems = [
    { to: '/', label: 'Beranda', icon: House },
    { to: '/add', label: 'Tambah', icon: PlusCircle },
    { to: '/budget', label: 'Anggaran', icon: Target },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-pure-surface border-t border-whisper-border pt-3 px-6 pb-6 flex justify-between items-center shadow-[0_-4px_24px_rgba(0,0,0,0.02)] z-50">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className="flex flex-col items-center gap-1 min-w-[64px] transition-colors"
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  size={24} 
                  weight={isActive ? 'fill' : 'regular'} 
                  className={isActive ? 'text-ink-dark' : 'text-muted-metal'} 
                />
                <span className={`text-[10px] font-bold tracking-wide uppercase ${isActive ? 'text-ink-dark' : 'text-muted-metal'}`}>
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:flex fixed top-0 left-0 bottom-0 w-64 bg-pure-surface border-r border-whisper-border flex-col py-8 px-6 shadow-sm z-50">
        <div className="mb-12">
          <h1 className="text-2xl font-bold tracking-tight text-ink-dark">Kantong</h1>
          <p className="text-muted-metal text-xs font-medium mt-1">Catat cepat, gak pake mikir.</p>
        </div>
        <div className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-ink-dark text-pure-surface font-bold shadow-sm' 
                    : 'text-muted-metal hover:bg-canvas-mute font-semibold hover:text-ink-dark'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon 
                    size={22} 
                    weight={isActive ? 'fill' : 'regular'} 
                    className={isActive ? 'text-pure-surface' : 'text-muted-metal'} 
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
