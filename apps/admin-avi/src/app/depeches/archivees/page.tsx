'use client';

/**
 * Page Dépêches Archivées - Admin AVI (Optimisée)
 * Historique complet avec gestion avancée
 * - Pagination, filtres, sélection multiple
 * - Statistiques et export
 * - Restauration groupée
 */

import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Search,
  Archive,
  Clock,
  Eye,
  MoreHorizontal,
  Building2,
  RotateCcw,
  Trash2,
  Download,
  Filter,
  CheckSquare,
  Square,
  Minus,
  X,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ArrowUpDown,
  FileText,
  AlertTriangle,
  CalendarRange,
  Tag,
  TrendingDown,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface DepecheArchivee {
  id: number;
  titre: string;
  thematique: string;
  categorie: string;
  entite: string;
  dateArchivage: string;
  datePublication: string;
  archivePar: string;
  raison: 'Obsolète' | 'Remplacé' | 'Expiré' | 'Erreur' | 'Demande';
  dureePublication: number; // Jours entre publication et archivage
}

// Mock data étendu
const mockArchivees: DepecheArchivee[] = [
  {
    id: 1,
    titre: 'Communiqué sur les mesures COVID-19 - Phase 3',
    thematique: 'Santé',
    categorie: 'Communiqué',
    entite: 'MINSANTE',
    dateArchivage: '2024-12-10',
    datePublication: '2024-09-01',
    archivePar: 'Marie Dupont',
    raison: 'Obsolète',
    dureePublication: 100,
  },
  {
    id: 2,
    titre: 'Bilan économique Q2 2024',
    thematique: 'Économie',
    categorie: 'Rapport',
    entite: 'MINFI',
    dateArchivage: '2024-12-05',
    datePublication: '2024-07-15',
    archivePar: 'Jean Martin',
    raison: 'Remplacé',
    dureePublication: 143,
  },
  {
    id: 3,
    titre: 'Calendrier scolaire 2023-2024',
    thematique: 'Éducation',
    categorie: 'Annonce',
    entite: 'MINESEC',
    dateArchivage: '2024-12-01',
    datePublication: '2023-08-15',
    archivePar: 'Paul Essomba',
    raison: 'Expiré',
    dureePublication: 473,
  },
  {
    id: 4,
    titre: 'Résultats du concours ENAM 2023',
    thematique: 'Emploi',
    categorie: 'Annonce',
    entite: 'MINFOPRA',
    dateArchivage: '2024-11-28',
    datePublication: '2023-06-10',
    archivePar: 'Marie Dupont',
    raison: 'Obsolète',
    dureePublication: 536,
  },
  {
    id: 5,
    titre: 'Communiqué grève transport - Mars 2024',
    thematique: 'Social',
    categorie: 'Communiqué',
    entite: 'MINT',
    dateArchivage: '2024-11-25',
    datePublication: '2024-03-15',
    archivePar: 'Jean Martin',
    raison: 'Obsolète',
    dureePublication: 255,
  },
  {
    id: 6,
    titre: 'Fermeture temporaire frontières - COVID',
    thematique: 'Politique',
    categorie: 'Communiqué',
    entite: 'MINCOM',
    dateArchivage: '2024-11-20',
    datePublication: '2022-01-10',
    archivePar: 'Paul Essomba',
    raison: 'Obsolète',
    dureePublication: 1044,
  },
  {
    id: 7,
    titre: 'Appel à candidatures - Bourses 2023',
    thematique: 'Éducation',
    categorie: 'Annonce',
    entite: 'MINESUP',
    dateArchivage: '2024-11-18',
    datePublication: '2023-05-01',
    archivePar: 'Marie Dupont',
    raison: 'Expiré',
    dureePublication: 566,
  },
  {
    id: 8,
    titre: 'Restrictions eau - Période sèche 2023',
    thematique: 'Environnement',
    categorie: 'Communiqué',
    entite: 'MINEPDED',
    dateArchivage: '2024-11-15',
    datePublication: '2023-02-20',
    archivePar: 'Jean Martin',
    raison: 'Obsolète',
    dureePublication: 634,
  },
  {
    id: 9,
    titre: 'Programme vaccination enfants - 2022',
    thematique: 'Santé',
    categorie: 'Annonce',
    entite: 'MINSANTE',
    dateArchivage: '2024-11-12',
    datePublication: '2022-09-01',
    archivePar: 'Paul Essomba',
    raison: 'Remplacé',
    dureePublication: 802,
  },
  {
    id: 10,
    titre: 'Interdiction circulation poids lourds',
    thematique: 'Transport',
    categorie: 'Communiqué',
    entite: 'MINTP',
    dateArchivage: '2024-11-10',
    datePublication: '2024-08-01',
    archivePar: 'Marie Dupont',
    raison: 'Erreur',
    dureePublication: 101,
  },
  {
    id: 11,
    titre: 'Festival national 2023 - Annulé',
    thematique: 'Culture',
    categorie: 'Annonce',
    entite: 'MINCOM',
    dateArchivage: '2024-11-08',
    datePublication: '2023-10-05',
    archivePar: 'Jean Martin',
    raison: 'Demande',
    dureePublication: 399,
  },
  {
    id: 12,
    titre: 'Prix carburant - Ajustement temporaire',
    thematique: 'Économie',
    categorie: 'Communiqué',
    entite: 'MINFI',
    dateArchivage: '2024-11-05',
    datePublication: '2024-06-15',
    archivePar: 'Paul Essomba',
    raison: 'Obsolète',
    dureePublication: 143,
  },
];

