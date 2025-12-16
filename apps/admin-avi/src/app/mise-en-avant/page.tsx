'use client';

/**
 * Page Mise en avant - Admin AVI
 * Gestion de la visibilité éditoriale du portail public
 * Hero, Carrousels, Blocs éditoriaux - Réordonnables
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Star,
  Plus,
  GripVertical,
  Eye,
  EyeOff,
  Trash2,
  ChevronDown,
  Search,
  Calendar,
  LayoutGrid,
  List,
  CheckCircle,
  X,
  Save,
  Sparkles,
  Layers,
  ArrowUp,
  ArrowDown,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@avi/ui';

// Types
type SectionType = 'hero' | 'carousel' | 'bloc';

interface Section {
  id: string;
  type: SectionType;
  name: string;
  isActive: boolean;
  order: number;
  scheduledStart?: string;
  scheduledEnd?: string;
  data: HeroData | CarouselData | BlocData;
}

interface HeroData {
  selectedDepeche: MockDepeche | null;
}

interface CarouselData {
  depeches: MockDepeche[];
  maxItems: number;
  audience: string;
}

interface BlocData {
  title: string;
  depeches: MockDepeche[];
  filterThematique?: string;
  filterCategorie?: string;
  displayMode: 'list' | 'grid';
  audience: string;
}

interface MockDepeche {
  id: number;
  titre: string;
  resume: string;
  thematique: string;
  categorie: string;
  datePublication: string;
  audience: string;
  image?: string;
}

// Mock data
const mockDepeches: MockDepeche[] = [
  { id: 1, titre: 'Communiqué sur la politique agricole nationale 2024-2028', resume: 'Le gouvernement annonce un plan quinquennal ambitieux pour moderniser le secteur agricole...', thematique: 'Économie', categorie: 'Communiqué officiel', datePublication: '13/12/2024', audience: 'Public' },
  { id: 2, titre: 'Discours du Ministre - Conférence internationale sur le numérique', resume: 'Allocution du Ministre de la Communication lors de la conférence régionale...', thematique: 'Politique', categorie: 'Discours', datePublication: '13/12/2024', audience: 'Public' },
  { id: 3, titre: 'Bilan de la campagne de vaccination anti-COVID - Décembre 2024', resume: 'Rapport mensuel sur l\'évolution de la couverture vaccinale dans les 10 régions...', thematique: 'Santé', categorie: 'Rapport', datePublication: '12/12/2024', audience: 'Public' },
  { id: 4, titre: 'Préparation de la CAN 2025 - État d\'avancement', resume: 'Point de situation sur les préparatifs de la Coupe d\'Afrique des Nations...', thematique: 'Sport', categorie: 'Communiqué officiel', datePublication: '11/12/2024', audience: 'Public' },
  { id: 5, titre: 'Réformes du système éducatif 2025', resume: 'Nouvelles orientations pédagogiques pour l\'année scolaire...', thematique: 'Éducation', categorie: 'Note officielle', datePublication: '10/12/2024', audience: 'Public' },
  { id: 6, titre: 'Programme national de reboisement', resume: 'Lancement de la campagne de reforestation avec un objectif de 10 millions d\'arbres...', thematique: 'Environnement', categorie: 'Annonce', datePublication: '09/12/2024', audience: 'Abonnés' },
];

const initialSections: Section[] = [
  {
    id: 'hero-1',
    type: 'hero',
    name: 'Hero principal',
    isActive: true,
    order: 0,
    data: { selectedDepeche: mockDepeches[0] } as HeroData,
  },
  {
    id: 'carousel-1',
    type: 'carousel',
    name: 'Actualités gouvernementales',
    isActive: true,
    order: 1,
    data: { depeches: [mockDepeches[1], mockDepeches[2], mockDepeches[3]], maxItems: 5, audience: 'Public' } as CarouselData,
  },
  {
    id: 'bloc-1',
    type: 'bloc',
    name: 'Santé & Social',
    isActive: true,
    order: 2,
    data: { title: 'Santé & Social', depeches: [mockDepeches[2]], filterThematique: 'Santé', displayMode: 'grid', audience: 'Public' } as BlocData,
  },
  {
    id: 'bloc-2',
    type: 'bloc',
    name: 'Sport & Culture',
    isActive: false,
    order: 3,
    data: { title: 'Sport & Culture', depeches: [mockDepeches[3]], filterThematique: 'Sport', displayMode: 'list', audience: 'Public' } as BlocData,
  },
];

const thematiques = ['Économie', 'Politique', 'Santé', 'Éducation', 'Sport', 'Culture', 'Environnement'];
// const categories = ['Communiqué officiel', 'Discours', 'Rapport', 'Note officielle', 'Annonce'];
const audiences = ['Public', 'Abonnés', 'Premium', 'VIP'];

export default function MiseEnAvantPage() {
  const { showToast } = useToast();
  const [sections, setSections] = useState<Section[]>(initialSections);
  const [expandedSection, setExpandedSection] = useState<string | null>('hero-1');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDepecheSelector, setShowDepecheSelector] = useState<{ sectionId: string; multi: boolean } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Sort sections by order
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  // Move section up/down
  const moveSection = (id: string, direction: 'up' | 'down') => {
    setSections(prev => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex(s => s.id === id);
      if (direction === 'up' && index > 0) {
        const temp = sorted[index].order;
        sorted[index].order = sorted[index - 1].order;
        sorted[index - 1].order = temp;
      } else if (direction === 'down' && index < sorted.length - 1) {
        const temp = sorted[index].order;
        sorted[index].order = sorted[index + 1].order;
        sorted[index + 1].order = temp;
      }
      return sorted;
    });
    setHasChanges(true);
  };

  // Toggle section active state
  const toggleSection = (id: string) => {
    setSections(prev =>
      prev.map(s => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
    setHasChanges(true);
    const section = sections.find(s => s.id === id);
    showToast(
      section?.isActive ? 'Section désactivée' : 'Section activée',
      section?.isActive ? 'warning' : 'success'
    );
  };

  // Delete section
  const deleteSection = (id: string) => {
    if (sections.find(s => s.id === id)?.type === 'hero' && sections.filter(s => s.type === 'hero').length === 1) {
      showToast('Impossible de supprimer', 'error', 'Au moins un Hero est requis');
      return;
    }
    setSections(prev => prev.filter(s => s.id !== id));
    setHasChanges(true);
    showToast('Section supprimée', 'info');
  };

  // Add new section
  const addSection = (type: SectionType) => {
    const newId = `${type}-${Date.now()}`;
    const newOrder = Math.max(...sections.map(s => s.order)) + 1;
    
    let newSection: Section;
    if (type === 'hero') {
      newSection = {
        id: newId,
        type: 'hero',
        name: 'Nouveau Hero',
        isActive: false,
        order: newOrder,
        data: { selectedDepeche: null } as HeroData,
      };
    } else if (type === 'carousel') {
      newSection = {
        id: newId,
        type: 'carousel',
        name: 'Nouveau Carrousel',
        isActive: false,
        order: newOrder,
        data: { depeches: [], maxItems: 5, audience: 'Public' } as CarouselData,
      };
    } else {
      newSection = {
        id: newId,
        type: 'bloc',
        name: 'Nouveau Bloc',
        isActive: false,
        order: newOrder,
        data: { title: 'Nouveau Bloc', depeches: [], displayMode: 'grid', audience: 'Public' } as BlocData,
      };
    }
    
    setSections(prev => [...prev, newSection]);
    setExpandedSection(newId);
    setShowAddModal(false);
    setHasChanges(true);
    showToast('Section ajoutée', 'success');
  };

  // Update section
  const updateSection = (id: string, updates: Partial<Section>) => {
    setSections(prev =>
      prev.map(s => (s.id === id ? { ...s, ...updates } : s))
    );
    setHasChanges(true);
  };

  // Select depeche for section
  const selectDepeche = (sectionId: string, depeche: MockDepeche, multi: boolean) => {
    setSections(prev =>
      prev.map(s => {
        if (s.id !== sectionId) return s;
        
        if (s.type === 'hero') {
          return { ...s, data: { ...s.data, selectedDepeche: depeche } };
        } else if (s.type === 'carousel') {
          const carouselData = s.data as CarouselData;
          const exists = carouselData.depeches.some(d => d.id === depeche.id);
          if (exists) {
            return { ...s, data: { ...carouselData, depeches: carouselData.depeches.filter(d => d.id !== depeche.id) } };
          }
          return { ...s, data: { ...carouselData, depeches: [...carouselData.depeches, depeche] } };
        } else {
          const blocData = s.data as BlocData;
          const exists = blocData.depeches.some(d => d.id === depeche.id);
          if (exists) {
            return { ...s, data: { ...blocData, depeches: blocData.depeches.filter(d => d.id !== depeche.id) } };
          }
          return { ...s, data: { ...blocData, depeches: [...blocData.depeches, depeche] } };
        }
      })
    );
    setHasChanges(true);
    
    if (!multi) {
      setShowDepecheSelector(null);
    }
  };

  // Filter depeches for selector
  const filteredDepeches = mockDepeches.filter(d =>
    d.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.thematique.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.categorie.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Save
  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setHasChanges(false);
    showToast('Configuration enregistrée', 'success', 'Les modifications seront visibles sur le portail public');
  };

  // Get section icon
  const getSectionIcon = (type: SectionType) => {
    switch (type) {
      case 'hero': return Sparkles;
      case 'carousel': return Layers;
      case 'bloc': return LayoutGrid;
    }
  };

  const getSectionColor = (type: SectionType) => {
    switch (type) {
      case 'hero': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'carousel': return 'bg-cyan-50 border-cyan-200 text-cyan-700';
      case 'bloc': return 'bg-purple-50 border-purple-200 text-purple-700';
    }
  };

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Diffusion' },
        { label: 'Mise en avant' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Mise en avant</h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez la visibilité éditoriale du portail public
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Aperçu', 'info', 'Ouverture du portail public en mode prévisualisation...')}
            className="btn btn-secondary"
          >
            <ExternalLink className="h-4 w-4" />
            Aperçu portail
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4" />
            Ajouter une section
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <Star className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900">
              Cette page orchestre l'affichage du portail public
            </p>
            <p className="text-xs text-blue-700 mt-0.5">
              Réordonnez les sections par glisser-déposer ou utilisez les flèches. L'ordre ici reflète l'ordre d'affichage sur avi.gov.cm
            </p>
          </div>
        </div>
      </div>

      {/* Sections list */}
      <div className="space-y-4">
        {sortedSections.map((section, index) => {
          const Icon = getSectionIcon(section.type);
          const isExpanded = expandedSection === section.id;
          const colorClass = getSectionColor(section.type);

          return (
            <div
              key={section.id}
              className={cn(
                'card overflow-hidden transition-all',
                !section.isActive && 'opacity-60'
              )}
            >
              {/* Section header */}
              <div className={cn(
                'px-4 py-3 flex items-center gap-3 cursor-pointer',
                isExpanded ? 'bg-gray-50 border-b border-gray-100' : ''
              )}
              onClick={() => setExpandedSection(isExpanded ? null : section.id)}
              >
                {/* Drag handle & order */}
                <div className="flex items-center gap-2 shrink-0">
                  <GripVertical className="h-5 w-5 text-gray-300" />
                  <div className="flex flex-col gap-0.5">
                    <button
                      onClick={(e) => { e.stopPropagation(); moveSection(section.id, 'up'); }}
                      disabled={index === 0}
                      className={cn('p-0.5 rounded', index === 0 ? 'text-gray-200' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100')}
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); moveSection(section.id, 'down'); }}
                      disabled={index === sortedSections.length - 1}
                      className={cn('p-0.5 rounded', index === sortedSections.length - 1 ? 'text-gray-200' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100')}
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Type badge */}
                <span className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border', colorClass)}>
                  <Icon className="h-3.5 w-3.5" />
                  {section.type === 'hero' ? 'Hero' : section.type === 'carousel' ? 'Carrousel' : 'Bloc'}
                </span>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{section.name}</h3>
                  {section.type === 'hero' && (section.data as HeroData).selectedDepeche && (
                    <p className="text-xs text-gray-500 truncate">
                      {(section.data as HeroData).selectedDepeche?.titre}
                    </p>
                  )}
                  {section.type === 'carousel' && (
                    <p className="text-xs text-gray-500">
                      {(section.data as CarouselData).depeches.length} dépêche(s)
                    </p>
                  )}
                  {section.type === 'bloc' && (
                    <p className="text-xs text-gray-500">
                      {(section.data as BlocData).depeches.length} dépêche(s) • {(section.data as BlocData).displayMode === 'grid' ? 'Grille' : 'Liste'}
                    </p>
                  )}
                </div>

                {/* Status */}
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  section.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                )}>
                  {section.isActive ? 'Actif' : 'Inactif'}
                </span>

                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleSection(section.id); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    title={section.isActive ? 'Désactiver' : 'Activer'}
                  >
                    {section.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteSection(section.id); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <ChevronDown className={cn('h-5 w-5 text-gray-400 transition-transform', isExpanded && 'rotate-180')} />
                </div>
              </div>

              {/* Expanded content */}
              {isExpanded && (
                <div className="p-4 animate-fade-in">
                  {/* Name edit */}
                  <div className="mb-4">
                    <label className="block text-xs font-medium text-gray-600 mb-1">Nom interne</label>
                    <input
                      type="text"
                      value={section.name}
                      onChange={(e) => updateSection(section.id, { name: e.target.value })}
                      className="input"
                    />
                  </div>

                  {/* Hero specific */}
                  {section.type === 'hero' && (
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">Dépêche mise en avant</label>
                      {(section.data as HeroData).selectedDepeche ? (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900">{(section.data as HeroData).selectedDepeche?.titre}</h4>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{(section.data as HeroData).selectedDepeche?.resume}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                <span>{(section.data as HeroData).selectedDepeche?.thematique}</span>
                                <span>•</span>
                                <span>{(section.data as HeroData).selectedDepeche?.datePublication}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => setShowDepecheSelector({ sectionId: section.id, multi: false })}
                              className="btn btn-secondary btn-sm shrink-0 ml-4"
                            >
                              Changer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowDepecheSelector({ sectionId: section.id, multi: false })}
                          className="w-full p-8 rounded-xl border-2 border-dashed border-gray-200 text-gray-500 hover:border-amber-300 hover:text-amber-600 transition-colors"
                        >
                          <Sparkles className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-medium">Sélectionner une dépêche</p>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Carousel specific */}
                  {section.type === 'carousel' && (
                    <div className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Limite d'éléments</label>
                          <input
                            type="number"
                            value={(section.data as CarouselData).maxItems}
                            onChange={(e) => updateSection(section.id, { data: { ...section.data, maxItems: parseInt(e.target.value) || 5 } })}
                            min={1}
                            max={10}
                            className="input w-24"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Audience cible</label>
                          <select
                            value={(section.data as CarouselData).audience}
                            onChange={(e) => updateSection(section.id, { data: { ...section.data, audience: e.target.value } })}
                            className="input"
                          >
                            {audiences.map(a => <option key={a} value={a}>{a}</option>)}
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-medium text-gray-600">Dépêches ({(section.data as CarouselData).depeches.length})</label>
                          <button
                            onClick={() => setShowDepecheSelector({ sectionId: section.id, multi: true })}
                            className="btn btn-secondary btn-sm"
                          >
                            <Plus className="h-3 w-3" /> Ajouter
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(section.data as CarouselData).depeches.map((d, i) => (
                            <div key={d.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-xs font-semibold text-gray-600">{i + 1}</span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{d.titre}</p>
                                <p className="text-xs text-gray-500">{d.thematique}</p>
                              </div>
                              <button
                                onClick={() => selectDepeche(section.id, d, true)}
                                className="p-1 text-gray-400 hover:text-red-600"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                          {(section.data as CarouselData).depeches.length === 0 && (
                            <p className="text-sm text-gray-400 text-center py-4">Aucune dépêche sélectionnée</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bloc specific */}
                  {section.type === 'bloc' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Titre du bloc</label>
                        <input
                          type="text"
                          value={(section.data as BlocData).title}
                          onChange={(e) => updateSection(section.id, { data: { ...section.data, title: e.target.value } })}
                          className="input"
                        />
                      </div>
                      
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Filtrer par thématique</label>
                          <select
                            value={(section.data as BlocData).filterThematique || ''}
                            onChange={(e) => updateSection(section.id, { data: { ...section.data, filterThematique: e.target.value || undefined } })}
                            className="input"
                          >
                            <option value="">Toutes</option>
                            {thematiques.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Mode d'affichage</label>
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateSection(section.id, { data: { ...section.data, displayMode: 'grid' } })}
                              className={cn('flex-1 btn btn-sm', (section.data as BlocData).displayMode === 'grid' ? 'btn-primary' : 'btn-secondary')}
                            >
                              <LayoutGrid className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => updateSection(section.id, { data: { ...section.data, displayMode: 'list' } })}
                              className={cn('flex-1 btn btn-sm', (section.data as BlocData).displayMode === 'list' ? 'btn-primary' : 'btn-secondary')}
                            >
                              <List className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Audience</label>
                          <select
                            value={(section.data as BlocData).audience}
                            onChange={(e) => updateSection(section.id, { data: { ...section.data, audience: e.target.value } })}
                            className="input"
                          >
                            {audiences.map(a => <option key={a} value={a}>{a}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-medium text-gray-600">Dépêches ({(section.data as BlocData).depeches.length})</label>
                          <button
                            onClick={() => setShowDepecheSelector({ sectionId: section.id, multi: true })}
                            className="btn btn-secondary btn-sm"
                          >
                            <Plus className="h-3 w-3" /> Ajouter
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(section.data as BlocData).depeches.map((d, i) => (
                            <div key={d.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-xs font-semibold text-gray-600">{i + 1}</span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{d.titre}</p>
                                <p className="text-xs text-gray-500">{d.thematique}</p>
                              </div>
                              <button
                                onClick={() => selectDepeche(section.id, d, true)}
                                className="p-1 text-gray-400 hover:text-red-600"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                          {(section.data as BlocData).depeches.length === 0 && (
                            <p className="text-sm text-gray-400 text-center py-4">Aucune dépêche sélectionnée</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Scheduling (optional) */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>Planification (optionnelle)</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mt-2">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Date de début</label>
                        <input
                          type="datetime-local"
                          value={section.scheduledStart || ''}
                          onChange={(e) => updateSection(section.id, { scheduledStart: e.target.value })}
                          className="input text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Date de fin</label>
                        <input
                          type="datetime-local"
                          value={section.scheduledEnd || ''}
                          onChange={(e) => updateSection(section.id, { scheduledEnd: e.target.value })}
                          className="input text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Save button */}
      <div className="sticky bottom-4 mt-6">
        <div className={cn(
          'card p-4 flex items-center justify-between transition-all',
          hasChanges ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200 shadow-lg' : 'bg-gray-50'
        )}>
          <span className="text-sm text-gray-600">
            {hasChanges ? 'Modifications non enregistrées' : 'Configuration à jour'}
          </span>
          <button
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
            className={cn('btn', hasChanges ? 'btn-primary' : 'bg-gray-200 text-gray-400 cursor-not-allowed')}
          >
            {isSaving ? (
              <>
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Enregistrer
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add section modal */}
      {showAddModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowAddModal(false)} />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Ajouter une section</h2>
            <div className="space-y-3">
              <button
                onClick={() => addSection('hero')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-amber-300 hover:bg-amber-50 transition-all text-left"
              >
                <div className="p-3 rounded-xl bg-amber-100">
                  <Sparkles className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Hero principal</p>
                  <p className="text-sm text-gray-500">Une dépêche mise en avant en grand</p>
                </div>
              </button>
              <button
                onClick={() => addSection('carousel')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-cyan-300 hover:bg-cyan-50 transition-all text-left"
              >
                <div className="p-3 rounded-xl bg-cyan-100">
                  <Layers className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Carrousel</p>
                  <p className="text-sm text-gray-500">Liste horizontale de dépêches</p>
                </div>
              </button>
              <button
                onClick={() => addSection('bloc')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all text-left"
              >
                <div className="p-3 rounded-xl bg-purple-100">
                  <LayoutGrid className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Bloc éditorial</p>
                  <p className="text-sm text-gray-500">Section thématique structurée</p>
                </div>
              </button>
            </div>
            <button
              onClick={() => setShowAddModal(false)}
              className="w-full mt-4 btn btn-ghost"
            >
              Annuler
            </button>
          </div>
        </>
      )}

      {/* Depeche selector modal */}
      {showDepecheSelector && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowDepecheSelector(null)} />
          <div className="fixed inset-4 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] z-50 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 shrink-0">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Sélectionner une dépêche</h2>
                <button onClick={() => setShowDepecheSelector(null)} className="p-2 text-gray-400 hover:text-gray-600">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher par titre, thématique, catégorie..."
                  className="input pl-10"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-2">
                {filteredDepeches.map(depeche => {
                  const section = sections.find(s => s.id === showDepecheSelector.sectionId);
                  let isSelected = false;
                  if (section?.type === 'hero') {
                    isSelected = (section.data as HeroData).selectedDepeche?.id === depeche.id;
                  } else if (section?.type === 'carousel') {
                    isSelected = (section.data as CarouselData).depeches.some(d => d.id === depeche.id);
                  } else if (section?.type === 'bloc') {
                    isSelected = (section.data as BlocData).depeches.some(d => d.id === depeche.id);
                  }

                  return (
                    <button
                      key={depeche.id}
                      onClick={() => selectDepeche(showDepecheSelector.sectionId, depeche, showDepecheSelector.multi)}
                      className={cn(
                        'w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all',
                        isSelected
                          ? 'border-cyan-500 bg-cyan-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className={cn(
                        'shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center',
                        isSelected ? 'bg-cyan-500 border-cyan-500' : 'border-gray-300'
                      )}>
                        {isSelected && <CheckCircle className="h-4 w-4 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900">{depeche.titre}</h4>
                        <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{depeche.resume}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{depeche.thematique}</span>
                          <span>{depeche.categorie}</span>
                          <span>{depeche.datePublication}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            {showDepecheSelector.multi && (
              <div className="px-6 py-4 border-t border-gray-100 shrink-0">
                <button
                  onClick={() => setShowDepecheSelector(null)}
                  className="w-full btn btn-primary"
                >
                  <CheckCircle className="h-4 w-4" />
                  Terminer la sélection
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </MainLayout>
  );
}

