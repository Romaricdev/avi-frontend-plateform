'use client';

/**
 * Page Dépêches Validées - Admin AVI (Responsive)
 * - Desktop: tableau grille avec colonnes
 * - Tablette: tableau scrollable horizontal
 * - Mobile: cartes empilées avec menu contextuel
 */

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import Link from 'next/link';
import {
  Search,
  Filter,
  CheckSquare,
  Square,
  Send,
  Calendar,
  Eye,
  MoreVertical,
  Clock,
  Building2,
  Archive,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface Depeche {
  id: number;
  titre: string;
  resume: string;
  thematique: string;
  categorie: string;
  entite: string;
  auteur: string;
  dateValidation: string;
  dateOrder: number;
  tags: string[];
}

// Données mock
const mockDepeches: Depeche[] = [
  { id: 1, titre: 'Communiqué sur la politique agricole nationale 2024-2028', resume: 'Le gouvernement annonce un plan quinquennal ambitieux...', thematique: 'Économie', categorie: 'Communiqué officiel', entite: 'MINADER', auteur: 'Dr. Gabriel Mbairobe', dateValidation: '13/12/2024', dateOrder: 25, tags: ['Agriculture'] },
  { id: 2, titre: 'Discours du Ministre - Conférence internationale sur le numérique', resume: 'Allocution du Ministre de la Communication...', thematique: 'Politique', categorie: 'Discours', entite: 'MINCOM', auteur: 'M. René Emmanuel Sadi', dateValidation: '13/12/2024', dateOrder: 24, tags: ['Numérique'] },
  { id: 3, titre: 'Bilan de la campagne de vaccination anti-COVID', resume: 'Rapport mensuel sur la couverture vaccinale...', thematique: 'Santé', categorie: 'Rapport', entite: 'MINSANTE', auteur: 'Dr. Manaouda Malachie', dateValidation: '12/12/2024', dateOrder: 23, tags: ['Santé'] },
  { id: 4, titre: 'Note sur les réformes du système éducatif', resume: 'Nouvelles orientations pédagogiques...', thematique: 'Éducation', categorie: 'Note officielle', entite: 'MINESEC', auteur: 'Prof. Laurent Etoundi', dateValidation: '12/12/2024', dateOrder: 22, tags: ['Éducation'] },
  { id: 5, titre: 'Annonce des infrastructures prioritaires 2025', resume: 'Liste des projets d\'infrastructure...', thematique: 'Économie', categorie: 'Annonce', entite: 'MINTP', auteur: 'Ing. Emmanuel Nganou', dateValidation: '11/12/2024', dateOrder: 21, tags: ['Infrastructure'] },
  { id: 6, titre: 'Préparation de la CAN 2025', resume: 'Point sur les préparatifs...', thematique: 'Sport', categorie: 'Communiqué', entite: 'MINSEP', auteur: 'M. René Emmanuel Sadi', dateValidation: '11/12/2024', dateOrder: 20, tags: ['Sport'] },
  { id: 7, titre: 'Rapport sur les finances publiques Q4 2024', resume: 'Analyse de l\'exécution budgétaire...', thematique: 'Économie', categorie: 'Rapport', entite: 'MINFI', auteur: 'Dr. Gabriel Mbairobe', dateValidation: '10/12/2024', dateOrder: 19, tags: ['Finance'] },
  { id: 8, titre: 'Programme national de reboisement', resume: 'Campagne de reforestation...', thematique: 'Environnement', categorie: 'Annonce', entite: 'MINEPDED', auteur: 'Prof. Laurent Etoundi', dateValidation: '10/12/2024', dateOrder: 18, tags: ['Environnement'] },
  { id: 9, titre: 'Décret sur le commerce extérieur', resume: 'Nouvelles dispositions...', thematique: 'Économie', categorie: 'Décret', entite: 'MINCOMMERCE', auteur: 'Ing. Emmanuel Nganou', dateValidation: '09/12/2024', dateOrder: 17, tags: ['Commerce'] },
  { id: 10, titre: 'Concours administratifs 2025', resume: 'Calendrier des concours...', thematique: 'Éducation', categorie: 'Annonce', entite: 'MINFOPRA', auteur: 'Dr. Manaouda Malachie', dateValidation: '09/12/2024', dateOrder: 16, tags: ['Emploi'] },
  { id: 11, titre: 'Politique culturelle 2025', resume: 'Axes prioritaires culture...', thematique: 'Culture', categorie: 'Note officielle', entite: 'MINCOM', auteur: 'M. René Emmanuel Sadi', dateValidation: '08/12/2024', dateOrder: 15, tags: ['Culture'] },
  { id: 12, titre: 'Mesures sociales populations vulnérables', resume: 'Programme d\'aide sociale...', thematique: 'Social', categorie: 'Communiqué', entite: 'MINSANTE', auteur: 'Dr. Manaouda Malachie', dateValidation: '08/12/2024', dateOrder: 14, tags: ['Social'] },
];

const thematiques = ['Toutes', 'Économie', 'Politique', 'Santé', 'Éducation', 'Sport', 'Culture', 'Environnement', 'Social'];
const entites = ['Toutes', 'MINADER', 'MINCOM', 'MINSANTE', 'MINESEC', 'MINTP', 'MINSEP', 'MINFI', 'MINEPDED', 'MINFOPRA', 'MINCOMMERCE'];

const ITEMS_PER_PAGE = 10;

export default function DepechesValideesPage() {
  const router = useRouter();
  const { showToast } = useToast();

  // Selection
  const [selectedDepeches, setSelectedDepeches] = useState<number[]>([]);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterThematique, setFilterThematique] = useState('Toutes');
  const [filterEntite, setFilterEntite] = useState('Toutes');

  // Pagination & sorting
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, _setSortBy] = useState<'date' | 'titre' | 'entite'>('date');
  const [sortOrder, _setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Menu state
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  // Filtered and sorted depeches
  const filteredDepeches = useMemo(() => {
    const result = mockDepeches.filter(d => {
      const matchesSearch =
        d.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.entite.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesThematique = filterThematique === 'Toutes' || d.thematique === filterThematique;
      const matchesEntite = filterEntite === 'Toutes' || d.entite === filterEntite;
      return matchesSearch && matchesThematique && matchesEntite;
    });

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'titre') comparison = a.titre.localeCompare(b.titre);
      else if (sortBy === 'entite') comparison = a.entite.localeCompare(b.entite);
      else comparison = a.dateOrder - b.dateOrder;
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, filterThematique, filterEntite, sortBy, sortOrder]);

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

  const clearSelection = () => setSelectedDepeches([]);

  // Actions
  const handlePublish = (ids: number[]) => {
    showToast('Publication en cours...', 'info');
    setTimeout(() => {
      showToast(`${ids.length} dépêche(s) publiée(s)`, 'success');
      setSelectedDepeches([]);
    }, 1500);
  };

  const handleSchedule = () => router.push('/publication');
  const handleArchive = (ids: number[]) => {
    showToast(`${ids.length} dépêche(s) archivée(s)`, 'warning');
    setSelectedDepeches([]);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterThematique('Toutes');
    setFilterEntite('Toutes');
    setCurrentPage(1);
  };

  const currentPageIds = paginatedDepeches.map(d => d.id);
  const allCurrentSelected = currentPageIds.length > 0 && currentPageIds.every(id => selectedDepeches.includes(id));

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches' },
        { label: 'Validées' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col gap-4 mb-4 md:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900">Dépêches validées</h1>
            <p className="text-xs md:text-sm text-gray-500 mt-0.5">
              {filteredDepeches.length} dépêche(s) prêtes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => showToast('Liste actualisée', 'info')}
              className="btn btn-secondary p-2 md:px-3 md:py-2"
              aria-label="Actualiser"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden md:inline ml-1">Actualiser</span>
            </button>
            <Link href="/publication" className="btn btn-primary">
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Publier</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedDepeches.length > 0 && (
        <div className="sticky top-[57px] md:top-[65px] z-20 -mx-4 md:-mx-6 px-4 md:px-6 py-3 mb-4 bg-cyan-50 border-y border-cyan-200">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4 md:h-5 md:w-5 text-cyan-600" />
              <span className="text-sm font-semibold text-cyan-900">
                {selectedDepeches.length}
              </span>
            </div>
            <div className="flex items-center gap-1.5 md:gap-2">
              <button onClick={() => handlePublish(selectedDepeches)} className="btn btn-primary py-1.5 px-2 md:py-2 md:px-3 text-xs md:text-sm">
                <Send className="h-3.5 w-3.5 md:h-4 md:w-4" />
                <span className="hidden sm:inline ml-1">Publier</span>
              </button>
              <button onClick={handleSchedule} className="btn btn-accent py-1.5 px-2 md:py-2 md:px-3 text-xs md:text-sm">
                <Calendar className="h-3.5 w-3.5 md:h-4 md:w-4" />
                <span className="hidden sm:inline ml-1">Planifier</span>
              </button>
              <button onClick={() => handleArchive(selectedDepeches)} className="btn btn-secondary py-1.5 px-2 md:py-2 md:px-3 text-xs md:text-sm hidden sm:flex">
                <Archive className="h-3.5 w-3.5 md:h-4 md:w-4" />
                <span className="hidden md:inline ml-1">Archiver</span>
              </button>
              <button onClick={clearSelection} className="p-1.5 rounded text-gray-500 hover:bg-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search and filters */}
      <div className="card p-3 md:p-4 mb-4">
        <div className="flex gap-2 md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              placeholder="Rechercher..."
              className="input pl-9 md:pl-10 text-sm"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn('btn shrink-0', showFilters ? 'btn-primary' : 'btn-secondary')}
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">Filtres</span>
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 pt-3 border-t border-gray-100 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Thématique</label>
              <select
                value={filterThematique}
                onChange={(e) => { setFilterThematique(e.target.value); setCurrentPage(1); }}
                className="input text-sm"
              >
                {thematiques.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Entité</label>
              <select
                value={filterEntite}
                onChange={(e) => { setFilterEntite(e.target.value); setCurrentPage(1); }}
                className="input text-sm"
              >
                {entites.map(e => <option key={e} value={e}>{e}</option>)}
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

      {/* Content */}
      <div className="card overflow-hidden">
        {/* Desktop/Tablet table header */}
        <div className="hidden md:grid md:grid-cols-12 gap-2 px-4 py-2.5 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <div className="col-span-1 flex items-center">
            <button onClick={toggleSelectAll} className="p-1 rounded hover:bg-gray-200">
              {allCurrentSelected ? (
                <CheckSquare className="h-4 w-4 text-cyan-600" />
              ) : (
                <Square className="h-4 w-4 text-gray-400" />
              )}
            </button>
          </div>
          <div className="col-span-5">Dépêche</div>
          <div className="col-span-2">Thématique</div>
          <div className="col-span-2">Entité</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* Empty state */}
        {paginatedDepeches.length === 0 ? (
          <div className="px-4 py-12 md:py-16 text-center">
            <FileText className="h-12 w-12 md:h-16 md:w-16 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 font-medium text-sm md:text-base">Aucune dépêche trouvée</p>
            <button onClick={resetFilters} className="mt-3 btn btn-secondary text-sm">
              Réinitialiser
            </button>
          </div>
        ) : (
          <>
            {/* Mobile: Cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {paginatedDepeches.map((depeche) => {
                const isSelected = selectedDepeches.includes(depeche.id);
                return (
                  <div
                    key={depeche.id}
                    className={cn('p-4', isSelected && 'bg-cyan-50/50')}
                  >
                    {/* Card header */}
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleSelect(depeche.id)}
                        className="p-1 rounded shrink-0 mt-0.5"
                      >
                        {isSelected ? (
                          <CheckSquare className="h-5 w-5 text-cyan-600" />
                        ) : (
                          <Square className="h-5 w-5 text-gray-300" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
                          {depeche.titre}
                        </h3>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <span className="badge badge-published text-xs">{depeche.thematique}</span>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {depeche.entite}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {depeche.dateValidation}
                        </p>
                      </div>
                      {/* Context menu */}
                      <div className="relative">
                        <button
                          onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                          className="p-2 rounded-lg text-gray-400 hover:bg-gray-100"
                        >
                          <MoreVertical className="h-5 w-5" />
                        </button>
                        {openMenu === depeche.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                            <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-xl border border-gray-100 z-50 py-1">
                              <button
                                className="dropdown-item w-full"
                                onClick={() => { handlePublish([depeche.id]); setOpenMenu(null); }}
                              >
                                <Send className="h-4 w-4" />
                                Publier
                              </button>
                              <button
                                className="dropdown-item w-full"
                                onClick={() => { handleSchedule(); setOpenMenu(null); }}
                              >
                                <Calendar className="h-4 w-4" />
                                Planifier
                              </button>
                              <button
                                className="dropdown-item w-full"
                                onClick={() => { showToast('Aperçu', 'info'); setOpenMenu(null); }}
                              >
                                <Eye className="h-4 w-4" />
                                Aperçu
                              </button>
                              <hr className="my-1" />
                              <button
                                className="dropdown-item dropdown-item-danger w-full"
                                onClick={() => { handleArchive([depeche.id]); setOpenMenu(null); }}
                              >
                                <Archive className="h-4 w-4" />
                                Archiver
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop/Tablet: Table rows */}
            <div className="hidden md:block divide-y divide-gray-50">
              {paginatedDepeches.map((depeche) => {
                const isSelected = selectedDepeches.includes(depeche.id);
                return (
                  <div
                    key={depeche.id}
                    className={cn(
                      'grid grid-cols-12 gap-2 px-4 py-3 items-center transition-colors',
                      isSelected ? 'bg-cyan-50/70' : 'hover:bg-gray-50/50'
                    )}
                  >
                    <div className="col-span-1">
                      <button onClick={() => toggleSelect(depeche.id)} className="p-1 rounded hover:bg-gray-200">
                        {isSelected ? (
                          <CheckSquare className="h-4 w-4 text-cyan-600" />
                        ) : (
                          <Square className="h-4 w-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                    <div className="col-span-5 min-w-0">
                      <h3 className="font-medium text-gray-900 text-sm truncate">{depeche.titre}</h3>
                      <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {depeche.dateValidation}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <span className="badge badge-published text-xs">{depeche.thematique}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1 text-sm text-gray-600">
                      <Building2 className="h-3.5 w-3.5 text-gray-400" />
                      <span className="truncate">{depeche.entite}</span>
                    </div>
                    <div className="col-span-2 flex items-center justify-end gap-1">
                      <button onClick={() => handlePublish([depeche.id])} className="btn btn-primary py-1.5 px-2.5 text-xs">
                        <Send className="h-3.5 w-3.5" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                          className="p-1.5 rounded text-gray-400 hover:bg-gray-100"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        {openMenu === depeche.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-lg shadow-xl border z-50 py-1">
                              <button className="dropdown-item w-full" onClick={() => { handleSchedule(); setOpenMenu(null); }}>
                                <Calendar className="h-4 w-4" />
                                Planifier
                              </button>
                              <button className="dropdown-item w-full" onClick={() => { showToast('Aperçu', 'info'); setOpenMenu(null); }}>
                                <Eye className="h-4 w-4" />
                                Aperçu
                              </button>
                              <button className="dropdown-item w-full" onClick={() => { showToast('Téléchargé', 'success'); setOpenMenu(null); }}>
                                <Download className="h-4 w-4" />
                                Télécharger
                              </button>
                              <hr className="my-1" />
                              <button className="dropdown-item dropdown-item-danger w-full" onClick={() => { handleArchive([depeche.id]); setOpenMenu(null); }}>
                                <Archive className="h-4 w-4" />
                                Archiver
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-gray-100 bg-gray-50">
            <p className="text-xs md:text-sm text-gray-600">
              Page {currentPage}/{totalPages}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded text-gray-500 hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5) {
                  if (currentPage <= 3) pageNum = i + 1;
                  else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                  else pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={cn(
                      'h-8 w-8 rounded text-sm font-medium',
                      currentPage === pageNum ? 'bg-cyan-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded text-gray-500 hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
