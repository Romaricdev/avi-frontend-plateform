'use client';

/**
 * Sidebar — Navigation principale PCAVI
 * Design institutionnel moderne avec gradient et accent dore
 * Supporte le mode collapse (icones seulement)
 */

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  GitBranch,
  MessageSquare,
  FolderTree,
  Users,
  Library,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  LogOut,
  HelpCircle,
  // PanelLeftClose,
  // PanelLeft,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@avi/ui';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  children?: { label: string; href: string; badge?: number }[];
}

const navigation: NavItem[] = [
  {
    label: 'Tableau de bord',
    href: '/',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'Depeches',
    href: '/depeches',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    label: 'Rediger',
    href: '/rediger',
    icon: <PenSquare className="h-5 w-5" />,
    children: [
      { label: 'Nouvelle depeche', href: '/rediger' },
      { label: 'Importer', href: '/rediger/importer' },
    ],
  },
  {
    label: 'Workflow',
    href: '/workflow',
    icon: <GitBranch className="h-5 w-5" />,
    badge: 8,
    children: [
      { label: 'Vue generale', href: '/workflow' },
      { label: 'Timeline', href: '/workflow/timeline' },
      { label: 'Historique', href: '/workflow/historique' },
    ],
  },
  {
    label: 'Messagerie',
    href: '/messagerie',
    icon: <MessageSquare className="h-5 w-5" />,
    badge: 2,
    children: [
      { label: 'Conversations', href: '/messagerie' },
      { label: 'Groupes', href: '/messagerie/groupes' },
      { label: 'Appels', href: '/messagerie/appels' },
    ],
  },
  {
    label: 'Entites',
    href: '/entites',
    icon: <FolderTree className="h-5 w-5" />,
  },
  {
    label: 'Utilisateurs',
    href: '/utilisateurs',
    icon: <Users className="h-5 w-5" />,
    children: [
      { label: 'Liste', href: '/utilisateurs' },
      { label: 'Creer', href: '/utilisateurs/creer' },
      { label: 'Roles', href: '/utilisateurs/roles' },
    ],
  },
  {
    label: 'Librairie',
    href: '/librairie',
    icon: <Library className="h-5 w-5" />,
  },
  {
    label: 'Statistiques',
    href: '/statistiques',
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    label: 'Parametres',
    href: '/parametres',
    icon: <Settings className="h-5 w-5" />,
  },
];

