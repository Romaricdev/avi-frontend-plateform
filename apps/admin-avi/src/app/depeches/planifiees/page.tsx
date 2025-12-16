'use client';

/**
 * Page Dépêches Planifiées - Admin AVI
 * Liste des dépêches en attente de publication automatique
 * - Publication automatique à la date/heure prévue
 * - Possibilité d'annuler ou modifier la planification
 */

import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Search,
  Calendar,
  Eye,
  MoreHorizontal,
  Building2,
  Edit3,
  Trash2,
  AlertCircle,
  Filter,
  CheckSquare,
  Square,
  Minus,
  X,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Users,
  Globe,
  Zap,
  Crown,
  Timer,
  CalendarClock,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface DepechePlanifiee {
  id: number;
  titre: string;
  thematique: string;
  categorie: string;
  entite: string;
  datePlanification: string; // Date de création de la planification
  datePublication: string; // Date prévue de publication
  heurePublication: string;
  audience: string;
  creePar: string;
}

// Mock data avec dates de planification et publication
const mockPlanifiees: DepechePlanifiee[] = [
  {
    id: 1,
    titre: 'Discours du Ministre - Conférence internationale sur le numérique',
    thematique: 'Politique',
    categorie: 'Discours',
    entite: 'MINCOM',
    datePlanification: '2024-12-10',
    datePublication: '2025-01-15',
    heurePublication: '08:00',
    audience: 'public',
    creePar: 'Marie Dupont',
  },
  {
    id: 2,
    titre: 'Rapport annuel sur la sécurité alimentaire 2024',
    thematique: 'Économie',
    categorie: 'Rapport',
    entite: 'MINADER',
    datePlanification: '2024-12-11',
    datePublication: '2025-01-16',
    heurePublication: '10:00',
    audience: 'public',
    creePar: 'Jean Martin',
  },
  {
    id: 3,
    titre: 'Bilan des actions du programme CAN 2025',
    thematique: 'Sport',
    categorie: 'Communiqué',
    entite: 'MINSEP',
    datePlanification: '2024-12-12',
    datePublication: '2025-01-18',
    heurePublication: '14:00',
    audience: 'premium',
    creePar: 'Paul Essomba',
  },
  {
    id: 4,
    titre: 'Programme national de vaccination - Phase 2',
    thematique: 'Santé',
    categorie: 'Annonce',
    entite: 'MINSANTE',
    datePlanification: '2024-12-13',
    datePublication: '2025-01-20',
    heurePublication: '09:00',
    audience: 'public',
    creePar: 'Marie Dupont',
  },
  {
    id: 5,
    titre: 'Réforme du système éducatif - Nouvelles orientations',
    thematique: 'Éducation',
    categorie: 'Note officielle',
    entite: 'MINESEC',
    datePlanification: '2024-12-13',
    datePublication: '2025-01-22',
    heurePublication: '11:00',
    audience: 'subscribers',
    creePar: 'Jean Martin',
  },
  {
    id: 6,
    titre: 'Investissements infrastructures routières 2025',
    thematique: 'Économie',
    categorie: 'Communiqué',
    entite: 'MINTP',
    datePlanification: '2024-12-14',
    datePublication: '2025-01-25',
    heurePublication: '15:00',
    audience: 'public',
    creePar: 'Paul Essomba',
  },
  {
    id: 7,
    titre: 'Politique environnementale - Objectifs 2030',
    thematique: 'Environnement',
    categorie: 'Rapport',
    entite: 'MINEPDED',
    datePlanification: '2024-12-15',
    datePublication: '2025-02-01',
    heurePublication: '10:00',
    audience: 'vip',
    creePar: 'Marie Dupont',
  },
  {
    id: 8,
    titre: 'Festival national de la culture - Programme officiel',
    thematique: 'Culture',
    categorie: 'Annonce',
    entite: 'MINCOM',
    datePlanification: '2024-12-15',
    datePublication: '2025-02-05',
    heurePublication: '12:00',
    audience: 'public',
    creePar: 'Jean Martin',
  },
];

const thematiques = ['Toutes', 'Économie', 'Politique', 'Santé', 'Éducation', 'Sport', 'Culture', 'Environnement'];
const audiences = ['Toutes', 'public', 'subscribers', 'premium', 'vip'];
const entites = ['Toutes', 'MINADER', 'MINCOM', 'MINSANTE', 'MINESEC', 'MINTP', 'MINSEP', 'MINEPDED'];

