'use client';

/**
 * Page Publication - Admin AVI (Optimisée)
 * - Gestion avancée pour grande quantité de dépêches
 * - Statistiques et indicateurs quantitatifs
 * - Prévisualisation rapide
 * - Tri et filtres avancés
 */

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Send,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  X,
  Search,
  CheckSquare,
  Square,
  Globe,
  Zap,
  Filter,
  ChevronLeft,
  ChevronRight,
  Building2,
  Crown,
  Eye,
  BarChart3,
  TrendingUp,
  RefreshCw,
  ArrowUpDown,
  Tag,
  FileText,
  Minus,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface Depeche {
  id: number;
  titre: string;
  resume: string;
  thematique: string;
  categorie: string;
  entite: string;
  dateValidation: string;
  valideePar: string;
  tags: string[];
}

// Mock data étendu (simulation de 25 dépêches validées)
const mockDepeches: Depeche[] = [
  { id: 1, titre: 'Communiqué sur la politique agricole nationale 2024-2028', resume: 'Le gouvernement annonce un plan quinquennal...', thematique: 'Économie', categorie: 'Communiqué', entite: 'MINADER', dateValidation: '2024-12-13', valideePar: 'Dr. Gabriel Mbairobe', tags: ['Agriculture', 'Développement'] },
  { id: 2, titre: 'Discours du Ministre - Conférence internationale sur le numérique', resume: 'Allocution du Ministre de la Communication...', thematique: 'Politique', categorie: 'Discours', entite: 'MINCOM', dateValidation: '2024-12-13', valideePar: 'M. René Emmanuel Sadi', tags: ['Numérique', 'Innovation'] },
  { id: 3, titre: 'Bilan de la campagne de vaccination anti-COVID - Décembre 2024', resume: 'Rapport mensuel sur l\'évolution de la couverture vaccinale...', thematique: 'Santé', categorie: 'Rapport', entite: 'MINSANTE', dateValidation: '2024-12-12', valideePar: 'Dr. Manaouda Malachie', tags: ['Santé', 'COVID-19'] },
  { id: 4, titre: 'Note sur les réformes du système éducatif', resume: 'Présentation des nouvelles orientations pédagogiques...', thematique: 'Éducation', categorie: 'Note', entite: 'MINESEC', dateValidation: '2024-12-12', valideePar: 'Prof. Laurent Etoundi', tags: ['Éducation', 'Réforme'] },
  { id: 5, titre: 'Annonce des infrastructures prioritaires 2025', resume: 'Le Ministère des Travaux Publics dévoile la liste...', thematique: 'Économie', categorie: 'Annonce', entite: 'MINTP', dateValidation: '2024-12-11', valideePar: 'Ing. Emmanuel Nganou', tags: ['Infrastructure', 'Routes'] },
  { id: 6, titre: 'Préparation de la CAN 2025 - État d\'avancement', resume: 'Point de situation sur les préparatifs...', thematique: 'Sport', categorie: 'Communiqué', entite: 'MINSEP', dateValidation: '2024-12-11', valideePar: 'M. René Emmanuel Sadi', tags: ['Sport', 'CAN 2025'] },
  { id: 7, titre: 'Rapport trimestriel sur les finances publiques Q4 2024', resume: 'Analyse détaillée de l\'exécution budgétaire...', thematique: 'Économie', categorie: 'Rapport', entite: 'MINFI', dateValidation: '2024-12-10', valideePar: 'Dr. Gabriel Mbairobe', tags: ['Finance', 'Budget'] },
  { id: 8, titre: 'Programme national de reboisement 2025', resume: 'Lancement de la campagne de reforestation...', thematique: 'Environnement', categorie: 'Annonce', entite: 'MINEPDED', dateValidation: '2024-12-10', valideePar: 'Prof. Laurent Etoundi', tags: ['Environnement', 'Reboisement'] },
  { id: 9, titre: 'Décret sur la réglementation du commerce extérieur', resume: 'Nouvelles dispositions concernant les exportations...', thematique: 'Économie', categorie: 'Décret', entite: 'MINCOMMERCE', dateValidation: '2024-12-09', valideePar: 'Ing. Emmanuel Nganou', tags: ['Commerce', 'Réglementation'] },
  { id: 10, titre: 'Concours d\'entrée dans les écoles de formation - Session 2025', resume: 'Calendrier et modalités des concours administratifs...', thematique: 'Éducation', categorie: 'Annonce', entite: 'MINFOPRA', dateValidation: '2024-12-09', valideePar: 'Dr. Manaouda Malachie', tags: ['Emploi', 'Concours'] },
  { id: 11, titre: 'Politique culturelle nationale - Orientations 2025', resume: 'Présentation des axes prioritaires pour la promotion...', thematique: 'Culture', categorie: 'Note', entite: 'MINCOM', dateValidation: '2024-12-08', valideePar: 'M. René Emmanuel Sadi', tags: ['Culture', 'Patrimoine'] },
  { id: 12, titre: 'Mesures sociales en faveur des populations vulnérables', resume: 'Annonce d\'un nouveau programme d\'aide sociale...', thematique: 'Social', categorie: 'Communiqué', entite: 'MINSANTE', dateValidation: '2024-12-08', valideePar: 'Dr. Manaouda Malachie', tags: ['Social', 'Aide'] },
  { id: 13, titre: 'Bilan agricole de la saison 2024', resume: 'Résultats de la campagne agricole...', thematique: 'Économie', categorie: 'Rapport', entite: 'MINADER', dateValidation: '2024-12-07', valideePar: 'Dr. Gabriel Mbairobe', tags: ['Agriculture', 'Bilan'] },
  { id: 14, titre: 'Renforcement du système de santé - Plan d\'action', resume: 'Stratégie pour améliorer l\'accès aux soins...', thematique: 'Santé', categorie: 'Note', entite: 'MINSANTE', dateValidation: '2024-12-07', valideePar: 'Dr. Manaouda Malachie', tags: ['Santé', 'Infrastructure'] },
  { id: 15, titre: 'Discours à l\'occasion de la Journée nationale', resume: 'Allocution officielle du Ministre...', thematique: 'Politique', categorie: 'Discours', entite: 'MINCOM', dateValidation: '2024-12-06', valideePar: 'M. René Emmanuel Sadi', tags: ['Politique', 'Cérémonie'] },
  { id: 16, titre: 'Nouvelles normes environnementales pour les industries', resume: 'Réglementation renforcée pour la protection...', thematique: 'Environnement', categorie: 'Décret', entite: 'MINEPDED', dateValidation: '2024-12-06', valideePar: 'Prof. Laurent Etoundi', tags: ['Environnement', 'Industrie'] },
  { id: 17, titre: 'Programme de modernisation des routes nationales', resume: 'Plan quinquennal pour la réhabilitation du réseau...', thematique: 'Économie', categorie: 'Annonce', entite: 'MINTP', dateValidation: '2024-12-05', valideePar: 'Ing. Emmanuel Nganou', tags: ['Routes', 'Infrastructure'] },
  { id: 18, titre: 'Résultats des examens nationaux - Session 2024', resume: 'Publication des résultats du baccalauréat...', thematique: 'Éducation', categorie: 'Communiqué', entite: 'MINESEC', dateValidation: '2024-12-05', valideePar: 'Prof. Laurent Etoundi', tags: ['Éducation', 'Examens'] },
  { id: 19, titre: 'Promotion du tourisme national', resume: 'Stratégie de développement du secteur touristique...', thematique: 'Culture', categorie: 'Note', entite: 'MINCOM', dateValidation: '2024-12-04', valideePar: 'M. René Emmanuel Sadi', tags: ['Tourisme', 'Culture'] },
  { id: 20, titre: 'Lutte contre le chômage des jeunes - Nouvelles initiatives', resume: 'Programmes d\'insertion professionnelle...', thematique: 'Social', categorie: 'Annonce', entite: 'MINFOPRA', dateValidation: '2024-12-04', valideePar: 'Dr. Gabriel Mbairobe', tags: ['Emploi', 'Jeunesse'] },
  { id: 21, titre: 'Coopération internationale - Accords signés', resume: 'Partenariats stratégiques avec les organisations...', thematique: 'Politique', categorie: 'Communiqué', entite: 'MINCOM', dateValidation: '2024-12-03', valideePar: 'M. René Emmanuel Sadi', tags: ['Coopération', 'International'] },
  { id: 22, titre: 'Sécurité alimentaire - État des lieux', resume: 'Analyse de la situation alimentaire...', thematique: 'Santé', categorie: 'Rapport', entite: 'MINADER', dateValidation: '2024-12-03', valideePar: 'Dr. Gabriel Mbairobe', tags: ['Alimentation', 'Sécurité'] },
  { id: 23, titre: 'Festival des arts et de la culture - Édition 2024', resume: 'Programme et activités du festival national...', thematique: 'Culture', categorie: 'Annonce', entite: 'MINCOM', dateValidation: '2024-12-02', valideePar: 'M. René Emmanuel Sadi', tags: ['Culture', 'Festival'] },
  { id: 24, titre: 'Électrification rurale - Avancées du programme', resume: 'Bilan des travaux d\'électrification...', thematique: 'Économie', categorie: 'Rapport', entite: 'MINTP', dateValidation: '2024-12-02', valideePar: 'Ing. Emmanuel Nganou', tags: ['Énergie', 'Rural'] },
  { id: 25, titre: 'Politique de logement social', resume: 'Plan de construction de logements sociaux...', thematique: 'Social', categorie: 'Note', entite: 'MINTP', dateValidation: '2024-12-01', valideePar: 'Ing. Emmanuel Nganou', tags: ['Logement', 'Social'] },
];

