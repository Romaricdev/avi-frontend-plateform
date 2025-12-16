'use client';

/**
 * Page Règles de Diffusion - Admin AVI
 * Liste des règles d'automatisation avec vue synthétique
 * Refonte complète selon PRD
 */

import { useState } from 'react';
// import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Workflow,
  Plus,
  Edit3,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Globe,
  Folder,
  Tag,
  Building2,
  Clock,
  Zap,
  Users,
  Info,
  ChevronRight,
  Search,
  MoreHorizontal,
  Play,
  Pause,
  FileText,
} from 'lucide-react';
import { cn } from '@avi/ui';

// Types
interface RuleCondition {
  field: 'categorie' | 'thematique' | 'tags' | 'entite' | 'type' | 'langue';
  operator: '=' | '≠';
  value: string;
}

interface RuleAction {
  publicationMode: 'immediate' | 'scheduled';
  audiences: string[];
  highlight: boolean;
  autoSeo: boolean;
  autoCover: boolean;
  scheduledTime?: string;
}

interface Rule {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'paused';
  scope: 'global' | 'categorie' | 'thematique' | 'entite';
  scopeValue?: string;
  priority: number;
  conditions: RuleCondition[];
  conditionLogic: 'AND' | 'OR';
  actions: RuleAction;
  createdBy: string;
  createdAt: string;
  lastExecuted?: string;
  impactedCount: number;
}

// Mock data enrichie
const mockRules: Rule[] = [
  {
    id: 'RULE-001',
    name: 'Communiqués officiels - Publication immédiate',
    description: 'Publication automatique de tous les communiqués officiels vers le grand public',
    status: 'active',
    scope: 'categorie',
    scopeValue: 'Communiqué officiel',
    priority: 1,
    conditions: [
      { field: 'categorie', operator: '=', value: 'Communiqué officiel' },
    ],
    conditionLogic: 'AND',
    actions: {
      publicationMode: 'immediate',
      audiences: ['Public'],
      highlight: true,
      autoSeo: true,
      autoCover: true,
    },
    createdBy: 'Marie Dupont',
    createdAt: '2024-11-15',
    lastExecuted: '2024-12-13 10:30',
    impactedCount: 45,
  },
  {
    id: 'RULE-002',
    name: 'Santé - Priorité abonnés premium',
    description: 'Les dépêches santé sont publiées en avant-première pour les abonnés premium',
    status: 'active',
    scope: 'thematique',
    scopeValue: 'Santé',
    priority: 2,
    conditions: [
      { field: 'thematique', operator: '=', value: 'Santé' },
    ],
    conditionLogic: 'AND',
    actions: {
      publicationMode: 'immediate',
      audiences: ['Premium', 'VIP'],
      highlight: false,
      autoSeo: true,
      autoCover: false,
    },
    createdBy: 'Jean Martin',
    createdAt: '2024-10-20',
    lastExecuted: '2024-12-12 16:00',
    impactedCount: 23,
  },
  {
    id: 'RULE-003',
    name: 'Économie - Publication programmée 8h',
    description: 'Les rapports économiques sont programmés pour publication à 8h du matin',
    status: 'paused',
    scope: 'thematique',
    scopeValue: 'Économie',
    priority: 3,
    conditions: [
      { field: 'thematique', operator: '=', value: 'Économie' },
      { field: 'tags', operator: '=', value: 'Rapport' },
    ],
    conditionLogic: 'AND',
    actions: {
      publicationMode: 'scheduled',
      scheduledTime: '08:00',
      audiences: ['Public', 'Abonnés'],
      highlight: false,
      autoSeo: true,
      autoCover: true,
    },
    createdBy: 'Paul Essomba',
    createdAt: '2024-09-05',
    impactedCount: 12,
  },
  {
    id: 'RULE-004',
    name: 'MINCOM - Diffusion globale',
    description: 'Toutes les dépêches du MINCOM sont publiées pour toutes les audiences',
    status: 'active',
    scope: 'entite',
    scopeValue: 'MINCOM',
    priority: 4,
    conditions: [
      { field: 'entite', operator: '=', value: 'MINCOM' },
    ],
    conditionLogic: 'AND',
    actions: {
      publicationMode: 'immediate',
      audiences: ['Public', 'Abonnés', 'Premium', 'VIP'],
      highlight: true,
      autoSeo: true,
      autoCover: true,
    },
    createdBy: 'Marie Dupont',
    createdAt: '2024-08-12',
    lastExecuted: '2024-12-13 09:15',
    impactedCount: 67,
  },
  {
    id: 'RULE-005',
    name: 'Règle globale par défaut',
    description: 'Règle de fallback pour toutes les dépêches ne correspondant à aucune autre règle',
    status: 'active',
    scope: 'global',
    priority: 99,
    conditions: [],
    conditionLogic: 'AND',
    actions: {
      publicationMode: 'immediate',
      audiences: ['Public'],
      highlight: false,
      autoSeo: true,
      autoCover: false,
    },
    createdBy: 'Admin Système',
    createdAt: '2024-01-01',
    lastExecuted: '2024-12-13 11:45',
    impactedCount: 156,
  },
];

