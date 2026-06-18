import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Cpu,
  Bell,
  Map,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../hooks/useAuth';
import { useAppData } from '../../contexts/AppDataContext';
import { Logo } from './Logo';
import { Badge } from '../common/Badge';
import { getPlanLabel } from '../../utils/formatters';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const { unreadAlertsCount } = useAppData();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  const navItems = [
    { to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { to: '/devices', icon: <Cpu className="w-5 h-5" />, label: 'Dispositivos' },
    {
      to: '/alerts',
      icon: <Bell className="w-5 h-5" />,
      label: 'Alertas',
      badge: unreadAlertsCount > 0 ? unreadAlertsCount : null,
    },
    ...(user?.plan === 'BUSINESS'
      ? [{ to: '/sections', icon: <Map className="w-5 h-5" />, label: 'Planos' }]
      : []),
    { to: '/settings', icon: <Settings className="w-5 h-5" />, label: 'Configuración' },
  ];

  const planColorMap: Record<string, 'sky' | 'green' | 'violet' | 'gray'> = {
    RENTING: 'sky',
    BOUGHT: 'green',
    BUSINESS: 'violet',
    NONE: 'gray',
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={clsx(
          'fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <Logo />
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-sky-50 text-sky-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                )
              }
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {'badge' in item && item.badge !== null && item.badge !== undefined && (
                <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-3">
          {user && (
            <div className="px-3 py-2 rounded-lg bg-slate-50">
              <p className="text-xs font-medium text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate mb-1.5">{user.email}</p>
              <Badge color={planColorMap[user.plan] ?? 'gray'}>
                {getPlanLabel(user.plan)}
              </Badge>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-150"
          >
            <LogOut className="w-5 h-5" />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
