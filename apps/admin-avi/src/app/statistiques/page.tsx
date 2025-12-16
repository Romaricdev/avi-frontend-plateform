'use client';

/**
 * Page Statistiques - Admin AVI
 * Analyse des performances de diffusion
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Users,
  Globe,
  Download,
  ArrowUpRight,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface StatCard {
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: typeof Eye;
}

const stats: StatCard[] = [
  { label: 'Vues totales', value: '45,231', change: '+12.5%', changeType: 'positive', icon: Eye },
  { label: 'Visiteurs uniques', value: '12,847', change: '+8.3%', changeType: 'positive', icon: Users },
  { label: 'Dépêches publiées', value: '156', change: '+15', changeType: 'positive', icon: Globe },
  { label: 'Taux d\'engagement', value: '4.2%', change: '-0.3%', changeType: 'negative', icon: TrendingUp },
];

const thematicStats = [
  { name: 'Politique', publications: 45, vues: 15230, engagement: '5.2%' },
  { name: 'Économie', publications: 38, vues: 12450, engagement: '4.8%' },
  { name: 'Santé', publications: 32, vues: 9870, engagement: '6.1%' },
  { name: 'Éducation', publications: 24, vues: 5680, engagement: '3.9%' },
  { name: 'Sport', publications: 17, vues: 2001, engagement: '7.2%' },
];

const topDepeches = [
  { id: 1, titre: 'Résultats du baccalauréat 2024', vues: 5621, partages: 432 },
  { id: 2, titre: 'Nouveau Centre Hospitalier de Yaoundé', vues: 2453, partages: 156 },
  { id: 3, titre: 'Réglementation exportations agricoles', vues: 1876, partages: 89 },
  { id: 4, titre: 'Programme national de reboisement', vues: 987, partages: 67 },
];

const periods = [
  { id: '7d', label: '7 jours' },
  { id: '30d', label: '30 jours' },
  { id: '90d', label: '3 mois' },
  { id: '1y', label: '1 an' },
];

export default function StatistiquesPage() {
  const { showToast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const handleExport = () => {
    showToast('Export en cours', 'info', 'Génération du rapport...');
    setTimeout(() => {
      showToast('Export terminé', 'success', 'Le rapport a été téléchargé');
    }, 2000);
  };

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Statistiques' },
      ]}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Statistiques de diffusion</h1>
          <p className="text-sm text-gray-500 mt-1">
            Analysez les performances de vos publications
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Period selector */}
          <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
            {periods.map(period => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                  selectedPeriod === period.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                {period.label}
              </button>
            ))}
          </div>
          <button onClick={handleExport} className="btn btn-secondary">
            <Download className="h-4 w-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="card p-5 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-cyan-50">
                  <Icon className="h-5 w-5 text-cyan-600" />
                </div>
                <span className={cn(
                  'flex items-center gap-1 text-xs font-medium',
                  stat.changeType === 'positive' ? 'text-emerald-600' :
                  stat.changeType === 'negative' ? 'text-red-500' : 'text-gray-500'
                )}>
                  {stat.changeType === 'positive' ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : stat.changeType === 'negative' ? (
                    <TrendingDown className="h-3 w-3" />
                  ) : null}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance par thématique */}
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Performance par thématique</h2>
              <button className="text-sm text-[#0891B2] hover:underline flex items-center gap-1">
                Voir détails
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Thématique</th>
                    <th className="text-right">Publications</th>
                    <th className="text-right">Vues</th>
                    <th className="text-right">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {thematicStats.map((theme, index) => (
                    <tr key={theme.name} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                      <td>
                        <span className="font-medium text-gray-900">{theme.name}</span>
                      </td>
                      <td className="text-right text-gray-700">{theme.publications}</td>
                      <td className="text-right text-gray-700">{theme.vues.toLocaleString()}</td>
                      <td className="text-right">
                        <span className={cn(
                          'text-sm font-medium',
                          parseFloat(theme.engagement) >= 5 ? 'text-emerald-600' : 'text-gray-600'
                        )}>
                          {theme.engagement}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart placeholder */}
          <div className="card p-6 mt-6">
            <h2 className="font-semibold text-gray-900 mb-4">Évolution des publications</h2>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Graphique de tendances</p>
                <p className="text-xs text-gray-400 mt-1">Disponible après intégration backend</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top dépêches */}
        <div>
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Dépêches les plus vues</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {topDepeches.map((depeche, index) => (
                <div
                  key={depeche.id}
                  className="px-5 py-4 hover:bg-gray-50 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-sm font-bold text-cyan-600 shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">{depeche.titre}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {depeche.vues.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {depeche.partages}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 text-center">
              <button className="text-sm text-[#0891B2] hover:underline">
                Voir toutes les dépêches
              </button>
            </div>
          </div>

          {/* Quick insight */}
          <div className="card p-5 mt-6 bg-gradient-to-br from-cyan-50 to-emerald-50 border-cyan-200">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-5 w-5 text-cyan-600" />
              <h3 className="font-semibold text-gray-900">Insight du jour</h3>
            </div>
            <p className="text-sm text-gray-700">
              Les dépêches sur la <strong>Santé</strong> ont le meilleur taux d'engagement ce mois-ci avec <strong>6.1%</strong>.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Considérez augmenter la fréquence de publication sur cette thématique.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