// Helper functions
const getScopeIcon = (scope: Rule['scope']) => {
  switch (scope) {
    case 'global': return Globe;
    case 'categorie': return Tag;
    case 'thematique': return Folder;
    case 'entite': return Building2;
  }
};

const getScopeLabel = (scope: Rule['scope'], value?: string) => {
  switch (scope) {
    case 'global': return 'Globale';
    case 'categorie': return `Catégorie: ${value}`;
    case 'thematique': return `Thématique: ${value}`;
    case 'entite': return `Entité: ${value}`;
  }
};

const getScopeBadgeClass = (scope: Rule['scope']) => {
  switch (scope) {
    case 'global': return 'bg-purple-100 text-purple-700';
    case 'categorie': return 'bg-blue-100 text-blue-700';
    case 'thematique': return 'bg-emerald-100 text-emerald-700';
    case 'entite': return 'bg-amber-100 text-amber-700';
  }
};

const getFieldLabel = (field: RuleCondition['field']) => {
  switch (field) {
    case 'categorie': return 'Catégorie';
    case 'thematique': return 'Thématique';
    case 'tags': return 'Tags';
    case 'entite': return 'Entité';
    case 'type': return 'Type';
    case 'langue': return 'Langue';
  }
};

const buildReadableSummary = (rule: Rule): string => {
  if (rule.conditions.length === 0) {
    return 'Pour toutes les dépêches';
  }

  const conditionParts = rule.conditions.map(c => 
    `${getFieldLabel(c.field)} ${c.operator} ${c.value}`
  );
  
  const conditionText = conditionParts.join(rule.conditionLogic === 'AND' ? ' ET ' : ' OU ');
  
  const actionText = rule.actions.publicationMode === 'immediate' 
    ? 'publier immédiatement' 
    : `planifier à ${rule.actions.scheduledTime}`;
  
  const audienceText = rule.actions.audiences.join(', ');
  
  return `SI ${conditionText}\nALORS ${actionText} pour ${audienceText}`;
};

