import { Link, Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import LogoutButton from '@/components/LogoutButton';
import clsx from 'clsx';
import { Toaster } from 'sonner';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function Layout() {
  const { t } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/anime', label: t('nav.anime') },
    { to: '/logs', label: t('nav.logs') },
    { to: '/analytics', label: t('nav.analytics') },
    { to: '/recommendations', label: t('nav.recommendations') },
    { to: '/profile', label: t('nav.profile') },
  ];

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-white/10 shadow-md">
        <div className="mx-auto max-w-7xl px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wider text-white hover:text-blue-400 transition">
            AniMood
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'relative py-1 transition-colors duration-300 hover:text-blue-400',
                  isActive(link.to)
                    ? 'text-blue-400 font-semibold after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:bg-blue-400 after:rounded'
                    : 'text-neutral-400'
                )}
              >
                {link.label}
              </Link>
            ))}
            <LogoutButton />
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white transition hover:text-blue-400"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={clsx(
            'md:hidden overflow-hidden transition-all duration-500 ease-in-out',
            menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="px-6 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={clsx(
                  'block py-2 px-4 rounded hover:bg-white/10 transition font-medium',
                  isActive(link.to)
                    ? 'text-blue-400 font-semibold'
                    : 'text-neutral-300'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full">
        <Breadcrumbs items={buildBreadcrumbs(location.pathname, t)} />
        <Outlet />
      </main>

      {/* Toasts */}
      <Toaster position="top-right" />
    </div>
  );
}

/**
 * Генерация хлебных крошек на основе текущего пути.
 * Преобразует каждый сегмент URL в отдельную крошку.
 */
function buildBreadcrumbs(pathname: string, t: (key: string) => string) {
  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs = [
    { title: t('common.home'), href: '/' },
  ];

  let accumulatedPath = '';
  segments.forEach((segment, idx) => {
    accumulatedPath += `/${segment}`;

    // Последний сегмент — активная страница (без href)
    breadcrumbs.push({
      title: prettifySegment(segment, t),
      href: idx < segments.length - 1 ? accumulatedPath : undefined,
    });
  });

  return breadcrumbs;
}

/**
 * Преобразует урлы в читаемые заголовки.
 * Здесь можно добавить локализацию для определённых сегментов.
 */
function prettifySegment(segment: string, t: (key: string) => string) {
  switch (segment) {
    case 'anime':
      return t('nav.anime');
    case 'logs':
      return t('nav.logs');
    case 'analytics':
      return t('nav.analytics');
    case 'recommendations':
      return t('nav.recommendations');
    case 'profile':
      return t('nav.profile');
    default:
      return decodeURIComponent(segment);
  }
}