const thematiques = ['Toutes', 'Économie', 'Politique', 'Santé', 'Éducation', 'Sport', 'Culture', 'Environnement', 'Social'];
const entites = ['Toutes', 'MINADER', 'MINCOM', 'MINSANTE', 'MINESEC', 'MINTP', 'MINSEP', 'MINFI', 'MINEPDED', 'MINCOMMERCE', 'MINFOPRA'];
const categories = ['Toutes', 'Communiqué', 'Discours', 'Rapport', 'Note', 'Annonce', 'Décret'];

interface Audience {
  id: string;
  label: string;
  description: string;
  icon: typeof Users;
  color: string;
  bgColor: string;
  estimatedReach: number;
}

const audiences: Audience[] = [
  { id: 'public', label: 'Public', description: 'Visible par tous les visiteurs', icon: Globe, color: 'text-cyan-600', bgColor: 'bg-cyan-50', estimatedReach: 50000 },
  { id: 'subscribers', label: 'Abonnés', description: 'Utilisateurs avec un compte actif', icon: Users, color: 'text-emerald-600', bgColor: 'bg-emerald-50', estimatedReach: 2847 },
  { id: 'premium', label: 'Premium', description: 'Abonnés premium uniquement', icon: Zap, color: 'text-amber-600', bgColor: 'bg-amber-50', estimatedReach: 645 },
  { id: 'vip', label: 'VIP', description: 'Partenaires et officiels', icon: Crown, color: 'text-purple-600', bgColor: 'bg-purple-50', estimatedReach: 127 },
];

