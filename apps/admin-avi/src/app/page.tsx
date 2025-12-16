'use client';

/**
 * Tableau de bord Admin AVI
 * Vue d'ensemble de la diffusion
 * KPI, activité récente, actions rapides
 */

import { MainLayout } from '@/components/layout';
import Link from 'next/link';
import {
  Globe,
  Calendar,
  Archive,
  Users,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Send,
  Settings2,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@avi/ui';

// KPI Data
const kpis = [
  {
    id: 'published',
    label: 'Dépêches publiées',
    value: '156',
    change: '+12%',
    changeType: 'positive',
    icon: Globe,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    href: '/depeches/publiees',
  },
  {
    id: 'scheduled',
    label: 'Planifiées',
    value: '8',
    change: '3 pour demain',
    changeType: 'neutral',
    icon: Calendar,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    href: '/depeches/planifiees',
  },
  {
    id: 'archived',
    label: 'Archivées',
    value: '423',
    change: 'Ce mois',
    changeType: 'neutral',
    icon: Archive,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    href: '/depeches/archivees',
  },
  {
    id: 'subscribers',
    label: 'Abonnés actifs',
    value: '2,847',
    change: '+5.2%',
    changeType: 'positive',
    icon: Users,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    href: '/audiences',
  },
];

// Recent activity
const recentActivity = [
  {
    id: 1,
    type: 'published',
    title: 'Communiqué sur la politique agricole 2024',
    action: 'Publiée',
    time: 'Il y a 15 min',
    user: 'Marie Dupont',
  },
  {
    id: 2,
    type: 'scheduled',
    title: 'Discours du Ministre - Conférence de presse',
    action: 'Planifiée pour le 15/12',
    time: 'Il y a 1h',
    user: 'Jean Martin',
  },
  {
    id: 3,
    type: 'published',
    title: 'Note sur les réformes éducatives',
    action: 'Publiée',
    time: 'Il y a 2h',
    user: 'Marie Dupont',
  },
  {
    id: 4,
    type: 'archived',
    title: 'Bilan économique Q3 2024',
    action: 'Archivée',
    time: 'Il y a 3h',
    user: 'Paul Essomba',
  },
  {
    id: 5,
    type: 'validated',
    title: 'Nouvelle dépêche santé disponible',
    action: '5 nouvelles dépêches validées',
    time: 'Il y a 4h',
    user: 'Système',
  },
];

const activityConfig = {
  published: { icon: Globe, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  scheduled: { icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
  archived: { icon: Archive, color: 'text-gray-600', bg: 'bg-gray-100' },
  validated: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
};

// Quick actions
const quickActions = [
  {
    label: 'Dépêches validées',
    description: 'Voir les dépêches prêtes à publier',
    href: '/depeches/validees',
    icon: FileText,
    badge: '12',
  },
  {
    label: 'Nouvelle publication',
    description: 'Publier une ou plusieurs dépêches',
    href: '/publication',
    icon: Send,
  },
  {
    label: 'Règles de diffusion',
    description: 'Gérer les publications automatiques',
    href: '/regles',
    icon: Settings2,
  },
  {
    label: 'Statistiques',
    description: 'Analyser les performances',
    href: '/statistiques',
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <MainLayout
      breadcrumb={[{ label: 'Tableau de bord' }]}
    >
      {/* Welcome message */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Bonjour, Marie 👋</h1>
        <p className="text-sm md:text-base text-gray-600 mt-1">
          <span className="hidden sm:inline">Voici un aperçu de la diffusion. </span>
          <span className="text-emerald-600 font-medium">12 dépêches</span> prêtes à publier.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-4 mb-6 md:mb-8">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.id}
              href={kpi.href}
              className="card kpi-card p-3 md:p-5 hover:shadow-md transition-all group animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className={cn('p-2 md:p-2.5 rounded-xl', kpi.bgColor)}>
                  <Icon className={cn('h-4 w-4 md:h-5 md:w-5', kpi.color)} />
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
              </div>
              <div className="mt-2 md:mt-4">
                <p className="text-lg md:text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-xs md:text-sm text-gray-500 mt-0.5 truncate">{kpi.label}</p>
              </div>
              <div className="mt-2 md:mt-3 pt-2 md:pt-3 border-t border-gray-100">
                <span className={cn(
                  'text-[10px] md:text-xs font-medium',
                  kpi.changeType === 'positive' ? 'text-emerald-600' : 'text-gray-500'
                )}>
                  {kpi.change}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-4 md:px-5 py-3 md:py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900 text-sm md:text-base">Activité récente</h2>
              <Link href="/statistiques" className="text-xs md:text-sm text-[#0891B2] hover:underline flex items-center gap-1">
                Voir tout
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentActivity.slice(0, 4).map((activity, index) => {
                const config = activityConfig[activity.type as keyof typeof activityConfig];
                const Icon = config.icon;
                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 md:gap-4 px-4 md:px-5 py-3 md:py-4 hover:bg-gray-50/50 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className={cn('p-1.5 md:p-2 rounded-lg shrink-0', config.bg)}>
                      <Icon className={cn('h-3.5 w-3.5 md:h-4 md:w-4', config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                      <p className="text-[10px] md:text-xs text-gray-500 mt-0.5 truncate">
                        {activity.action} <span className="hidden sm:inline">• par {activity.user}</span>
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1 text-xs text-gray-400 shrink-0">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3 md:space-y-4">
          <h2 className="font-semibold text-gray-900 text-sm md:text-base">Actions rapides</h2>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 md:gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="card p-3 md:p-4 flex flex-col lg:flex-row items-start lg:items-center gap-2 md:gap-4 hover:shadow-md hover:border-[#0891B2]/30 transition-all group animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="p-2 md:p-2.5 rounded-xl bg-gray-100 group-hover:bg-[#0891B2]/10 transition-colors">
                    <Icon className="h-4 w-4 md:h-5 md:w-5 text-gray-600 group-hover:text-[#0891B2] transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <p className="text-xs md:text-sm font-medium text-gray-900 truncate">{action.label}</p>
                      {action.badge && (
                        <span className="px-1.5 py-0.5 text-[9px] md:text-[10px] font-bold rounded-full bg-[#0891B2] text-white">
                          {action.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] md:text-xs text-gray-500 mt-0.5 hidden lg:block">{action.description}</p>
                  </div>
                  <ArrowUpRight className="hidden lg:block h-4 w-4 text-gray-300 group-hover:text-[#0891B2] transition-colors shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* Performance Summary - hidden on mobile */}
          <div className="hidden md:block card p-4 md:p-5 mt-4 md:mt-6 bg-gradient-to-br from-[#0891B2]/5 to-[#22D3EE]/5 border-[#0891B2]/20">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-[#0891B2]" />
              <h3 className="font-semibold text-gray-900 text-sm md:text-base">Performance</h3>
            </div>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-gray-600">Vues</span>
                <span className="text-xs md:text-sm font-semibold text-gray-900">12,453</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-gray-600">Engagement</span>
                <span className="text-xs md:text-sm font-semibold text-emerald-600">+8.3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-gray-600">Partages</span>
                <span className="text-xs md:text-sm font-semibold text-gray-900">847</span>
              </div>
            </div>
            <Link
              href="/statistiques"
              className="mt-3 md:mt-4 flex items-center justify-center gap-1 text-xs md:text-sm text-[#0891B2] font-medium hover:underline"
            >
              Statistiques détaillées
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
