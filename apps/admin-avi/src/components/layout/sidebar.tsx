'use client';

/**
 * Sidebar Admin AVI - Navigation responsive
 * - Desktop (≥1280px): Visible, repliable
 * - Tablette (768-1279px): Collapsed par défaut, toggle disponible
 * - Mobile (<768px): Masquée, accessible via hamburger
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CheckCircle,
  Globe,
  Calendar,
  Archive,
  Send,
  Settings2,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Workflow,
  X,
  ChevronDown,
  History,
  Star,
  CreditCard,
  UserCheck,
  TrendingUp,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  badge?: number;
  subItems?: { label: string; href: string; icon: typeof History }[];
}

interface NavGroup {
  title?: string;
  items: NavItem[];
}

const navigation: NavGroup[] = [
  {
    items: [
      { label: 'Tableau de bord', href: '/', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Dépêches',
    items: [
      { label: 'Validées', href: '/depeches/validees', icon: CheckCircle, badge: 12 },
      { label: 'Publiées', href: '/depeches/publiees', icon: Globe },
      { label: 'Planifiées', href: '/depeches/planifiees', icon: Calendar, badge: 3 },
      { label: 'Archivées', href: '/depeches/archivees', icon: Archive },
    ],
  },
  {
    title: 'Diffusion',
    items: [
      { 
        label: 'Publication', 
        href: '/publication', 
        icon: Send,
        subItems: [
          { label: 'Nouvelle publication', href: '/publication', icon: Send },
          { label: 'Historique', href: '/publication/historique', icon: History },
        ]
      },
      { label: 'Règles de diffusion', href: '/regles', icon: Workflow },
      { label: 'Audiences', href: '/audiences', icon: Users },
      { label: 'Mise en avant', href: '/mise-en-avant', icon: Star },
    ],
  },
  {
    title: 'Abonnements',
    items: [
      { label: 'Plans & audiences', href: '/abonnements/plans', icon: CreditCard },
      { label: 'Abonnés', href: '/abonnements/abonnes', icon: UserCheck },
      { label: 'Statistiques', href: '/abonnements/statistiques', icon: TrendingUp },
    ],
  },
  {
    title: 'Analyse',
    items: [
      { label: 'Statistiques', href: '/statistiques', icon: BarChart3 },
    ],
  },
  {
    title: 'Paramètres',
    items: [
      { label: 'Paramètres', href: '/parametres', icon: Settings2 },
    ],
  },
];

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggle: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({ isCollapsed, isMobileOpen, onToggle, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const [openSubMenus, setOpenSubMenus] = useState<string[]>([]);

  // Initialize open submenus based on current path
  useEffect(() => {
    const activeSubMenus: string[] = [];
    navigation.forEach(group => {
      group.items.forEach(item => {
        if (item.subItems) {
          const isActive = item.subItems.some(sub => 
            pathname === sub.href || (sub.href !== '/' && pathname.startsWith(sub.href))
          );
          if (isActive) {
            activeSubMenus.push(item.href);
          }
        }
      });
    });
    setOpenSubMenus(activeSubMenus);
  }, [pathname]);

  // Toggle submenu
  const toggleSubMenu = (href: string) => {
    setOpenSubMenus(prev =>
      prev.includes(href) ? prev.filter(h => h !== href) : [...prev, href]
    );
  };

  // Check if submenu should be open (based on current path)
  const isSubMenuActive = (item: NavItem) => {
    if (!item.subItems) return false;
    return item.subItems.some(sub => pathname === sub.href || (sub.href !== '/' && pathname.startsWith(sub.href)));
  };

  // Determine display mode
  // Mobile: full width overlay when open
  // Tablet: always collapsed (w-20)
  // Desktop: collapsed or expanded based on isCollapsed

  return (
    <aside
      className={cn(
        'fixed top-0 z-50 h-full flex flex-col transition-all duration-300',
        'avi-sidebar text-white',
        // Width responsive
        'w-72', // Mobile: full nav width
        'md:w-20', // Tablet: always collapsed
        isCollapsed ? 'xl:w-20' : 'xl:w-64', // Desktop: toggle
        // Position: Mobile hidden by default, visible on tablet+
        '-translate-x-full md:translate-x-0',
        isMobileOpen && 'translate-x-0', // Show on mobile when open
      )}
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center border-b border-white/10 h-16 shrink-0',
        'px-5', // Mobile: full padding
        'md:justify-center md:px-2', // Tablet: centered
        !isCollapsed && 'xl:justify-start xl:px-5', // Desktop expanded
      )}>
        {/* Mobile: close button */}
        <button
          onClick={onCloseMobile}
          className="md:hidden p-2 -ml-2 mr-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Logo - collapsed (tablet) or expanded (mobile/desktop) */}
        <div className={cn(
          'flex items-center gap-3',
          'md:hidden', // Hide on tablet
          !isCollapsed && 'xl:flex', // Show on desktop expanded
        )}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0891B2]">
            <span className="text-sm font-bold text-white">AVI</span>
          </div>
          <div>
            <h1 className="text-base font-bold text-white">Admin AVI</h1>
            <p className="text-[10px] text-white/60 uppercase tracking-wider">Diffusion</p>
          </div>
        </div>

        {/* Logo collapsed (tablet + desktop collapsed) */}
        <div className={cn(
          'hidden',
          'md:flex md:h-10 md:w-10 md:items-center md:justify-center md:rounded-lg md:bg-[#0891B2]',
          !isCollapsed && 'xl:hidden',
        )}>
          <span className="text-sm font-bold text-white">A</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {navigation.map((group, groupIndex) => (
          <div key={groupIndex} className={cn(groupIndex > 0 && 'mt-6')}>
            {/* Group title - visible on mobile + desktop expanded */}
            {group.title && (
              <h3 className={cn(
                'px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40',
                'md:hidden', // Hide on tablet
                !isCollapsed && 'xl:block', // Show on desktop expanded
              )}>
                {group.title}
              </h3>
            )}
            {/* Separator for collapsed mode */}
            {group.title && (
              <div className={cn(
                'hidden h-px bg-white/10 mx-3 mb-3',
                'md:block', // Show on tablet
                !isCollapsed && 'xl:hidden', // Hide on desktop expanded
              )} />
            )}

            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const hasSubItems = item.subItems && item.subItems.length > 0;
                const isSubMenuOpen = openSubMenus.includes(item.href) || isSubMenuActive(item);
                const isActive = pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(item.href));

                return (
                  <li key={item.href} className="relative">
                    {hasSubItems ? (
                      <>
                        {/* Parent item with submenu */}
                        <button
                          onClick={() => toggleSubMenu(item.href)}
                          className={cn(
                            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                            'md:justify-center md:px-2',
                            !isCollapsed && 'xl:justify-start xl:px-3',
                            isActive
                              ? 'bg-[#0891B2] text-white shadow-lg shadow-cyan-900/30'
                              : 'text-white/70 hover:text-white hover:bg-white/10'
                          )}
                          title={item.label}
                        >
                          <Icon className="h-5 w-5 shrink-0" />
                          <span className={cn(
                            'flex-1 text-sm font-medium text-left',
                            'md:hidden',
                            !isCollapsed && 'xl:block',
                          )}>
                            {item.label}
                          </span>
                          {/* Chevron for submenu */}
                          <ChevronDown className={cn(
                            'h-4 w-4 transition-transform',
                            'md:hidden',
                            !isCollapsed && 'xl:block',
                            isSubMenuOpen && 'rotate-180'
                          )} />
                        </button>
                        
                        {/* Submenu items - Only visible when menu is expanded */}
                        {isSubMenuOpen && (
                          <ul className={cn(
                            'mt-1 space-y-1 pl-8 animate-fade-in',
                            'md:hidden',
                            !isCollapsed && 'xl:block',
                          )}>
                            {(item.subItems ?? []).map((subItem) => {
                              const SubIcon = subItem.icon;
                              const isSubActive = pathname === subItem.href;
                              
                              return (
                                <li key={subItem.href}>
                                  <Link
                                    href={subItem.href}
                                    onClick={onCloseMobile}
                                    className={cn(
                                      'flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm',
                                      isSubActive
                                        ? 'bg-cyan-600 text-white'
                                        : 'text-white/60 hover:text-white hover:bg-white/10'
                                    )}
                                  >
                                    <SubIcon className="h-4 w-4 shrink-0" />
                                    <span>{subItem.label}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </>
                    ) : (
                      <>
                        {/* Regular item without submenu */}
                        <Link
                          href={item.href}
                          onClick={onCloseMobile}
                          className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                            'md:justify-center md:px-2',
                            !isCollapsed && 'xl:justify-start xl:px-3',
                            isActive
                              ? 'bg-[#0891B2] text-white shadow-lg shadow-cyan-900/30'
                              : 'text-white/70 hover:text-white hover:bg-white/10'
                          )}
                          title={item.label}
                        >
                          <Icon className="h-5 w-5 shrink-0" />
                          <span className={cn(
                            'flex-1 text-sm font-medium',
                            'md:hidden',
                            !isCollapsed && 'xl:block',
                          )}>
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className={cn(
                              'flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 text-[10px] font-bold',
                              'md:hidden',
                              !isCollapsed && 'xl:flex',
                            )}>
                              {item.badge}
                            </span>
                          )}
                        </Link>
                        {item.badge && (
                          <span className={cn(
                            'hidden absolute -top-1 right-1 h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[9px] font-bold text-white',
                            'md:flex',
                            !isCollapsed && 'xl:hidden',
                          )}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer - Aide & Déconnexion (expanded) */}
      <div className={cn(
        'border-t border-white/10 p-3 space-y-1',
        'md:hidden', // Hide on tablet
        !isCollapsed && 'xl:block', // Show on desktop expanded
      )}>
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 hover:bg-white/10 hover:text-white/80 transition-all">
          <HelpCircle className="h-5 w-5" />
          <span>Aide & Support</span>
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400/80 hover:bg-red-500/10 hover:text-red-400 transition-all">
          <LogOut className="h-5 w-5" />
          <span>Déconnexion</span>
        </button>
      </div>

      {/* Footer - Aide & Déconnexion (collapsed - tablet) */}
      <div className={cn(
        'hidden border-t border-white/10 p-2 space-y-1',
        'md:block', // Show on tablet
        !isCollapsed && 'xl:hidden', // Hide on desktop expanded
      )}>
        <button 
          title="Aide & Support"
          className="flex w-full justify-center rounded-xl p-3 text-white/50 hover:bg-white/10 hover:text-white/80 transition-all"
        >
          <HelpCircle className="h-5 w-5" />
        </button>
        <button 
          title="Déconnexion"
          className="flex w-full justify-center rounded-xl p-3 text-red-400/80 hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>

      {/* Version info - visible on mobile + desktop expanded */}
      <div className={cn(
        'px-4 py-3 text-center',
        'md:hidden', // Hide on tablet
        !isCollapsed && 'xl:block', // Show on desktop expanded
      )}>
        <p className="text-[10px] text-white/30">
          Admin AVI v1.0.0 - MINCOM
        </p>
      </div>

      {/* Sticky collapse button - positioned on the right edge */}
      <button
        onClick={onToggle}
        className="hidden xl:flex absolute -right-3 top-20 z-50 h-6 w-6 items-center justify-center rounded-full bg-[#0891B2] text-white shadow-lg hover:bg-[#0EA5E9] transition-colors"
        title={isCollapsed ? 'Ouvrir le menu' : 'Réduire le menu'}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>
    </aside>
  );
}