export function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    if (isCollapsed) return; // Don't expand in collapsed mode
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full flex flex-col transition-all duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2A47] via-[#1E3A5F] to-[#0F2A47]" />
        
        {/* Gold accent line on the right */}
        <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4A437] via-[#E8C068] to-[#D4A437] opacity-60" />

        {/* Content */}
        <div className="relative flex flex-col h-full">
          {/* Header Sidebar */}
          <div className={cn(
            'flex items-center border-b border-white/10',
            isCollapsed ? 'h-16 justify-center px-2' : 'h-16 justify-between px-4'
          )}>
            {/* Logo inversé en blanc - centré horizontalement */}
            <div className={cn(
              'flex items-center justify-center',
              isCollapsed ? 'w-full h-12' : 'flex-1'
            )}>
              <Image
                src="/images/logo-pcavi.png"
                alt="PCAVI Logo"
                width={140}
                height={40}
                className={cn(
                  'object-contain brightness-0 invert',
                  isCollapsed ? 'h-12 w-auto' : 'h-auto w-52'
                )}
                priority
              />
            </div>
            {!isCollapsed && (
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors lg:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-2 py-4 scrollbar-thin">
            <ul className="space-y-1">
              {navigation.map((item) => (
                <li key={item.label}>
                  {item.children && !isCollapsed ? (
                    <div>
                      <button
                        onClick={() => toggleExpanded(item.label)}
                        className={cn(
                          'group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                          isActive(item.href)
                            ? 'bg-white/15 text-white shadow-sm'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className={cn(
                            'transition-colors',
                            isActive(item.href) ? 'text-[#D4A437]' : 'text-white/50 group-hover:text-white/70'
                          )}>
                            {item.icon}
                          </span>
                          {item.label}
                        </span>
                        <div className="flex items-center gap-2">
                          {item.badge && (
                            <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#D4A437] px-1.5 text-[10px] font-bold text-[#0F2A47]">
                              {item.badge}
                            </span>
                          )}
                          <span className={cn(
                            'transition-transform',
                            expandedItems.includes(item.label) && 'rotate-180'
                          )}>
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </div>
                      </button>
                      
                      {/* Submenu with animation */}
                      <div className={cn(
                        'overflow-hidden transition-all duration-200',
                        expandedItems.includes(item.label) 
                          ? 'max-h-96 opacity-100' 
                          : 'max-h-0 opacity-0'
                      )}>
                        <ul className="ml-4 mt-1 space-y-0.5 border-l-2 border-white/10 pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className={cn(
                                  'flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-all',
                                  pathname === child.href
                                    ? 'bg-[#2273BB]/40 text-white font-medium'
                                    : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                                )}
                              >
                                <span>{child.label}</span>
                                {child.badge && (
                                  <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-white">
                                    {child.badge}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      title={isCollapsed ? item.label : undefined}
                      className={cn(
                        'group flex items-center rounded-xl text-sm font-medium transition-all',
                        isCollapsed ? 'justify-center p-3' : 'justify-between px-3 py-2.5',
                        isActive(item.href)
                          ? 'bg-white/15 text-white shadow-sm'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      )}
                    >
                      <span className={cn('flex items-center', !isCollapsed && 'gap-3')}>
                        <span className={cn(
                          'transition-colors relative',
                          isActive(item.href) ? 'text-[#D4A437]' : 'text-white/50 group-hover:text-white/70'
                        )}>
                          {item.icon}
                          {/* Badge on icon when collapsed */}
                          {isCollapsed && item.badge && (
                            <span className="absolute -top-2 -right-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#D4A437] px-1 text-[9px] font-bold text-[#0F2A47]">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        {!isCollapsed && item.label}
                      </span>
                      {!isCollapsed && item.badge && (
                        <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#D4A437] px-1.5 text-[10px] font-bold text-[#0F2A47]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          {!isCollapsed && (
            <div className="border-t border-white/10 p-3 space-y-1">
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 hover:bg-white/10 hover:text-white/80 transition-all">
                <HelpCircle className="h-5 w-5" />
                <span>Aide & Support</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400/80 hover:bg-red-500/10 hover:text-red-400 transition-all">
                <LogOut className="h-5 w-5" />
                <span>Deconnexion</span>
              </button>
            </div>
          )}

          {/* Collapsed footer icons */}
          {isCollapsed && (
            <div className="border-t border-white/10 p-2 space-y-1">
              <button 
                title="Aide & Support"
                className="flex w-full justify-center rounded-xl p-3 text-white/50 hover:bg-white/10 hover:text-white/80 transition-all"
              >
                <HelpCircle className="h-5 w-5" />
              </button>
              <button 
                title="Deconnexion"
                className="flex w-full justify-center rounded-xl p-3 text-red-400/80 hover:bg-red-500/10 hover:text-red-400 transition-all"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Version info */}
          {!isCollapsed && (
            <div className="px-4 py-3 text-center">
              <p className="text-[10px] text-white/30">
                PCAVI v1.0.0 - MINCOM
              </p>
            </div>
          )}
        </div>

        {/* Sticky collapse button */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex absolute -right-3 top-20 z-50 h-6 w-6 items-center justify-center rounded-full bg-[#D4A437] text-[#0F2A47] shadow-lg hover:bg-[#E8C068] transition-colors"
          title={isCollapsed ? 'Ouvrir le menu' : 'Reduire le menu'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </aside>
    </>
  );
}
