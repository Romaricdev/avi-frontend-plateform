'use client';

/**
 * Page Historique des Publications - Admin AVI
 * Traçabilité complète de toutes les publications effectuées
 * - Une publication = action groupée sur N dépêches
 * - Métriques et statuts
 */

import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import Link from 'next/link';
import {
  Search,
  Filter,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Download,
  Clock,
  TrendingUp,
  Globe,
  Zap,
  Crown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  FileText,
  BarChart3,
  Send,
  ArrowUpDown,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface Publication {
  id: string;
  datePublication: string;
  heurePublication: string;
  typePublication: 'immediate' | 'scheduled';
  nbDepeches: number;
  depeches: { id: number; titre: string }[];
  audiences: string[];
  statut: 'success' | 'partial' | 'failed';
  publieePar: string;
  metriques: {
    vues: number;
    clics: number;
    partages: number;
    tauxEngagement: number;
  };
  erreurs?: string[];
}

// Mock data
const mockPublications: Publication[] = [
  {
    id: 'PUB-2024-001',
    datePublication: '2024-12-13',
    heurePublication: '08:30',
    typePublication: 'immediate',
    nbDepeches: 5,
    depeches: [
      { id: 1, titre: 'Communiqué politique agricole' },
      { id: 2, titre: 'Discours Conférence numérique' },
      { id: 3, titre: 'Bilan vaccination COVID' },
      { id: 4, titre: 'Réformes système éducatif' },
      { id: 5, titre: 'Infrastructures prioritaires 2025' },
    ],
    audiences: ['public', 'subscribers'],
    statut: 'success',
    publieePar: 'Marie Dupont',
    metriques: {
      vues: 12453,
      clics: 847,
      partages: 234,
      tauxEngagement: 8.3,
    },
  },
  {
    id: 'PUB-2024-002',
    datePublication: '2024-12-12',
    heurePublication: '14:15',
    typePublication: 'scheduled',
    nbDepeches: 3,
    depeches: [
      { id: 6, titre: 'Préparation CAN 2025' },
      { id: 7, titre: 'Finances publiques Q4' },
      { id: 8, titre: 'Programme reboisement' },
    ],
    audiences: ['public'],
    statut: 'success',
    publieePar: 'Jean Martin',
    metriques: {
      vues: 8924,
      clics: 523,
      partages: 147,
      tauxEngagement: 7.1,
    },
  },
  {
    id: 'PUB-2024-003',
    datePublication: '2024-12-12',
    heurePublication: '09:00',
    typePublication: 'immediate',
    nbDepeches: 7,
    depeches: [
      { id: 9, titre: 'Décret commerce extérieur' },
      { id: 10, titre: 'Concours écoles formation' },
      { id: 11, titre: 'Politique culturelle' },
      { id: 12, titre: 'Mesures sociales' },
      { id: 13, titre: 'Bilan agricole 2024' },
      { id: 14, titre: 'Renforcement santé' },
      { id: 15, titre: 'Journée nationale' },
    ],
    audiences: ['public', 'subscribers', 'premium'],
    statut: 'partial',
    publieePar: 'Marie Dupont',
    metriques: {
      vues: 15782,
      clics: 1247,
      partages: 389,
      tauxEngagement: 10.2,
    },
    erreurs: ['2 dépêches non publiées pour audience Premium (erreur serveur)'],
  },
  {
    id: 'PUB-2024-004',
    datePublication: '2024-12-11',
    heurePublication: '16:45',
    typePublication: 'immediate',
    nbDepeches: 2,
    depeches: [
      { id: 16, titre: 'Normes environnementales' },
      { id: 17, titre: 'Routes nationales' },
    ],
    audiences: ['public', 'vip'],
    statut: 'success',
    publieePar: 'Paul Essomba',
    metriques: {
      vues: 5643,
      clics: 342,
      partages: 89,
      tauxEngagement: 6.8,
    },
  },
  {
    id: 'PUB-2024-005',
    datePublication: '2024-12-11',
    heurePublication: '10:30',
    typePublication: 'scheduled',
    nbDepeches: 4,
    depeches: [
      { id: 18, titre: 'Examens nationaux 2024' },
      { id: 19, titre: 'Tourisme national' },
      { id: 20, titre: 'Chômage jeunes' },
      { id: 21, titre: 'Coopération internationale' },
    ],
    audiences: ['public', 'subscribers'],
    statut: 'failed',
    publieePar: 'Jean Martin',
    metriques: {
      vues: 0,
      clics: 0,
      partages: 0,
      tauxEngagement: 0,
    },
    erreurs: ['Erreur système : connexion API interrompue', 'Aucune dépêche n\'a été publiée'],
  },
  {
    id: 'PUB-2024-006',
    datePublication: '2024-12-10',
    heurePublication: '08:00',
    typePublication: 'immediate',
    nbDepeches: 6,
    depeches: [
      { id: 22, titre: 'Sécurité alimentaire' },
      { id: 23, titre: 'Festival culture' },
      { id: 24, titre: 'Électrification rurale' },
      { id: 25, titre: 'Logement social' },
      { id: 1, titre: 'Politique agricole' },
      { id: 2, titre: 'Discours numérique' },
    ],
    audiences: ['public'],
    statut: 'success',
    publieePar: 'Marie Dupont',
    metriques: {
      vues: 18234,
      clics: 1532,
      partages: 456,
      tauxEngagement: 11.4,
    },
  },
];

const audienceConfig: Record<string, { label: string; icon: typeof Users; color: string }> = {
  public: { label: 'Public', icon: Globe, color: 'text-cyan-600' },
  subscribers: { label: 'Abonnés', icon: Users, color: 'text-emerald-600' },
  premium: { label: 'Premium', icon: Zap, color: 'text-amber-600' },
  vip: { label: 'VIP', icon: Crown, color: 'text-purple-600' },
};

const statutConfig = {
  success: { label: 'Réussie', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle },
  partial: { label: 'Partielle', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertTriangle },
  failed: { label: 'Échouée', color: 'text-red-600', bg: 'bg-red-50', icon: XCircle },
};

const ITEMS_PER_PAGE = 10;

export default function HistoriquePublicationsPage() {
  const { showToast } = useToast();

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatut, setFilterStatut] = useState<'all' | 'success' | 'partial' | 'failed'>('all');
  const [filterType, setFilterType] = useState<'all' | 'immediate' | 'scheduled'>('all');
  const [filterPeriod, setFilterPeriod] = useState('all');

  // Pagination & sorting
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'date' | 'depeches' | 'engagement'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Detail modal
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);

  // Filtered data
  const filteredPublications = useMemo(() => {
    const result = mockPublications.filter(p => {
      const matchesSearch = p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.publieePar.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.depeches.some(d => d.titre.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatut = filterStatut === 'all' || p.statut === filterStatut;
      const matchesType = filterType === 'all' || p.typePublication === filterType;

      // Filter by period
      if (filterPeriod !== 'all') {
        const pubDate = new Date(p.datePublication);
        const now = new Date();
        const diffDays = Math.ceil((now.getTime() - pubDate.getTime()) / (1000 * 60 * 60 * 24));

        if (filterPeriod === 'today' && diffDays > 1) return false;
        if (filterPeriod === 'week' && diffDays > 7) return false;
        if (filterPeriod === 'month' && diffDays > 30) return false;
      }

      return matchesSearch && matchesStatut && matchesType;
    });

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'depeches') {
        comparison = a.nbDepeches - b.nbDepeches;
      } else if (sortBy === 'engagement') {
        comparison = a.metriques.tauxEngagement - b.metriques.tauxEngagement;
      } else {
        comparison = new Date(a.datePublication + ' ' + a.heurePublication).getTime() - 
                     new Date(b.datePublication + ' ' + b.heurePublication).getTime();
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, filterStatut, filterType, filterPeriod, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredPublications.length / ITEMS_PER_PAGE);
  const paginatedPublications = filteredPublications.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handlers
  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterStatut('all');
    setFilterType('all');
    setFilterPeriod('all');
    setCurrentPage(1);
  };

  const handleExport = () => {
    showToast('Export', 'info', `Export de ${filteredPublications.length} publications en cours...`);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short',
      year: 'numeric'
    });
  };

  // Stats
  const stats = {
    total: mockPublications.length,
    success: mockPublications.filter(p => p.statut === 'success').length,
    partial: mockPublications.filter(p => p.statut === 'partial').length,
    failed: mockPublications.filter(p => p.statut === 'failed').length,
    totalDepeches: mockPublications.reduce((acc, p) => acc + p.nbDepeches, 0),
    avgEngagement: (mockPublications.reduce((acc, p) => acc + p.metriques.tauxEngagement, 0) / mockPublications.length).toFixed(1),
  };

  const activeFiltersCount = [
    filterStatut !== 'all',
    filterType !== 'all',
    filterPeriod !== 'all',
  ].filter(Boolean).length;

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Publication', href: '/publication' },
        { label: 'Historique' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Historique des publications</h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredPublications.length} publication(s) • Traçabilité complète
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/publication" className="btn btn-primary">
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Nouvelle publication</span>
          </Link>
          <button
            onClick={() => showToast('Actualisation', 'info', 'Liste actualisée')}
            className="btn btn-secondary"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button onClick={handleExport} className="btn btn-secondary hidden sm:flex">
            <Download className="h-4 w-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gray-100">
              <BarChart3 className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Publications totales</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-50">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.success}</p>
              <p className="text-xs text-gray-500">Réussies</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-50">
              <FileText className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.totalDepeches}</p>
              <p className="text-xs text-gray-500">Dépêches publiées</p>
            </div>
          </div>
        </div>
        <div className="card p-4 bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-100">
              <TrendingUp className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-900">{stats.avgEngagement}%</p>
              <p className="text-xs text-cyan-700">Engagement moyen</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="card p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              placeholder="Rechercher par ID, auteur ou dépêche..."
              className="input pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'btn shrink-0',
              showFilters ? 'btn-primary' : 'btn-secondary'
            )}
          >
            <Filter className="h-4 w-4" />
            Filtres
            {activeFiltersCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 grid gap-4 sm:grid-cols-2 md:grid-cols-4 animate-fade-in">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Statut</label>
              <select
                value={filterStatut}
                onChange={(e) => { setFilterStatut(e.target.value as any); setCurrentPage(1); }}
                className="input text-sm"
              >
                <option value="all">Tous</option>
                <option value="success">Réussies</option>
                <option value="partial">Partielles</option>
                <option value="failed">Échouées</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Type</label>
              <select
                value={filterType}
                onChange={(e) => { setFilterType(e.target.value as any); setCurrentPage(1); }}
                className="input text-sm"
              >
                <option value="all">Tous</option>
                <option value="immediate">Immédiat</option>
                <option value="scheduled">Planifié</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Période</label>
              <select
                value={filterPeriod}
                onChange={(e) => { setFilterPeriod(e.target.value); setCurrentPage(1); }}
                className="input text-sm"
              >
                <option value="all">Toutes</option>
                <option value="today">Aujourd'hui</option>
                <option value="week">Cette semaine</option>
                <option value="month">Ce mois</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={resetFilters} className="btn btn-ghost text-sm w-full">
                Réinitialiser
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                  ID
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Date/Heure
                    {sortBy === 'date' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('depeches')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Dépêches
                    {sortBy === 'depeches' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                  Audiences
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                  Statut
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('engagement')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Engagement
                    {sortBy === 'engagement' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedPublications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <BarChart3 className="h-16 w-16 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">Aucune publication trouvée</p>
                    <p className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche</p>
                    <button onClick={resetFilters} className="mt-4 btn btn-secondary">
                      Réinitialiser les filtres
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedPublications.map((pub) => {
                  const statutInfo = statutConfig[pub.statut];
                  const StatutIcon = statutInfo.icon;
                  
                  return (
                    <tr
                      key={pub.id}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-4 py-3">
                        <span className="text-sm font-mono font-semibold text-cyan-600">{pub.id}</span>
                        <p className="text-xs text-gray-400 mt-0.5">Par {pub.publieePar}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-900">{formatDate(pub.datePublication)}</p>
                            <p className="text-xs text-gray-500">{pub.heurePublication}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-semibold text-gray-900">{pub.nbDepeches}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {pub.typePublication === 'immediate' ? 'Immédiat' : 'Planifié'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {pub.audiences.map(audienceId => {
                            const audience = audienceConfig[audienceId];
                            const Icon = audience.icon;
                            return (
                              <span key={audienceId} className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                                <Icon className={cn('h-3 w-3', audience.color)} />
                                {audience.label}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium', statutInfo.bg, statutInfo.color)}>
                          <StatutIcon className="h-3 w-3" />
                          {statutInfo.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Eye className="h-3 w-3 text-gray-400" />
                            <span className="text-sm text-gray-900">{pub.metriques.vues.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-3 w-3 text-emerald-500" />
                            <span className="text-sm font-semibold text-emerald-600">{pub.metriques.tauxEngagement}%</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setSelectedPublication(pub)}
                          className="btn btn-ghost btn-sm"
                        >
                          <Eye className="h-4 w-4" />
                          Détails
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-gray-50">
          {paginatedPublications.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <BarChart3 className="h-16 w-16 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aucune publication trouvée</p>
              <button onClick={resetFilters} className="mt-4 btn btn-secondary">
                Réinitialiser
              </button>
            </div>
          ) : (
            paginatedPublications.map((pub) => {
              const statutInfo = statutConfig[pub.statut];
              const StatutIcon = statutInfo.icon;
              
              return (
                <div key={pub.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-sm font-mono font-semibold text-cyan-600">{pub.id}</span>
                      <p className="text-xs text-gray-500 mt-0.5">{formatDate(pub.datePublication)} • {pub.heurePublication}</p>
                    </div>
                    <span className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium', statutInfo.bg, statutInfo.color)}>
                      <StatutIcon className="h-3 w-3" />
                      {statutInfo.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="font-semibold">{pub.nbDepeches}</span> dépêches
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4 text-emerald-500" />
                      <span className="font-semibold text-emerald-600">{pub.metriques.tauxEngagement}%</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedPublication(pub)}
                    className="btn btn-ghost btn-sm w-full"
                  >
                    <Eye className="h-4 w-4" />
                    Voir les détails
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <div className="text-sm text-gray-600">
              {filteredPublications.length} résultat(s) • Page {currentPage} sur {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="btn btn-ghost btn-sm"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      'btn btn-sm hidden sm:flex',
                      currentPage === page ? 'btn-primary' : 'btn-ghost'
                    )}
                  >
                    {page}
                  </button>
                );
              })}
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="btn btn-ghost btn-sm"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedPublication && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setSelectedPublication(null)} />
          <div className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl z-50 bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-cyan-50 to-blue-50 border-b border-cyan-100 p-6 z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedPublication.id}</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Publiée le {formatDate(selectedPublication.datePublication)} à {selectedPublication.heurePublication} par {selectedPublication.publieePar}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedPublication(null)}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-white"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Statut */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Statut</h3>
                  <div className="flex items-center gap-3">
                    {(() => {
                      const info = statutConfig[selectedPublication.statut];
                      const Icon = info.icon;
                      return (
                        <span className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium', info.bg, info.color)}>
                          <Icon className="h-5 w-5" />
                          {info.label}
                        </span>
                      );
                    })()}
                    <span className="text-sm text-gray-500">
                      Type : {selectedPublication.typePublication === 'immediate' ? 'Publication immédiate' : 'Publication planifiée'}
                    </span>
                  </div>
                  {selectedPublication.erreurs && selectedPublication.erreurs.length > 0 && (
                    <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200">
                      <p className="text-xs font-semibold text-red-900 mb-1">Erreurs détectées :</p>
                      {selectedPublication.erreurs.map((err, i) => (
                        <p key={i} className="text-xs text-red-700">• {err}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Métriques */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Métriques de performance</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="card p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Eye className="h-4 w-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Vues</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedPublication.metriques.vues.toLocaleString()}</p>
                    </div>
                    <div className="card p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Clics</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedPublication.metriques.clics.toLocaleString()}</p>
                    </div>
                    <div className="card p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Send className="h-4 w-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Partages</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedPublication.metriques.partages.toLocaleString()}</p>
                    </div>
                    <div className="card p-3 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                        <span className="text-xs text-emerald-700">Engagement</span>
                      </div>
                      <p className="text-lg font-bold text-emerald-900">{selectedPublication.metriques.tauxEngagement}%</p>
                    </div>
                  </div>
                </div>

                {/* Audiences */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Audiences ciblées</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPublication.audiences.map(audienceId => {
                      const audience = audienceConfig[audienceId];
                      const Icon = audience.icon;
                      return (
                        <span key={audienceId} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-sm font-medium text-gray-700">
                          <Icon className={cn('h-4 w-4', audience.color)} />
                          {audience.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Dépêches */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    Dépêches publiées ({selectedPublication.nbDepeches})
                  </h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {selectedPublication.depeches.map((depeche, index) => (
                      <div key={depeche.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-white text-xs font-semibold text-gray-600">
                          {index + 1}
                        </span>
                        <p className="flex-1 text-sm text-gray-900">{depeche.titre}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
}

