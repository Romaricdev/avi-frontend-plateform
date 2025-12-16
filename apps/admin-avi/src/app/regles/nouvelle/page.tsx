'use client';

/**
 * Page Création de Règle - Admin AVI
 * Wizard en 5 sections pour créer des règles de diffusion
 * Rule Builder visuel avec simulation
 */

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  ArrowLeft,
  Check,
  Info,
  Settings,
  Filter,
  Zap,
  Eye,
  Plus,
  Trash2,
  Globe,
  Tag,
  Folder,
  Building2,
  Clock,
  Users,
  Crown,
  Image as ImageIcon,
  Search as SearchIcon,
  FileText,
  Play,
  Pause,
  ToggleLeft,
  ToggleRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@avi/ui';

// Types
interface RuleCondition {
  id: string;
  field: 'categorie' | 'thematique' | 'tags' | 'entite' | 'type' | 'langue';
  operator: '=' | '≠';
  value: string;
}

// Mock data
const categories = ['Communiqué officiel', 'Discours', 'Rapport', 'Note officielle', 'Annonce', 'Décret'];
const thematiques = ['Économie', 'Politique', 'Santé', 'Éducation', 'Sport', 'Culture', 'Environnement', 'Social'];
const entites = ['MINCOM', 'MINFI', 'MINSANTE', 'MINESEC', 'MINTP', 'MINADER', 'MINSEP', 'MINEPDED'];
const types = ['Dépêche standard', 'Dépêche urgente', 'Communiqué', 'Note interne'];
const langues = ['Français', 'Anglais', 'Bilingue'];
const tags = ['Urgent', 'Important', 'Rapport', 'Bilan', 'Annuel', 'Trimestriel', 'Officiel', 'Confidentiel'];

const fieldOptions: Record<RuleCondition['field'], { label: string; options: string[]; icon: typeof Tag }> = {
  categorie: { label: 'Catégorie', options: categories, icon: Tag },
  thematique: { label: 'Thématique', options: thematiques, icon: Folder },
  entite: { label: 'Entité émettrice', options: entites, icon: Building2 },
  tags: { label: 'Tags', options: tags, icon: Tag },
  type: { label: 'Type de dépêche', options: types, icon: FileText },
  langue: { label: 'Langue', options: langues, icon: Globe },
};

const audienceOptions = [
  { id: 'public', label: 'Public', description: 'Tous les visiteurs', icon: Globe },
  { id: 'abonnes', label: 'Abonnés', description: 'Utilisateurs avec compte', icon: Users },
  { id: 'premium', label: 'Premium', description: 'Abonnés premium', icon: Sparkles },
  { id: 'vip', label: 'VIP', description: 'Partenaires officiels', icon: Crown },
];

// Mock simulation results
const mockSimulationResults = {
  count: 23,
  examples: [
    'Communiqué sur la politique agricole nationale 2024-2028',
    'Discours du Ministre - Conférence internationale',
    'Bilan de la campagne de vaccination - Décembre 2024',
  ],
};