export default function ReglesPage() {
  // const router = useRouter();
  const { showToast } = useToast();
  const [rules, setRules] = useState(mockRules);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterScope, setFilterScope] = useState<'all' | Rule['scope']>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'paused'>('all');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Filter rules
  const filteredRules = rules.filter(rule => {
    const matchesSearch = rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rule.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesScope = filterScope === 'all' || rule.scope === filterScope;
    const matchesStatus = filterStatus === 'all' || rule.status === filterStatus;
    return matchesSearch && matchesScope && matchesStatus;
  }).sort((a, b) => a.priority - b.priority);

  // Actions
  const toggleRule = (id: string) => {
    setRules(prev =>
      prev.map(rule =>
        rule.id === id ? { ...rule, status: rule.status === 'active' ? 'paused' : 'active' } : rule
      )
    );
    const rule = rules.find(r => r.id === id);
    showToast(
      rule?.status === 'active' ? 'Règle mise en pause' : 'Règle activée',
      rule?.status === 'active' ? 'warning' : 'success',
      rule?.status === 'active' ? 'La règle ne s\'appliquera plus' : 'La règle est maintenant active'
    );
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
    showToast('Règle supprimée', 'info', 'La règle a été définitivement supprimée');
    setShowDeleteConfirm(null);
  };

  // Stats
  const activeCount = rules.filter(r => r.status === 'active').length;
  const pausedCount = rules.filter(r => r.status === 'paused').length;
  const totalImpact = rules.filter(r => r.status === 'active').reduce((acc, r) => acc + r.impactedCount, 0);

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Règles de diffusion' },
      ]}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Règles de diffusion</h1>
          <p className="text-sm text-gray-500 mt-1">
            Automatisez la publication de vos dépêches avec des règles intelligentes
          </p>
        </div>
        <Link href="/regles/nouvelle" className="btn btn-primary">
          <Plus className="h-4 w-4" />
          Nouvelle règle
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50">
            <Play className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
            <p className="text-xs text-gray-500">Règles actives</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gray-100">
            <Pause className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{pausedCount}</p>
            <p className="text-xs text-gray-500">En pause</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4 bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
          <div className="p-3 rounded-xl bg-cyan-100">
            <FileText className="h-5 w-5 text-cyan-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-cyan-900">{totalImpact}</p>
            <p className="text-xs text-cyan-700">Dépêches impactées</p>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une règle..."
              className="input pl-10"
            />
          </div>
          <select
            value={filterScope}
            onChange={(e) => setFilterScope(e.target.value as any)}
            className="input w-auto"
          >
            <option value="all">Toutes les portées</option>
            <option value="global">Globale</option>
            <option value="categorie">Par catégorie</option>
            <option value="thematique">Par thématique</option>
            <option value="entite">Par entité</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="input w-auto"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actives</option>
            <option value="paused">En pause</option>
          </select>
        </div>
      </div>

      {/* Rules list */}
      <div className="space-y-4">
        {filteredRules.length === 0 ? (
          <div className="card p-16 text-center">
            <Workflow className="h-16 w-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">Aucune règle trouvée</p>
            <p className="text-sm text-gray-400 mt-1">Modifiez vos filtres ou créez une nouvelle règle</p>
            <Link href="/regles/nouvelle" className="mt-4 btn btn-primary inline-flex">
              <Plus className="h-4 w-4" />
              Créer une règle
            </Link>
          </div>
        ) : (
          filteredRules.map((rule, index) => {
            const ScopeIcon = getScopeIcon(rule.scope);
            const summary = buildReadableSummary(rule);
            
            return (
              <div
                key={rule.id}
                className={cn(
                  'card overflow-hidden animate-slide-up',
                  rule.status === 'paused' && 'opacity-70'
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Top accent bar */}
                <div className={cn(
                  'h-1',
                  rule.status === 'active' ? 'bg-emerald-500' : 'bg-gray-300'
                )} />

                <div className="p-5">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    {/* Priority badge */}
                    <div className="shrink-0 flex flex-col items-center">
                      <div className={cn(
                        'flex items-center justify-center h-10 w-10 rounded-full font-bold text-sm',
                        rule.priority === 1 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                      )}>
                        #{rule.priority}
                      </div>
                      <span className="text-[10px] text-gray-400 mt-1">Priorité</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="font-semibold text-gray-900">{rule.name}</h3>
                            <span className={cn('badge text-xs', getScopeBadgeClass(rule.scope))}>
                              <ScopeIcon className="h-3 w-3 mr-1" />
                              {getScopeLabel(rule.scope, rule.scopeValue)}
                            </span>
                            <span className={cn(
                              'badge text-xs',
                              rule.status === 'active' 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-gray-100 text-gray-600'
                            )}>
                              {rule.status === 'active' ? 'Active' : 'En pause'}
                            </span>
                          </div>
                          {rule.description && (
                            <p className="text-sm text-gray-500 mt-1">{rule.description}</p>
                          )}
                        </div>

                        {/* Toggle & Menu */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => toggleRule(rule.id)}
                            className="p-1"
                            title={rule.status === 'active' ? 'Mettre en pause' : 'Activer'}
                          >
                            {rule.status === 'active' ? (
                              <ToggleRight className="h-8 w-8 text-emerald-600" />
                            ) : (
                              <ToggleLeft className="h-8 w-8 text-gray-400" />
                            )}
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setOpenMenu(openMenu === rule.id ? null : rule.id)}
                              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                              <MoreHorizontal className="h-5 w-5" />
                            </button>
                            {openMenu === rule.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg ring-1 ring-black/5 z-20">
                                  <div className="py-1">
                                    <Link
                                      href={`/regles/${rule.id}`}
                                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                      onClick={() => setOpenMenu(null)}
                                    >
                                      <Edit3 className="h-4 w-4" />
                                      Modifier
                                    </Link>
                                    <button
                                      onClick={() => { toggleRule(rule.id); setOpenMenu(null); }}
                                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                    >
                                      {rule.status === 'active' ? (
                                        <><Pause className="h-4 w-4" /> Mettre en pause</>
                                      ) : (
                                        <><Play className="h-4 w-4" /> Activer</>
                                      )}
                                    </button>
                                    <hr className="my-1" />
                                    <button
                                      onClick={() => { setShowDeleteConfirm(rule.id); setOpenMenu(null); }}
                                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                      Supprimer
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Rule summary (SI... ALORS...) */}
                      <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-100">
                        <pre className="text-sm text-gray-700 font-mono whitespace-pre-wrap leading-relaxed">
                          {summary.split('\n').map((line, i) => (
                            <span key={i} className="block">
                              {line.startsWith('SI') && <span className="text-cyan-600 font-semibold">SI </span>}
                              {line.startsWith('ALORS') && <span className="text-emerald-600 font-semibold">ALORS </span>}
                              {line.replace(/^(SI |ALORS )/, '')}
                            </span>
                          ))}
                        </pre>
                      </div>

                      {/* Metadata & Impact */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <FileText className="h-3.5 w-3.5" />
                          <span className="font-semibold text-gray-900">{rule.impactedCount}</span>
                          <span>dépêches concernées</span>
                        </div>
                        {rule.lastExecuted && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Dernière exécution: {rule.lastExecuted}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          <span>Audiences: {rule.actions.audiences.join(', ')}</span>
                        </div>
                        {rule.actions.highlight && (
                          <div className="flex items-center gap-1.5 text-amber-600">
                            <Zap className="h-3.5 w-3.5" />
                            <span>Mise en avant</span>
                          </div>
                        )}
                      </div>

                      {/* Actions footer */}
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          Créée par {rule.createdBy} • {new Date(rule.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                        <Link
                          href={`/regles/${rule.id}`}
                          className="text-sm text-cyan-600 hover:text-cyan-700 font-medium flex items-center gap-1"
                        >
                          Modifier
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Info box */}
      <div className="mt-6 card p-4 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-cyan-900">Comment fonctionnent les règles ?</p>
            <p className="text-xs text-cyan-700 mt-1 leading-relaxed">
              Les règles s'appliquent automatiquement aux dépêches validées, par ordre de priorité (1 = plus prioritaire).
              Quand une dépêche correspond aux conditions d'une règle active, l'action configurée est exécutée.
              Seule la première règle correspondante est appliquée.
            </p>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setShowDeleteConfirm(null)} />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-white rounded-xl shadow-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-red-100">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Supprimer cette règle ?</h3>
                <p className="text-sm text-gray-500">Cette action est irréversible.</p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowDeleteConfirm(null)} className="btn btn-secondary">
                Annuler
              </button>
              <button onClick={() => deleteRule(showDeleteConfirm)} className="btn btn-danger">
                Supprimer
              </button>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
}
