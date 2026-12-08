import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

/** Navigasi samping untuk layar lebar (≥1024 px). Isinya sama dengan BottomNav, ditambah Tryout. */
const ITEMS: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Beranda', icon: 'home' },
  { to: '/jelajah', label: 'Jelajah', icon: 'search' },
  { to: '/reels', label: 'Reels', icon: 'reels' },
  { to: '/tryout', label: 'Tryout', icon: 'grid' },
  { to: '/profil', label: 'Profil', icon: 'user' },
];

export function SideNav() {
  return (
    <nav aria-label="Navigasi samping" className="hidden w-56 shrink-0 flex-col gap-1 border-r border-line p-4 lg:flex">
      <p className="px-3 pb-3 text-base font-black">Instasmart</p>
      <ul className="flex flex-col gap-1">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold ${isActive ? 'bg-raised text-ink' : 'text-muted hover:bg-raised hover:text-ink'}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={item.icon} className="h-5 w-5" filled={isActive && item.icon !== 'search' && item.icon !== 'reels' && item.icon !== 'grid'} />
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