const thematiques = ['Toutes', 'Économie', 'Politique', 'Santé', 'Éducation', 'Social', 'Culture', 'Environnement', 'Transport', 'Emploi'];
const entites = ['Toutes', 'MINSANTE', 'MINFI', 'MINESEC', 'MINFOPRA', 'MINT', 'MINCOM', 'MINESUP', 'MINEPDED', 'MINTP'];
const raisons = ['Toutes', 'Obsolète', 'Remplacé', 'Expiré', 'Erreur', 'Demande'];

const raisonConfig: Record<string, { color: string; bg: string; icon: typeof Tag }> = {
  'Obsolète': { color: 'text-gray-600', bg: 'bg-gray-100', icon: TrendingDown },
  'Remplacé': { color: 'text-blue-600', bg: 'bg-blue-50', icon: RotateCcw },
  'Expiré': { color: 'text-amber-600', bg: 'bg-amber-50', icon: Clock },
  'Erreur': { color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle },
  'Demande': { color: 'text-purple-600', bg: 'bg-purple-50', icon: Tag },
};

const ITEMS_PER_PAGE = 10;

export default function DepechesArchiveesPage() {
  const { showToast } = useToast();
  
  // Selection
  const [selectedDepeches, setSelectedDepeches] = useState<number[]>([]);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterThematique, setFilterThematique] = useState('Toutes');
  const [filterEntite, setFilterEntite] = useState('Toutes');
  const [filterRaison, setFilterRaison] = useState('Toutes');
  const [filterPeriod, setFilterPeriod] = useState('all'); // all, month, quarter, year
  
  // Pagination & sorting
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'dateArchivage' | 'titre' | 'dureePublication'>('dateArchivage');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Menu
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  // Filtered data
  const filteredDepeches = useMemo(() => {
    const result = mockArchivees.filter(d => {
      const matchesSearch = d.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            d.entite.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesThematique = filterThematique === 'Toutes' || d.thematique === filterThematique;
      const matchesEntite = filterEntite === 'Toutes' || d.entite === filterEntite;
      const matchesRaison = filterRaison === 'Toutes' || d.raison === filterRaison;
      
      // Filter by period
      if (filterPeriod !== 'all') {
        const archiveDate = new Date(d.dateArchivage);
        const now = new Date();
        const diffDays = Math.ceil((now.getTime() - archiveDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (filterPeriod === 'month' && diffDays > 30) return false;
        if (filterPeriod === 'quarter' && diffDays > 90) return false;
        if (filterPeriod === 'year' && diffDays > 365) return false;
      }
      
      return matchesSearch && matchesThematique && matchesEntite && matchesRaison;
    });

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'titre') {
        comparison = a.titre.localeCompare(b.titre);
      } else if (sortBy === 'dureePublication') {
        comparison = a.dureePublication - b.dureePublication;
      } else {
        comparison = new Date(a.dateArchivage).getTime() - new Date(b.dateArchivage).getTime();
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, filterThematique, filterEntite, filterRaison, filterPeriod, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredDepeches.length / ITEMS_PER_PAGE);
  const paginatedDepeches = filteredDepeches.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Selection handlers
  const toggleSelect = (id: number) => {
    setSelectedDepeches(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    const currentPageIds = paginatedDepeches.map(d => d.id);
    const allSelected = currentPageIds.every(id => selectedDepeches.includes(id));
    
    if (allSelected) {
      setSelectedDepeches(prev => prev.filter(id => !currentPageIds.includes(id)));
    } else {
      setSelectedDepeches(prev => [...new Set([...prev, ...currentPageIds])]);
    }
  };

  const clearSelection = () => {
    setSelectedDepeches([]);
  };

  // Actions
  const handleRestore = (ids: number[]) => {
    showToast('Restauration', 'success', `${ids.length} dépêche(s) restaurée(s) dans les validées`);
    setSelectedDepeches([]);
    setOpenMenu(null);
  };

  const handleDelete = (ids: number[]) => {
    showToast('Suppression', 'warning', `${ids.length} dépêche(s) supprimée(s) définitivement`);
    setSelectedDepeches([]);
    setOpenMenu(null);
  };

  const handleExport = () => {
    showToast('Export', 'info', `Export de ${filteredDepeches.length} archives en cours...`);
  };

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setFilterThematique('Toutes');
    setFilterEntite('Toutes');
    setFilterRaison('Toutes');
    setFilterPeriod('all');
    setCurrentPage(1);
  };

  // Format dates
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short',
      year: 'numeric'
    });
  };

  // Sort handler
  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  // Selection status
  const currentPageIds = paginatedDepeches.map(d => d.id);
  const allCurrentSelected = currentPageIds.length > 0 && currentPageIds.every(id => selectedDepeches.includes(id));
  const someCurrentSelected = currentPageIds.some(id => selectedDepeches.includes(id)) && !allCurrentSelected;

  const activeFiltersCount = [
    filterThematique !== 'Toutes',
    filterEntite !== 'Toutes',
    filterRaison !== 'Toutes',
    filterPeriod !== 'all',
  ].filter(Boolean).length;

  // Stats
  const stats = {
    total: mockArchivees.length,
    thisMonth: mockArchivees.filter(d => {
      const archiveDate = new Date(d.dateArchivage);
      const now = new Date();
      const diffDays = Math.ceil((now.getTime() - archiveDate.getTime()) / (1000 * 60 * 60 * 24));
      return diffDays <= 30;
    }).length,
    byRaison: raisons.slice(1).map(r => ({
      raison: r,
      count: mockArchivees.filter(d => d.raison === r).length
    }))
  };

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches' },
        { label: 'Archivées' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dépêches archivées</h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredDepeches.length} dépêche(s) dans les archives
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Actualisation', 'info', 'Liste actualisée')}
            className="btn btn-secondary"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button onClick={handleExport} className="btn btn-secondary">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Exporter</span>
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gray-100">
              <Archive className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Total archives</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-50">
              <CalendarRange className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.thisMonth}</p>
              <p className="text-xs text-gray-500">Ce mois</p>
            </div>
          </div>
        </div>
        <div className="card p-4 hidden md:block">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-gray-500 uppercase">Par raison</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {stats.byRaison.slice(0, 2).map(item => {
                const config = raisonConfig[item.raison];
                return (
                  <span key={item.raison} className={cn('badge flex items-center gap-1', config.bg, config.color)}>
                    {item.raison}: {item.count}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
        <div className="card p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hidden lg:block">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-4 w-4" />
            <p className="text-xs font-medium">
              Suppression définitive irréversible
            </p>
          </div>
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedDepeches.length > 0 && (
        <div className="sticky top-[65px] z-20 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 mb-4 bg-gray-100 border-y border-gray-200 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-900">
                  {selectedDepeches.length} sélectionné(s)
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleRestore(selectedDepeches)}
                className="btn btn-primary py-2"
              >
                <RotateCcw className="h-4 w-4" />
                Restaurer
              </button>
              <button
                onClick={() => handleDelete(selectedDepeches)}
                className="btn btn-secondary py-2 text-red-600 border-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
                Supprimer
              </button>
              <button
                onClick={clearSelection}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search and filters */}
      <div className="card p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              placeholder="Rechercher dans les archives..."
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
          <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Thématique</label>
                <select
                  value={filterThematique}
                  onChange={(e) => { setFilterThematique(e.target.value); setCurrentPage(1); }}
                  className="input text-sm"
                >
                  {thematiques.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Entité</label>
                <select
                  value={filterEntite}
                  onChange={(e) => { setFilterEntite(e.target.value); setCurrentPage(1); }}
                  className="input text-sm"
                >
                  {entites.map(e => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Raison</label>
                <select
                  value={filterRaison}
                  onChange={(e) => { setFilterRaison(e.target.value); setCurrentPage(1); }}
                  className="input text-sm"
                >
                  {raisons.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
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
                  <option value="month">Ce mois</option>
                  <option value="quarter">Ce trimestre</option>
                  <option value="year">Cette année</option>
                </select>
              </div>
              <div className="flex items-end">
                <button onClick={resetFilters} className="btn btn-ghost text-sm w-full">
                  Réinitialiser
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Select all checkbox */}
      {paginatedDepeches.length > 0 && (
        <div className="flex items-center gap-3 mb-4 px-1">
          <button
            onClick={toggleSelectAll}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            {allCurrentSelected ? (
              <CheckSquare className="h-4 w-4 text-gray-600" />
            ) : someCurrentSelected ? (
              <Minus className="h-4 w-4 text-gray-600" />
            ) : (
              <Square className="h-4 w-4 text-gray-400" />
            )}
            Sélectionner tout
          </button>
        </div>
      )}

      {/* Table (Desktop) / Cards (Mobile) */}
      <div className="card overflow-hidden">
        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={toggleSelectAll}
                    className="p-1 rounded hover:bg-gray-200 transition-colors"
                  >
                    {allCurrentSelected ? (
                      <CheckSquare className="h-4 w-4 text-gray-600" />
                    ) : someCurrentSelected ? (
                      <Minus className="h-4 w-4 text-gray-600" />
                    ) : (
                      <Square className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('titre')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Dépêche
                    {sortBy === 'titre' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                  Thématique
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                  Raison
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('dateArchivage')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Date archivage
                    {sortBy === 'dateArchivage' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('dureePublication')}
                    className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-500 hover:text-gray-700"
                  >
                    Durée pub.
                    {sortBy === 'dureePublication' && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedDepeches.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <FileText className="h-16 w-16 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">Aucune archive trouvée</p>
                    <p className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche</p>
                    <button onClick={resetFilters} className="mt-4 btn btn-secondary">
                      Réinitialiser les filtres
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedDepeches.map((depeche) => {
                  const isSelected = selectedDepeches.includes(depeche.id);
                  const raisonInfo = raisonConfig[depeche.raison];
                  const RaisonIcon = raisonInfo.icon;
                  
                  return (
                    <tr
                      key={depeche.id}
                      className={cn(
                        'transition-colors hover:bg-gray-50',
                        isSelected && 'bg-gray-100'
                      )}
                    >
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleSelect(depeche.id)}
                          className="p-1 rounded hover:bg-gray-200 transition-colors"
                        >
                          {isSelected ? (
                            <CheckSquare className="h-4 w-4 text-gray-600" />
                          ) : (
                            <Square className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="max-w-md">
                          <p className="font-medium text-gray-900 line-clamp-2">{depeche.titre}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                            <Building2 className="h-3 w-3" />
                            {depeche.entite}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="badge badge-info">{depeche.thematique}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('badge flex items-center gap-1 w-fit', raisonInfo.bg, raisonInfo.color)}>
                          <RaisonIcon className="h-3 w-3" />
                          {depeche.raison}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-gray-900">{formatDate(depeche.dateArchivage)}</p>
                        <p className="text-xs text-gray-400">Par {depeche.archivePar}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-gray-700">{depeche.dureePublication}j</p>
                        <p className="text-xs text-gray-400">Publié {formatDate(depeche.datePublication)}</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="relative inline-block">
                          <button
                            onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                          {openMenu === depeche.id && (
                            <>
                              <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                <div className="py-1">
                                  <button
                                    onClick={() => { showToast('Aperçu', 'info', `Aperçu de "${depeche.titre}"`); setOpenMenu(null); }}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                  >
                                    <Eye className="h-4 w-4" />
                                    Voir le contenu
                                  </button>
                                  <button
                                    onClick={() => handleRestore([depeche.id])}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                  >
                                    <RotateCcw className="h-4 w-4" />
                                    Restaurer
                                  </button>
                                  <hr className="my-1" />
                                  <button
                                    onClick={() => handleDelete([depeche.id])}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                    Supprimer définitivement
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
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
          {paginatedDepeches.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <FileText className="h-16 w-16 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aucune archive trouvée</p>
              <p className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche</p>
              <button onClick={resetFilters} className="mt-4 btn btn-secondary">
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            paginatedDepeches.map((depeche) => {
              const isSelected = selectedDepeches.includes(depeche.id);
              const raisonInfo = raisonConfig[depeche.raison];
              const RaisonIcon = raisonInfo.icon;
              
              return (
                <div
                  key={depeche.id}
                  className={cn(
                    'p-4 transition-colors relative',
                    isSelected ? 'bg-gray-100' : ''
                  )}
                >
                  <div className="absolute top-4 left-4">
                    <button
                      onClick={() => toggleSelect(depeche.id)}
                      className="p-1 rounded hover:bg-gray-200 transition-colors"
                    >
                      {isSelected ? (
                        <CheckSquare className="h-5 w-5 text-gray-600" />
                      ) : (
                        <Square className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                  <div className="ml-10">
                    <h3 className="font-medium text-gray-900 line-clamp-2">{depeche.titre}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="badge badge-info">{depeche.thematique}</span>
                      <span className={cn('badge flex items-center gap-1', raisonInfo.bg, raisonInfo.color)}>
                        <RaisonIcon className="h-3 w-3" />
                        {depeche.raison}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {depeche.entite}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Archive className="h-3 w-3" />
                        {formatDate(depeche.dateArchivage)}
                      </span>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        onClick={() => handleRestore([depeche.id])}
                        className="btn btn-ghost btn-sm"
                      >
                        <RotateCcw className="h-4 w-4" /> Restaurer
                      </button>
                      <button
                        onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                        className="btn btn-secondary btn-sm"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                      {openMenu === depeche.id && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                          <div className="absolute right-4 mt-10 w-48 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                            <div className="py-1">
                              <button
                                onClick={() => { showToast('Aperçu', 'info', `Aperçu de "${depeche.titre}"`); setOpenMenu(null); }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                <Eye className="h-4 w-4" />
                                Voir le contenu
                              </button>
                              <hr className="my-1" />
                              <button
                                onClick={() => handleDelete([depeche.id])}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                                Supprimer définitivement
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <div className="text-sm text-gray-600">
              {filteredDepeches.length} résultat(s) • Page {currentPage} sur {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="btn btn-ghost btn-sm"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {[...Array(totalPages)].map((_, i) => {
                // Show first, last, current, and adjacent pages
                if (
                  i === 0 ||
                  i === totalPages - 1 ||
                  (i >= currentPage - 2 && i <= currentPage)
                ) {
                  return (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={cn(
                        'btn btn-sm hidden sm:flex',
                        currentPage === i + 1 ? 'btn-primary' : 'btn-ghost'
                      )}
                    >
                      {i + 1}
                    </button>
                  );
                } else if (i === currentPage - 3 || i === currentPage + 1) {
                  return <span key={i} className="px-2 text-gray-400 hidden sm:inline">...</span>;
                }
                return null;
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

      {/* Warning box */}
      <div className="mt-6 card p-4 bg-red-50/50 border-red-200">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-900">Attention à la suppression</p>
            <p className="text-xs text-red-700 mt-1">
              La suppression définitive est irréversible. Une fois supprimée, la dépêche ne pourra plus être récupérée.
              Privilégiez la restauration si vous avez un doute.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