export default function NouvelleReglePage() {
  const router = useRouter();
  const { showToast } = useToast();

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [priority, setPriority] = useState(10);

  // Scope
  const [scope, setScope] = useState<'global' | 'categorie' | 'thematique' | 'entite'>('global');

  // Conditions
  const [conditions, setConditions] = useState<RuleCondition[]>([]);
  const [conditionLogic, setConditionLogic] = useState<'AND' | 'OR'>('AND');

  // Actions
  const [publicationMode, setPublicationMode] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledTime, setScheduledTime] = useState('08:00');
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>(['public']);
  const [highlight, setHighlight] = useState(false);
  const [autoCover, setAutoCover] = useState(true);
  const [autoSeo, setAutoSeo] = useState(true);

  // Simulation
  const [showSimulation, setShowSimulation] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Validation
  const isValid = name.trim().length > 0;

  // Add condition
  const addCondition = () => {
    setConditions(prev => [
      ...prev,
      {
        id: `cond-${Date.now()}`,
        field: 'categorie',
        operator: '=',
        value: categories[0],
      },
    ]);
  };

  // Remove condition
  const removeCondition = (id: string) => {
    setConditions(prev => prev.filter(c => c.id !== id));
  };

  // Update condition
  const updateCondition = (id: string, updates: Partial<RuleCondition>) => {
    setConditions(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  // Toggle audience
  const toggleAudience = (audienceId: string) => {
    setSelectedAudiences(prev => {
      if (prev.includes(audienceId)) {
        if (prev.length === 1) {
          showToast('Au moins une audience requise', 'warning');
          return prev;
        }
        return prev.filter(a => a !== audienceId);
      }
      return [...prev, audienceId];
    });
  };

  // Run simulation
  const runSimulation = async () => {
    setIsSimulating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSimulating(false);
    setShowSimulation(true);
  };

  // Save rule
  const saveRule = () => {
    if (!isValid) {
      showToast('Nom requis', 'warning', 'Veuillez saisir un nom pour la règle');
      return;
    }

    showToast('Règle créée', 'success', `La règle "${name}" a été créée avec succès`);
    router.push('/regles');
  };

  // Build readable summary
  const buildSummary = useMemo(() => {
    if (conditions.length === 0) {
      return {
        condition: 'Toutes les dépêches',
        action: `${publicationMode === 'immediate' ? 'Publier immédiatement' : `Planifier à ${scheduledTime}`} pour ${selectedAudiences.map(a => audienceOptions.find(o => o.id === a)?.label).join(', ')}`,
      };
    }

    const condParts = conditions.map(c => {
      const fieldLabel = fieldOptions[c.field].label;
      return `${fieldLabel} ${c.operator} "${c.value}"`;
    });

    return {
      condition: condParts.join(conditionLogic === 'AND' ? ' ET ' : ' OU '),
      action: `${publicationMode === 'immediate' ? 'Publier immédiatement' : `Planifier à ${scheduledTime}`} pour ${selectedAudiences.map(a => audienceOptions.find(o => o.id === a)?.label).join(', ')}`,
    };
  }, [conditions, conditionLogic, publicationMode, scheduledTime, selectedAudiences]);

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Règles de diffusion', href: '/regles' },
        { label: 'Nouvelle règle' },
      ]}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/regles"
          className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900">Créer une nouvelle règle</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Configurez les conditions et actions de votre règle de diffusion
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SECTION 1: Informations générales */}
          <section className="card overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-sm">
                  <Settings className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">1. Informations générales</h2>
                  <p className="text-xs text-gray-500">Identifiez votre règle</p>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nom de la règle <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Communiqués officiels - Publication immédiate"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description (optionnelle)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez le comportement de cette règle..."
                  rows={2}
                  className="input resize-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Statut
                  </label>
                  <button
                    onClick={() => setIsActive(!isActive)}
                    className={cn(
                      'w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all',
                      isActive ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {isActive ? (
                        <>
                          <Play className="h-4 w-4 text-emerald-600" />
                          <span className="font-medium text-emerald-700">Active</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-4 w-4 text-gray-500" />
                          <span className="font-medium text-gray-600">En pause</span>
                        </>
                      )}
                    </div>
                    {isActive ? (
                      <ToggleRight className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <ToggleLeft className="h-6 w-6 text-gray-400" />
                    )}
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Priorité
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={priority}
                      onChange={(e) => setPriority(parseInt(e.target.value) || 1)}
                      min={1}
                      max={99}
                      className="input w-20 text-center"
                    />
                    <span className="text-sm text-gray-500">1 = priorité maximale</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: Portée de la règle */}
          <section className="card overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-sm">
                  <Globe className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">2. Portée de la règle</h2>
                  <p className="text-xs text-gray-500">Définissez le périmètre d'application</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { value: 'global', label: 'Règle globale', desc: 'S\'applique à toutes les dépêches', icon: Globe },
                  { value: 'categorie', label: 'Par catégorie', desc: 'Filtre par type de document', icon: Tag },
                  { value: 'thematique', label: 'Par thématique', desc: 'Filtre par domaine', icon: Folder },
                  { value: 'entite', label: 'Par entité', desc: 'Filtre par organisme émetteur', icon: Building2 },
                ].map((option) => {
                  const Icon = option.icon;
                  const isSelected = scope === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => setScope(option.value as typeof scope)}
                      className={cn(
                        'flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all',
                        isSelected
                          ? 'border-cyan-500 bg-cyan-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className={cn(
                        'p-2 rounded-lg shrink-0',
                        isSelected ? 'bg-cyan-100' : 'bg-gray-100'
                      )}>
                        <Icon className={cn('h-5 w-5', isSelected ? 'text-cyan-600' : 'text-gray-500')} />
                      </div>
                      <div>
                        <p className={cn('font-medium', isSelected ? 'text-cyan-900' : 'text-gray-900')}>
                          {option.label}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{option.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 3: Conditions (Rule Builder) */}
          <section className="card overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white shadow-sm">
                    <Filter className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">3. Conditions</h2>
                    <p className="text-xs text-gray-500">Définissez quand la règle s'applique</p>
                  </div>
                </div>
                <button onClick={addCondition} className="btn btn-secondary btn-sm">
                  <Plus className="h-4 w-4" />
                  Ajouter
                </button>
              </div>
            </div>
            <div className="p-5">
              {conditions.length === 0 ? (
                <div className="text-center py-8">
                  <Filter className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">Aucune condition définie</p>
                  <p className="text-sm text-gray-400 mt-1">Cette règle s'appliquera à toutes les dépêches</p>
                  <button onClick={addCondition} className="mt-4 btn btn-secondary">
                    <Plus className="h-4 w-4" />
                    Ajouter une condition
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Logic selector */}
                  {conditions.length > 1 && (
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm text-gray-600">Combiner avec :</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setConditionLogic('AND')}
                          className={cn(
                            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                            conditionLogic === 'AND'
                              ? 'bg-cyan-500 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          )}
                        >
                          ET (toutes)
                        </button>
                        <button
                          onClick={() => setConditionLogic('OR')}
                          className={cn(
                            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                            conditionLogic === 'OR'
                              ? 'bg-cyan-500 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          )}
                        >
                          OU (au moins une)
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Conditions list */}
                  {conditions.map((condition, index) => {
                    const fieldConfig = fieldOptions[condition.field];
                    return (
                      <div
                        key={condition.id}
                        className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 animate-fade-in"
                      >
                        {/* Index badge */}
                        <div className="shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-600">
                          {index + 1}
                        </div>

                        {/* Field selector */}
                        <select
                          value={condition.field}
                          onChange={(e) => {
                            const newField = e.target.value as RuleCondition['field'];
                            updateCondition(condition.id, {
                              field: newField,
                              value: fieldOptions[newField].options[0],
                            });
                          }}
                          className="input flex-1 min-w-0"
                        >
                          {Object.entries(fieldOptions).map(([key, config]) => (
                            <option key={key} value={key}>{config.label}</option>
                          ))}
                        </select>

                        {/* Operator selector */}
                        <select
                          value={condition.operator}
                          onChange={(e) => updateCondition(condition.id, { operator: e.target.value as '=' | '≠' })}
                          className="input w-20"
                        >
                          <option value="=">=</option>
                          <option value="≠">≠</option>
                        </select>

                        {/* Value selector */}
                        <select
                          value={condition.value}
                          onChange={(e) => updateCondition(condition.id, { value: e.target.value })}
                          className="input flex-1 min-w-0"
                        >
                          {fieldConfig.options.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>

                        {/* Remove button */}
                        <button
                          onClick={() => removeCondition(condition.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}

                  {/* Add more */}
                  <button
                    onClick={addCondition}
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-gray-200 text-gray-500 hover:border-cyan-300 hover:text-cyan-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Ajouter une condition
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 4: Actions de diffusion */}
          <section className="card overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-sm">
                  <Zap className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">4. Actions de diffusion</h2>
                  <p className="text-xs text-gray-500">Configurez ce qui se passe quand la règle s'applique</p>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-6">
              {/* Publication mode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Mode de publication</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setPublicationMode('immediate')}
                    className={cn(
                      'flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
                      publicationMode === 'immediate'
                        ? 'border-cyan-500 bg-cyan-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <Zap className={cn('h-5 w-5', publicationMode === 'immediate' ? 'text-cyan-600' : 'text-gray-400')} />
                    <div>
                      <p className="font-medium text-gray-900">Publication immédiate</p>
                      <p className="text-xs text-gray-500">Dès la validation</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setPublicationMode('scheduled')}
                    className={cn(
                      'flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
                      publicationMode === 'scheduled'
                        ? 'border-cyan-500 bg-cyan-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <Clock className={cn('h-5 w-5', publicationMode === 'scheduled' ? 'text-cyan-600' : 'text-gray-400')} />
                    <div>
                      <p className="font-medium text-gray-900">Planifiée</p>
                      <p className="text-xs text-gray-500">À une heure précise</p>
                    </div>
                  </button>
                </div>
                {publicationMode === 'scheduled' && (
                  <div className="mt-3 animate-fade-in">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Heure de publication</label>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="input w-32"
                    />
                  </div>
                )}
              </div>

              {/* Audiences */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Audiences cibles</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {audienceOptions.map((audience) => {
                    const Icon = audience.icon;
                    const isSelected = selectedAudiences.includes(audience.id);
                    return (
                      <button
                        key={audience.id}
                        onClick={() => toggleAudience(audience.id)}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all',
                          isSelected
                            ? 'border-cyan-500 bg-cyan-50'
                            : 'border-gray-200 hover:border-gray-300'
                        )}
                      >
                        <div className={cn(
                          'p-2 rounded-lg shrink-0',
                          isSelected ? 'bg-cyan-100' : 'bg-gray-100'
                        )}>
                          <Icon className={cn('h-4 w-4', isSelected ? 'text-cyan-600' : 'text-gray-500')} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900">{audience.label}</p>
                          <p className="text-xs text-gray-500 truncate">{audience.description}</p>
                        </div>
                        {isSelected && (
                          <Check className="h-5 w-5 text-cyan-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Options</label>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-5 w-5 text-amber-500" />
                      <div>
                        <p className="font-medium text-gray-900">Mise en avant</p>
                        <p className="text-xs text-gray-500">Afficher en priorité sur le portail</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={highlight}
                      onChange={(e) => setHighlight(e.target.checked)}
                      className="h-5 w-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <ImageIcon className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium text-gray-900">Cover automatique</p>
                        <p className="text-xs text-gray-500">Générer une image de couverture</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={autoCover}
                      onChange={(e) => setAutoCover(e.target.checked)}
                      className="h-5 w-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <SearchIcon className="h-5 w-5 text-emerald-500" />
                      <div>
                        <p className="font-medium text-gray-900">SEO automatique</p>
                        <p className="text-xs text-gray-500">Optimisation pour les moteurs de recherche</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={autoSeo}
                      onChange={(e) => setAutoSeo(e.target.checked)}
                      className="h-5 w-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: Simulation */}
          <section className="card overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-sm">
                  <Eye className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">5. Simulation</h2>
                  <p className="text-xs text-gray-500">Testez votre règle avant de l'activer</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <button
                onClick={runSimulation}
                disabled={isSimulating}
                className="w-full btn btn-secondary justify-center"
              >
                {isSimulating ? (
                  <>
                    <div className="h-4 w-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                    Simulation en cours...
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Simuler cette règle
                  </>
                )}
              </button>

              {showSimulation && (
                <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 animate-fade-in">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-full bg-emerald-100">
                      <Check className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-emerald-900">
                        {mockSimulationResults.count} dépêches concernées
                      </p>
                      <p className="text-xs text-emerald-700">
                        Cette règle s'appliquerait aux dépêches suivantes
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {mockSimulationResults.examples.map((title, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-emerald-800">
                        <FileText className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        {title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar - Summary */}
        <div className="space-y-4">
          <div className="card overflow-hidden sticky top-[80px]">
            <div className="px-5 py-4 bg-gradient-to-r from-slate-800 to-slate-900">
              <h3 className="font-semibold text-white">Résumé de la règle</h3>
            </div>
            <div className="p-5 space-y-4">
              {/* Name preview */}
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">Nom</p>
                <p className="font-semibold text-gray-900">
                  {name || <span className="text-gray-400 italic">Non défini</span>}
                </p>
              </div>

              {/* Status */}
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">Statut</p>
                <span className={cn(
                  'badge',
                  isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                )}>
                  {isActive ? 'Active' : 'En pause'}
                </span>
              </div>

              {/* Priority */}
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">Priorité</p>
                <span className="text-2xl font-bold text-gray-900">#{priority}</span>
              </div>

              {/* Rule summary */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 uppercase font-medium mb-2">Logique</p>
                <div className="p-3 rounded-lg bg-gray-50 font-mono text-sm">
                  <p className="text-cyan-600 font-semibold">SI</p>
                  <p className="pl-4 text-gray-700">{buildSummary.condition}</p>
                  <p className="text-emerald-600 font-semibold mt-2">ALORS</p>
                  <p className="pl-4 text-gray-700">{buildSummary.action}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <button
                  onClick={saveRule}
                  disabled={!isValid}
                  className={cn(
                    'w-full btn justify-center',
                    isValid ? 'btn-primary' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  )}
                >
                  <Check className="h-4 w-4" />
                  Créer la règle
                </button>
                <Link href="/regles" className="w-full btn btn-ghost justify-center">
                  Annuler
                </Link>
              </div>
            </div>
          </div>

          {/* Help */}
          <div className="card p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
            <div className="flex gap-3">
              <Info className="h-5 w-5 text-blue-600 shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-900">Conseils</p>
                <ul className="text-xs text-blue-700 mt-2 space-y-1 list-disc pl-4">
                  <li>Les règles de priorité basse servent de fallback</li>
                  <li>Utilisez des conditions précises pour éviter les conflits</li>
                  <li>Testez toujours avec la simulation avant d'activer</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