const ITEMS_PER_PAGE = 8;

export default function PublicationPage() {
  const router = useRouter();
  const { showToast } = useToast();

  // Selection
  const [selectedDepeches, setSelectedDepeches] = useState<number[]>([]);
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>(['public']);
  const [publicationMode, setPublicationMode] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [showConfig, setShowConfig] = useState(false); // For mobile

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterThematique, setFilterThematique] = useState('Toutes');
  const [filterEntite, setFilterEntite] = useState('Toutes');
  const [filterCategorie, setFilterCategorie] = useState('Toutes');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'date' | 'titre'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Preview
  const [previewDepeche, setPreviewDepeche] = useState<Depeche | null>(null);

  // Filtered depeches
  const filteredDepeches = useMemo(() => {
    const result = mockDepeches.filter(d => {
      const matchesSearch = d.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            d.resume.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesThematique = filterThematique === 'Toutes' || d.thematique === filterThematique;
      const matchesEntite = filterEntite === 'Toutes' || d.entite === filterEntite;
      const matchesCategorie = filterCategorie === 'Toutes' || d.categorie === filterCategorie;
      return matchesSearch && matchesThematique && matchesEntite && matchesCategorie;
    });

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'titre') {
        comparison = a.titre.localeCompare(b.titre);
      } else {
        comparison = new Date(a.dateValidation).getTime() - new Date(b.dateValidation).getTime();
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, filterThematique, filterEntite, filterCategorie, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredDepeches.length / ITEMS_PER_PAGE);
  const paginatedDepeches = filteredDepeches.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handlers
  const toggleDepeche = (id: number) => {
    setSelectedDepeches(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    const ids = paginatedDepeches.map(d => d.id);
    const allSelected = ids.every(id => selectedDepeches.includes(id));
    if (allSelected) {
      setSelectedDepeches(prev => prev.filter(id => !ids.includes(id)));
    } else {
      setSelectedDepeches(prev => [...new Set([...prev, ...ids])]);
    }
  };

  const selectAllFiltered = () => {
    setSelectedDepeches(filteredDepeches.map(d => d.id));
    showToast(`${filteredDepeches.length} dépêches sélectionnées`, 'info');
  };

  const clearSelection = () => {
    setSelectedDepeches([]);
  };

  const toggleAudience = (id: string) => {
    setSelectedAudiences(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) {
          showToast('Au moins une audience requise', 'warning');
          return prev;
        }
        return prev.filter(a => a !== id);
      }
      return [...prev, id];
    });
  };

  const handleSort = (column: 'date' | 'titre') => {
    if (sortBy === column) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterThematique('Toutes');
    setFilterEntite('Toutes');
    setFilterCategorie('Toutes');
    setCurrentPage(1);
  };

  const handlePublish = async () => {
    if (selectedDepeches.length === 0) {
      showToast('Sélectionnez des dépêches', 'warning');
      return;
    }
    if (publicationMode === 'scheduled' && (!scheduledDate || !scheduledTime)) {
      showToast('Date et heure requises', 'warning');
      return;
    }

    setIsPublishing(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsPublishing(false);

    showToast(
      publicationMode === 'immediate' ? 'Publication réussie' : 'Planification réussie',
      'success',
      `${selectedDepeches.length} dépêche(s) ${publicationMode === 'immediate' ? 'publiée(s)' : 'planifiée(s)'}`
    );
    router.push(publicationMode === 'immediate' ? '/depeches/publiees' : '/depeches/planifiees');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short'
    });
  };

  // Selection status
  const allSelected = paginatedDepeches.length > 0 && 
    paginatedDepeches.every(d => selectedDepeches.includes(d.id));
  const someSelected = paginatedDepeches.some(d => selectedDepeches.includes(d.id)) && !allSelected;

  const activeFiltersCount = [
    filterThematique !== 'Toutes',
    filterEntite !== 'Toutes',
    filterCategorie !== 'Toutes',
  ].filter(Boolean).length;

  // Estimated reach
  const estimatedReach = selectedAudiences.reduce((acc, id) => {
    const audience = audiences.find(a => a.id === id);
    return acc + (audience?.estimatedReach || 0);
  }, 0);

  // Stats
  const stats = {
    disponibles: mockDepeches.length,
    selectionned: selectedDepeches.length,
    audiences: selectedAudiences.length,
    reach: estimatedReach,
  };

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Publication' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Publier des dépêches</h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredDepeches.length} dépêche(s) validée(s) disponible(s)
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

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-50">
              <FileText className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.disponibles}</p>
              <p className="text-xs text-gray-500">Disponibles</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-50">
              <CheckSquare className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.selectionned}</p>
              <p className="text-xs text-gray-500">Sélectionnées</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-50">
              <Users className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.audiences}</p>
              <p className="text-xs text-gray-500">Audiences ciblées</p>
            </div>
          </div>
        </div>
        <div className="card p-4 bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-100">
              <TrendingUp className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-900">{estimatedReach.toLocaleString()}</p>
              <p className="text-xs text-cyan-700">Portée estimée</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Selection counter + Config toggle */}
      {selectedDepeches.length > 0 && (
        <div className="sticky top-[65px] z-20 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 mb-4 bg-cyan-50 border-y border-cyan-200 lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-cyan-600" />
              <span className="font-semibold text-cyan-900">
                {selectedDepeches.length} sélectionnée(s)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="btn btn-primary py-2 text-sm"
              >
                {showConfig ? 'Liste' : 'Config'}
              </button>
              <button onClick={clearSelection} className="p-2 text-gray-500 hover:bg-white rounded">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={cn(
        'grid gap-6',
        showConfig ? 'lg:grid-cols-3' : 'lg:grid-cols-3'
      )}>
        {/* Left: Depeche list */}
        <div className={cn(
          'lg:col-span-2 space-y-4',
          showConfig && 'hidden lg:block'
        )}>
          {/* Search & Filters */}
          <div className="card p-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="Rechercher par titre ou contenu..."
                  className="input pl-9 text-sm"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn('btn shrink-0', showFilters ? 'btn-primary' : 'btn-secondary')}
              >
                <Filter className="h-4 w-4" />
                {activeFiltersCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-100 grid gap-3 sm:grid-cols-3 md:grid-cols-4 animate-fade-in">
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
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Catégorie</label>
                  <select
                    value={filterCategorie}
                    onChange={(e) => { setFilterCategorie(e.target.value); setCurrentPage(1); }}
                    className="input text-sm"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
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

          {/* Actions bar */}
          {filteredDepeches.length > 0 && (
            <div className="flex items-center justify-between px-1">
              <button
                onClick={toggleSelectAll}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
              >
                {allSelected ? (
                  <CheckSquare className="h-4 w-4 text-cyan-600" />
                ) : someSelected ? (
                  <Minus className="h-4 w-4 text-cyan-600" />
                ) : (
                  <Square className="h-4 w-4 text-gray-400" />
                )}
                Sélectionner la page
              </button>
              <button
                onClick={selectAllFiltered}
                className="text-sm text-cyan-600 hover:underline"
              >
                Sélectionner les {filteredDepeches.length} résultats
              </button>
            </div>
          )}

          {/* Depeche list */}
          <div className="card overflow-hidden">
            {/* Table header - Desktop */}
            <div className="hidden md:flex items-center px-4 py-3 bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase">
              <div className="w-10" />
              <div className="flex-1">
                <button
                  onClick={() => handleSort('titre')}
                  className="flex items-center gap-1 hover:text-gray-700"
                >
                  Dépêche
                  {sortBy === 'titre' && <ArrowUpDown className="h-3 w-3" />}
                </button>
              </div>
              <div className="w-32">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-1 hover:text-gray-700"
                >
                  Validation
                  {sortBy === 'date' && <ArrowUpDown className="h-3 w-3" />}
                </button>
              </div>
              <div className="w-20 text-right">Actions</div>
            </div>

            {/* Items */}
            {paginatedDepeches.length === 0 ? (
              <div className="p-16 text-center">
                <FileText className="h-16 w-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Aucune dépêche trouvée</p>
                <p className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche</p>
                <button onClick={resetFilters} className="mt-4 btn btn-secondary">
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {paginatedDepeches.map(d => {
                  const isSelected = selectedDepeches.includes(d.id);
                  return (
                    <div
                      key={d.id}
                      onClick={() => toggleDepeche(d.id)}
                      className={cn(
                        'p-4 cursor-pointer transition-colors hover:bg-gray-50',
                        isSelected && 'bg-cyan-50/70'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="pt-0.5">
                          {isSelected ? (
                            <CheckSquare className="h-5 w-5 text-cyan-600" />
                          ) : (
                            <Square className="h-5 w-5 text-gray-300" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 line-clamp-2">{d.titre}</h3>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-1 hidden md:block">{d.resume}</p>
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className="badge badge-info">{d.thematique}</span>
                            <span className="badge bg-purple-100 text-purple-700">{d.categorie}</span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {d.entite}
                            </span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Validée {formatDate(d.dateValidation)}
                            </span>
                          </div>
                          {d.tags && d.tags.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1 mt-2">
                              {d.tags.map(tag => (
                                <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">
                                  <Tag className="h-2.5 w-2.5" />
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); setPreviewDepeche(d); }}
                          className="btn btn-ghost btn-sm hidden md:flex"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
                <span className="text-sm text-gray-600">
                  Page {currentPage} sur {totalPages} • {filteredDepeches.length} résultat(s)
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="btn btn-ghost btn-sm"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="btn btn-ghost btn-sm"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Configuration panel - Compact */}
        <div className={cn(
          'space-y-4',
          !showConfig && 'hidden lg:block'
        )}>
          {/* All-in-one compact card */}
          <div className="card overflow-hidden sticky top-[80px]">
            {/* Header avec stats */}
            <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 border-b border-cyan-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Configuration</h3>
                <div className="flex items-center gap-2 text-xs">
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/70">
                    <FileText className="h-3 w-3 text-gray-600" />
                    <span className="font-bold text-gray-900">{selectedDepeches.length}</span>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/70">
                    <TrendingUp className="h-3 w-3 text-cyan-600" />
                    <span className="font-bold text-cyan-900">{estimatedReach.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              {/* Mode selector - Compact tabs */}
              <div className="flex gap-1 p-1 bg-white rounded-lg">
                <button
                  onClick={() => setPublicationMode('immediate')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all',
                    publicationMode === 'immediate'
                      ? 'bg-cyan-500 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  <Send className="h-4 w-4" />
                  Immédiat
                </button>
                <button
                  onClick={() => setPublicationMode('scheduled')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all',
                    publicationMode === 'scheduled'
                      ? 'bg-cyan-500 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  <Calendar className="h-4 w-4" />
                  Planifié
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Date/Time picker - Only if scheduled */}
              {publicationMode === 'scheduled' && (
                <div className="pb-4 border-b border-gray-100 animate-fade-in">
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Date et heure</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="input text-sm"
                      placeholder="Date"
                    />
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="input text-sm"
                      placeholder="Heure"
                    />
                  </div>
                </div>
              )}

              {/* Audiences - Compact grid */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Audiences ({selectedAudiences.length})
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {audiences.map(a => {
                    const Icon = a.icon;
                    const isSelected = selectedAudiences.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        onClick={() => toggleAudience(a.id)}
                        className={cn(
                          'flex flex-col items-center gap-1 p-2.5 rounded-lg border-2 transition-all',
                          isSelected
                            ? 'border-cyan-500 bg-cyan-50'
                            : 'border-gray-200 hover:border-gray-300'
                        )}
                      >
                        {isSelected ? (
                          <CheckCircle className="h-5 w-5 text-cyan-600" />
                        ) : (
                          <Icon className={cn('h-5 w-5', a.color)} />
                        )}
                        <span className={cn(
                          'text-xs font-medium text-center',
                          isSelected ? 'text-cyan-900' : 'text-gray-700'
                        )}>
                          {a.label}
                        </span>
                        <span className="text-[10px] text-gray-500">
                          ~{(a.estimatedReach / 1000).toFixed(0)}k
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Sélectionnez une ou plusieurs audiences cibles
                </p>
              </div>
            </div>

            {/* Action button - Sticky at bottom */}
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <button
                onClick={handlePublish}
                disabled={selectedDepeches.length === 0 || isPublishing}
                className={cn(
                  'w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all',
                  selectedDepeches.length > 0
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                )}
              >
                {isPublishing ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {publicationMode === 'immediate' ? 'Publication...' : 'Planification...'}
                  </>
                ) : (
                  <>
                    {publicationMode === 'immediate' ? <Send className="h-5 w-5" /> : <Calendar className="h-5 w-5" />}
                    {selectedDepeches.length > 0 ? (
                      <span>
                        {publicationMode === 'immediate' ? 'Publier maintenant' : 'Planifier'} ({selectedDepeches.length})
                      </span>
                    ) : (
                      <span>Sélectionnez des dépêches</span>
                    )}
                  </>
                )}
              </button>
              
              {/* Quick info */}
              {selectedDepeches.length > 0 && (
                <div className="flex items-center justify-center gap-3 mt-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {selectedAudiences.length} audience(s)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {estimatedReach.toLocaleString()} personnes
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick tips */}
          <div className="card p-3 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <div className="flex gap-2">
              <div className="shrink-0">
                <div className="p-1.5 rounded-full bg-amber-100">
                  <BarChart3 className="h-4 w-4 text-amber-600" />
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-amber-900">Publication optimale</p>
                <p className="text-[11px] text-amber-700 mt-0.5 leading-relaxed">
                  Pour une meilleure portée, publiez entre 8h-10h ou 17h-19h
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewDepeche && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setPreviewDepeche(null)} />
          <div className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl z-50 bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="p-6 max-h-[80vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 pr-8">{previewDepeche.titre}</h2>
                <button
                  onClick={() => setPreviewDepeche(null)}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge badge-info">{previewDepeche.thematique}</span>
                <span className="badge bg-purple-100 text-purple-700">{previewDepeche.categorie}</span>
                <span className="text-xs text-gray-500">
                  {previewDepeche.entite} • Validée {formatDate(previewDepeche.dateValidation)}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">{previewDepeche.resume}</p>
              {previewDepeche.tags && previewDepeche.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {previewDepeche.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600">
                      <Tag className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-6 pt-4 border-t border-gray-100 text-sm text-gray-500">
                Validée par {previewDepeche.valideePar}
              </div>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
}