const audienceConfig: Record<string, { label: string; icon: typeof Globe; color: string; bg: string }> = {
  public: { label: 'Public', icon: Globe, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  subscribers: { label: 'Abonnés', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  premium: { label: 'Premium', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
  vip: { label: 'VIP', icon: Crown, color: 'text-purple-600', bg: 'bg-purple-50' },
};

const ITEMS_PER_PAGE = 5;

export default function DepechesPlanifieesPage() {
  const { showToast } = useToast();
  
  // Selection
  const [selectedDepeches, setSelectedDepeches] = useState<number[]>([]);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterThematique, setFilterThematique] = useState('Toutes');
  const [filterAudience, setFilterAudience] = useState('Toutes');
  const [filterEntite, setFilterEntite] = useState('Toutes');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  
  // Menu
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  // Filtered data
  const filteredDepeches = useMemo(() => {
    return mockPlanifiees.filter(d => {
      const matchesSearch = d.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            d.entite.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesThematique = filterThematique === 'Toutes' || d.thematique === filterThematique;
      const matchesAudience = filterAudience === 'Toutes' || d.audience === filterAudience;
      const matchesEntite = filterEntite === 'Toutes' || d.entite === filterEntite;
      return matchesSearch && matchesThematique && matchesAudience && matchesEntite;
    }).sort((a, b) => new Date(a.datePublication).getTime() - new Date(b.datePublication).getTime());
  }, [searchQuery, filterThematique, filterAudience, filterEntite]);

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
  const handleEdit = (_id: number) => {
    showToast('Modification', 'info', 'Ouverture du planificateur...');
    setOpenMenu(null);
  };

  const handleCancel = (ids: number[]) => {
    showToast('Planification annulée', 'warning', `${ids.length} dépêche(s) retournée(s) aux validées`);
    setSelectedDepeches([]);
    setOpenMenu(null);
  };

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setFilterThematique('Toutes');
    setFilterAudience('Toutes');
    setFilterEntite('Toutes');
    setCurrentPage(1);
  };

  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short',
      year: 'numeric'
    });
  };

  const formatDateShort = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short',
    });
  };

  // Calculate days until publication
  const getDaysUntil = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const pubDate = new Date(dateStr);
    pubDate.setHours(0, 0, 0, 0);
    const diff = Math.ceil((pubDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff === 0) return { text: "Aujourd'hui", urgent: true, days: 0 };
    if (diff === 1) return { text: 'Demain', urgent: true, days: 1 };
    if (diff < 0) return { text: 'En retard', urgent: true, days: diff };
    if (diff <= 3) return { text: `Dans ${diff}j`, urgent: true, days: diff };
    if (diff <= 7) return { text: `Dans ${diff}j`, urgent: false, days: diff };
    return { text: `Dans ${diff}j`, urgent: false, days: diff };
  };

  // Selection status
  const currentPageIds = paginatedDepeches.map(d => d.id);
  const allCurrentSelected = currentPageIds.length > 0 && currentPageIds.every(id => selectedDepeches.includes(id));
  const someCurrentSelected = currentPageIds.some(id => selectedDepeches.includes(id)) && !allCurrentSelected;

  const activeFiltersCount = [
    filterThematique !== 'Toutes',
    filterAudience !== 'Toutes',
    filterEntite !== 'Toutes',
  ].filter(Boolean).length;

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches' },
        { label: 'Planifiées' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dépêches planifiées</h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredDepeches.length} publication(s) en attente • Publication automatique
          </p>
        </div>
        <button
          onClick={() => showToast('Actualisation', 'info', 'Liste actualisée')}
          className="btn btn-secondary"
        >
          <RefreshCw className="h-4 w-4" />
          Actualiser
        </button>
      </div>

      {/* Info banner */}
      <div className="mb-6 card p-4 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-100">
            <Timer className="h-5 w-5 text-cyan-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-cyan-900">Publication automatique</p>
            <p className="text-xs text-cyan-700">
              Les dépêches seront publiées automatiquement à la date et l'heure prévues. Vous pouvez modifier ou annuler une planification.
            </p>
          </div>
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedDepeches.length > 0 && (
        <div className="sticky top-[65px] z-20 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 mb-4 bg-amber-50 border-y border-amber-200 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-amber-600" />
                <span className="font-semibold text-amber-900">
                  {selectedDepeches.length} sélectionné(s)
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCancel(selectedDepeches)}
                className="btn btn-secondary py-2 text-red-600 border-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
                Annuler les planifications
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
              placeholder="Rechercher par titre ou entité..."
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
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Audience</label>
              <select
                value={filterAudience}
                onChange={(e) => { setFilterAudience(e.target.value); setCurrentPage(1); }}
                className="input text-sm"
              >
                {audiences.map(a => (
                  <option key={a} value={a}>{a === 'Toutes' ? 'Toutes' : audienceConfig[a]?.label || a}</option>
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
            <div className="flex items-end">
              <button onClick={resetFilters} className="btn btn-ghost text-sm w-full">
                Réinitialiser
              </button>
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
              <CheckSquare className="h-4 w-4 text-amber-600" />
            ) : someCurrentSelected ? (
              <Minus className="h-4 w-4 text-amber-600" />
            ) : (
              <Square className="h-4 w-4 text-gray-400" />
            )}
            Sélectionner tout
          </button>
        </div>
      )}

      {/* Timeline view */}
      <div className="space-y-4">
        {paginatedDepeches.length === 0 ? (
          <div className="card p-16 text-center">
            <Calendar className="h-16 w-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">Aucune dépêche planifiée</p>
            <p className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche</p>
            <button onClick={resetFilters} className="mt-4 btn btn-secondary">
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          paginatedDepeches.map((depeche, index) => {
            const isSelected = selectedDepeches.includes(depeche.id);
            const daysInfo = getDaysUntil(depeche.datePublication);
            const audience = audienceConfig[depeche.audience];
            const AudienceIcon = audience?.icon || Globe;
            
            return (
              <div
                key={depeche.id}
                className={cn(
                  'card overflow-hidden transition-all animate-slide-up',
                  isSelected ? 'ring-2 ring-amber-400 bg-amber-50/30' : 'hover:shadow-md'
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Status bar */}
                <div className={cn(
                  'px-4 py-2 flex items-center justify-between text-xs font-medium',
                  daysInfo.urgent 
                    ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800'
                    : 'bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700'
                )}>
                  <div className="flex items-center gap-2">
                    <Timer className="h-3.5 w-3.5" />
                    <span>En attente de publication automatique</span>
                  </div>
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-[10px] font-bold',
                    daysInfo.urgent ? 'bg-amber-200 text-amber-900' : 'bg-cyan-100 text-cyan-800'
                  )}>
                    {daysInfo.text}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex gap-4">
                    {/* Checkbox */}
                    <div className="shrink-0 pt-1">
                      <button
                        onClick={() => toggleSelect(depeche.id)}
                        className="p-1 rounded hover:bg-gray-100 transition-colors"
                      >
                        {isSelected ? (
                          <CheckSquare className="h-5 w-5 text-amber-600" />
                        ) : (
                          <Square className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    {/* Publication info */}
                    <div className="shrink-0">
                      <div className="flex flex-col items-center justify-center w-24 p-3 rounded-xl bg-gray-50 border border-gray-200">
                        <CalendarClock className="h-5 w-5 text-gray-400 mb-1" />
                        <p className="text-sm font-bold text-gray-900">
                          {formatDateShort(depeche.datePublication)}
                        </p>
                        <p className="text-lg font-bold text-cyan-600">
                          {depeche.heurePublication}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-1">
                          Publication
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{depeche.titre}</h3>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="flex items-center gap-1 text-gray-500">
                          <Building2 className="h-3.5 w-3.5" />
                          {depeche.entite}
                        </span>
                        <span className="badge badge-info">{depeche.thematique}</span>
                        <span className={cn('badge flex items-center gap-1', audience?.bg, audience?.color)}>
                          <AudienceIcon className="h-3 w-3" />
                          {audience?.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                        <span>
                          Planifié le {formatDate(depeche.datePlanification)}
                        </span>
                        <span>•</span>
                        <span>
                          Par <span className="font-medium text-gray-500">{depeche.creePar}</span>
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-start gap-2 shrink-0">
                      <button
                        onClick={() => handleCancel([depeche.id])}
                        className="btn btn-secondary py-2 text-red-600 border-red-200 hover:bg-red-50 hidden sm:flex"
                      >
                        <X className="h-4 w-4" />
                        <span className="hidden md:inline">Annuler</span>
                      </button>
                      <div className="relative">
                        <button
                          onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === depeche.id ? null : depeche.id); }}
                          className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          <MoreHorizontal className="h-5 w-5" />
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
                                  Prévisualiser
                                </button>
                                <button
                                  onClick={() => handleEdit(depeche.id)}
                                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                  <Edit3 className="h-4 w-4" />
                                  Modifier la date/heure
                                </button>
                                <hr className="my-1" />
                                <button
                                  onClick={() => handleCancel([depeche.id])}
                                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Annuler la planification
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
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
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  'btn btn-sm',
                  currentPage === i + 1 ? 'btn-primary' : 'btn-ghost'
                )}
              >
                {i + 1}
              </button>
            ))}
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

      {/* Warning box */}
      <div className="mt-6 card p-4 bg-amber-50/50 border-amber-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-900">Attention</p>
            <p className="text-xs text-amber-700 mt-1">
              L'annulation d'une planification retourne la dépêche dans la liste des dépêches validées.
              Elle pourra être republiée ou replanifiée ultérieurement.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
