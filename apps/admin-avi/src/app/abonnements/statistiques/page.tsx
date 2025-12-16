'use client';

/**
 * Page Statistiques Abonnements - Admin AVI
 * Métriques et performances des abonnements
 */

import { MainLayout } from '@/components/layout';
import { TrendingUp, Users, DollarSign, ArrowUp, ArrowDown, Download, RefreshCw } from 'lucide-react';
import { cn } from '@avi/ui';

export default function StatistiquesAbonnementsPage() {
  const stats = [
    { label: 'Abonnés actifs', value: '1,713', change: '+12%', positive: true, icon: Users, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Revenus mensuels', value: '8.5M FCFA', change: '+8%', positive: true, icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
    { label: 'Taux de rétention', value: '94%', change: '+2%', positive: true, icon: TrendingUp, color: 'bg-cyan-50 text-cyan-600' },
    { label: 'Désabonnements', value: '23', change: '-15%', positive: true, icon: ArrowDown, color: 'bg-red-50 text-red-600' },
  ];

  const monthlyData = [
    { month: 'Jan', subscribers: 1200, revenue: 6.2 },
    { month: 'Fév', subscribers: 1350, revenue: 6.8 },
    { month: 'Mar', subscribers: 1400, revenue: 7.1 },
    { month: 'Avr', subscribers: 1450, revenue: 7.4 },
    { month: 'Mai', subscribers: 1520, revenue: 7.8 },
    { month: 'Juin', subscribers: 1580, revenue: 8.0 },
    { month: 'Juil', subscribers: 1620, revenue: 8.2 },
    { month: 'Août', subscribers: 1650, revenue: 8.3 },
    { month: 'Sep', subscribers: 1680, revenue: 8.4 },
    { month: 'Oct', subscribers: 1700, revenue: 8.5 },
    { month: 'Nov', subscribers: 1713, revenue: 8.5 },
    { month: 'Déc', subscribers: null, revenue: null },
  ];

  const planDistribution = [
    { plan: 'Standard', count: 1234, percentage: 72, color: 'bg-cyan-500' },
    { plan: 'Premium', count: 456, percentage: 27, color: 'bg-amber-500' },
    { plan: 'VIP', count: 23, percentage: 1, color: 'bg-purple-500' },
  ];

  return (
    <MainLayout breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Abonnements' }, { label: 'Statistiques' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Statistiques abonnements</h1>
          <p className="text-sm text-gray-500 mt-1">Performances et métriques des abonnements</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-secondary"><RefreshCw className="h-4 w-4" /></button>
          <button className="btn btn-secondary"><Download className="h-4 w-4" /> Exporter</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={cn('p-2 rounded-lg', stat.color)}><Icon className="h-5 w-5" /></div>
                <span className={cn('flex items-center gap-1 text-sm font-medium', stat.positive ? 'text-emerald-600' : 'text-red-600')}>
                  {stat.positive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Monthly chart placeholder */}
        <div className="lg:col-span-2 card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Évolution mensuelle</h3>
          <div className="h-64 flex items-end gap-2">
            {monthlyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className={cn('w-full rounded-t-sm transition-all', d.subscribers ? 'bg-gradient-to-t from-cyan-500 to-cyan-400' : 'bg-gray-200')} style={{ height: d.subscribers ? `${(d.subscribers / 1800) * 100}%` : '10%' }} />
                <span className="text-[10px] text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-cyan-500" /><span className="text-gray-600">Abonnés</span></div>
          </div>
        </div>

        {/* Plan distribution */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Répartition par plan</h3>
          <div className="space-y-4">
            {planDistribution.map((p, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{p.plan}</span>
                  <span className="text-sm text-gray-500">{p.count} ({p.percentage}%)</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div className={cn('h-full rounded-full', p.color)} style={{ width: `${p.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">Revenus totaux (2024)</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">98.5M FCFA</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

