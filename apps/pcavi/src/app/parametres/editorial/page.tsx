'use client';

/**
 * Page Paramètres Éditorial - Source de vérité éditoriale PCAVI
 * Gestion des thématiques, catégories et covers automatiques
 * Cette section est purement éditoriale - aucune logique de diffusion ou d'abonnement
 */

import { useState } from 'react';
import { 
  ArrowLeft, 
  Palette, 
  Tag, 
  Image as ImageIcon, 
  Plus, 
  Edit, 
  GripVertical,
  Save,
  X,
  Check,
  AlertTriangle,
  Eye,
  Trash2,
  Info,
  Type,
  Droplets,
} from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { Modal, ConfirmModal, useToast } from '@/components/ui';
import { cn } from '@avi/ui';

type TabId = 'thematiques' | 'categories' | 'covers';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ElementType;
  description: string;
}

const tabs: Tab[] = [
  { id: 'thematiques', label: 'Thématiques', icon: Palette, description: 'Grands axes éditoriaux' },
  { id: 'categories', label: 'Catégories', icon: Tag, description: 'Sous-groupes thématiques' },
  { id: 'covers', label: 'Covers', icon: ImageIcon, description: 'Styles de couverture' },
];

// Types pour les données
interface Thematique {
  id: number;
  name: string;
  description: string;
  color: string;
  gradientStyle: 'solid' | 'gradient-light' | 'gradient-dark';
  order: number;
  active: boolean;
  depechesCount: number;
}

interface Categorie {
  id: number;
  name: string;
  thematiqueId: number;
  thematiqueName: string;
  order: number;
  active: boolean;
  depechesCount: number;
  colorOverride?: string;
}

// interface CoverConfig {
//   thematiqueId: number;
//   thematiqueName: string;
//   backgroundColor: string;
//   gradientStyle: 'solid' | 'gradient-light' | 'gradient-dark';
//   fontFamily: 'serif' | 'sans-serif' | 'mono';
//   fontWeight: 'normal' | 'medium' | 'bold';
//   textColor: string;
//   categoriesOverrides: {
//     categorieId: number;
//     categorieName: string;
//     backgroundColor?: string;
//     textColor?: string;
//   }[];
// }

// Données mock
const mockThematiques: Thematique[] = [
  { id: 1, name: 'Politique', description: 'Affaires politiques, gouvernance et institutions', color: '#2273BB', gradientStyle: 'solid', order: 1, active: true, depechesCount: 45 },
  { id: 2, name: 'Économie', description: 'Finances, commerce et développement économique', color: '#059669', gradientStyle: 'gradient-light', order: 2, active: true, depechesCount: 38 },
  { id: 3, name: 'Social', description: 'Société, santé et éducation', color: '#D97706', gradientStyle: 'solid', order: 3, active: true, depechesCount: 28 },
  { id: 4, name: 'Culture', description: 'Arts, patrimoine et événements culturels', color: '#7C3AED', gradientStyle: 'gradient-dark', order: 4, active: true, depechesCount: 22 },
  { id: 5, name: 'Sport', description: 'Compétitions et actualités sportives', color: '#DC2626', gradientStyle: 'solid', order: 5, active: true, depechesCount: 15 },
  { id: 6, name: 'Diplomatie', description: 'Relations internationales et coopération', color: '#0891B2', gradientStyle: 'gradient-light', order: 6, active: false, depechesCount: 8 },
];

const mockCategories: Categorie[] = [
  { id: 1, name: 'Communiqué officiel', thematiqueId: 1, thematiqueName: 'Politique', order: 1, active: true, depechesCount: 25 },
  { id: 2, name: 'Déclaration', thematiqueId: 1, thematiqueName: 'Politique', order: 2, active: true, depechesCount: 12 },
  { id: 3, name: 'Discours', thematiqueId: 1, thematiqueName: 'Politique', order: 3, active: true, depechesCount: 8 },
  { id: 4, name: 'Finances publiques', thematiqueId: 2, thematiqueName: 'Économie', order: 1, active: true, depechesCount: 15 },
  { id: 5, name: 'Commerce', thematiqueId: 2, thematiqueName: 'Économie', order: 2, active: true, depechesCount: 12 },
  { id: 6, name: 'Investissements', thematiqueId: 2, thematiqueName: 'Économie', order: 3, active: true, depechesCount: 11 },
  { id: 7, name: 'Santé publique', thematiqueId: 3, thematiqueName: 'Social', order: 1, active: true, depechesCount: 14 },
  { id: 8, name: 'Éducation', thematiqueId: 3, thematiqueName: 'Social', order: 2, active: true, depechesCount: 10 },
  { id: 9, name: 'Événement culturel', thematiqueId: 4, thematiqueName: 'Culture', order: 1, active: true, depechesCount: 12 },
  { id: 10, name: 'Patrimoine', thematiqueId: 4, thematiqueName: 'Culture', order: 2, active: true, depechesCount: 10 },
];

// ==================== THEMATIQUES TAB ====================
function ThematiquesTab() {
  const { showToast } = useToast();
  const [thematiques, setThematiques] = useState<Thematique[]>(mockThematiques);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingThematique, setEditingThematique] = useState<Thematique | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    color: string;
    gradientStyle: Thematique['gradientStyle'];
  }>({
    name: '',
    description: '',
    color: '#2273BB',
    gradientStyle: 'solid',
  });

  const openCreateModal = () => {
    setEditingThematique(null);
    setFormData({ name: '', description: '', color: '#2273BB', gradientStyle: 'solid' });
    setIsModalOpen(true);
  };

  const openEditModal = (thematique: Thematique) => {
    setEditingThematique(thematique);
    setFormData({
      name: thematique.name,
      description: thematique.description,
      color: thematique.color,
      gradientStyle: thematique.gradientStyle,
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      showToast('Le nom est obligatoire', 'error');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    if (editingThematique) {
      setThematiques(prev => prev.map(t => 
        t.id === editingThematique.id 
          ? { ...t, ...formData }
          : t
      ));
      showToast('Thématique modifiée avec succès', 'success');
    } else {
      const newThematique: Thematique = {
        id: Math.max(...thematiques.map(t => t.id)) + 1,
        ...formData,
        order: thematiques.length + 1,
        active: true,
        depechesCount: 0,
      };
      setThematiques(prev => [...prev, newThematique]);
      showToast('Thématique créée avec succès', 'success');
    }

    setIsSaving(false);
    setIsModalOpen(false);
  };

  const toggleActive = async (id: number) => {
    setThematiques(prev => prev.map(t => 
      t.id === id ? { ...t, active: !t.active } : t
    ));
    showToast('Statut mis à jour', 'success');
  };

  const handleDelete = (id: number) => {
    const thematique = thematiques.find(t => t.id === id);
    if (thematique && thematique.depechesCount > 0) {
      showToast('Impossible de supprimer : des dépêches utilisent cette thématique', 'error');
      return;
    }
    setDeletingId(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    setThematiques(prev => prev.filter(t => t.id !== deletingId));
    setShowDeleteConfirm(false);
    setDeletingId(null);
    showToast('Thématique supprimée', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Thématiques éditoriales</h3>
          <p className="text-sm text-gray-500 mt-1">
            Les thématiques représentent les grands axes de classification des dépêches.
          </p>
        </div>
        <button onClick={openCreateModal} className="btn btn-primary">
          <Plus className="h-4 w-4" />
          Nouvelle thématique
        </button>
      </div>

      {/* Liste des thématiques */}
      <div className="card divide-y divide-gray-100">
        {thematiques.map((thematique) => (
          <div key={thematique.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
            <GripVertical className="h-4 w-4 text-gray-400 cursor-grab shrink-0" />
            
            {/* Color indicator avec style */}
            <div className="relative shrink-0">
              <div 
                className={cn(
                  'h-10 w-10 rounded-lg',
                  thematique.gradientStyle === 'solid' && 'bg-current',
                  thematique.gradientStyle === 'gradient-light' && 'bg-gradient-to-br from-current to-current/60',
                  thematique.gradientStyle === 'gradient-dark' && 'bg-gradient-to-br from-current to-black/40'
                )}
                style={{ 
                  backgroundColor: thematique.gradientStyle === 'solid' ? thematique.color : undefined,
                  background: thematique.gradientStyle !== 'solid' 
                    ? `linear-gradient(135deg, ${thematique.color} 0%, ${thematique.gradientStyle === 'gradient-light' ? thematique.color + '99' : '#1a1a1a'} 100%)`
                    : undefined
                }}
              />
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white border border-gray-200 text-[10px] font-medium text-gray-600">
                {thematique.order}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">{thematique.name}</span>
                {!thematique.active && (
                  <span className="badge bg-gray-100 text-gray-500 text-xs">Inactive</span>
                )}
              </div>
              <p className="text-sm text-gray-500 truncate">{thematique.description}</p>
              <p className="text-xs text-gray-400 mt-0.5">{thematique.depechesCount} dépêches</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleActive(thematique.id)}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  thematique.active ? 'bg-green-500' : 'bg-gray-300'
                )}
              >
                <span className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm',
                  thematique.active ? 'translate-x-6' : 'translate-x-1'
                )} />
              </button>

              <button
                onClick={() => openEditModal(thematique)}
                className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>

              <button
                onClick={() => handleDelete(thematique.id)}
                disabled={thematique.depechesCount > 0}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  thematique.depechesCount > 0 
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-400 hover:bg-red-50 hover:text-red-600'
                )}
                title={thematique.depechesCount > 0 ? 'Suppression impossible : des dépêches utilisent cette thématique' : 'Supprimer'}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-blue-800 font-medium">À propos des thématiques</p>
          <p className="text-sm text-blue-700 mt-1">
            Les thématiques sont utilisées pour classifier les dépêches et déterminer le style des covers auto-générées.
            Une thématique ne peut pas être supprimée si des dépêches y sont associées.
          </p>
        </div>
      </div>

      {/* Modal création/édition */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingThematique ? 'Modifier la thématique' : 'Nouvelle thématique'}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input w-full"
              placeholder="Ex: Politique, Économie..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="input w-full"
              rows={2}
              placeholder="Description optionnelle de cette thématique..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Couleur principale
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                  className="h-10 w-16 rounded-lg border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                  className="input flex-1 font-mono text-sm"
                  placeholder="#2273BB"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Style de fond
              </label>
              <select
                value={formData.gradientStyle}
                onChange={(e) => setFormData(prev => ({ ...prev, gradientStyle: e.target.value as any }))}
                className="input w-full"
              >
                <option value="solid">Couleur pleine</option>
                <option value="gradient-light">Gradient clair</option>
                <option value="gradient-dark">Gradient sombre</option>
              </select>
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aperçu de la cover
            </label>
            <div 
              className={cn(
                'h-40 rounded-xl flex items-end p-4 text-white',
                formData.gradientStyle === 'solid' && 'bg-current'
              )}
              style={{ 
                background: formData.gradientStyle === 'solid' 
                  ? formData.color
                  : formData.gradientStyle === 'gradient-light'
                  ? `linear-gradient(135deg, ${formData.color} 0%, ${formData.color}99 100%)`
                  : `linear-gradient(135deg, ${formData.color} 0%, #1a1a1a 100%)`
              }}
            >
              <div>
                <p className="text-xs uppercase tracking-wider opacity-80">
                  {formData.name || 'Thématique'}
                </p>
                <p className="text-lg font-bold mt-1">
                  Titre de la dépêche exemple
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-100">
          <button onClick={() => setIsModalOpen(false)} className="btn btn-ghost">
            Annuler
          </button>
          <button onClick={handleSave} disabled={isSaving} className="btn btn-primary">
            {isSaving ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enregistrement...
              </span>
            ) : (
              <>
                <Save className="h-4 w-4" />
                {editingThematique ? 'Modifier' : 'Créer'}
              </>
            )}
          </button>
        </div>
      </Modal>

      {/* Confirmation suppression */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={confirmDelete}
        title="Supprimer la thématique"
        message="Êtes-vous sûr de vouloir supprimer cette thématique ? Cette action est irréversible."
        confirmText="Supprimer"
        variant="danger"
      />
    </div>
  );
}

// ==================== CATEGORIES TAB ====================
function CategoriesTab() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState<Categorie[]>(mockCategories);
  const [thematiques] = useState<Thematique[]>(mockThematiques);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategorie, setEditingCategorie] = useState<Categorie | null>(null);
  const [filterThematique, setFilterThematique] = useState<number | 'all'>('all');
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    thematiqueId: 0,
    colorOverride: '',
  });

  const filteredCategories = categories.filter(cat => 
    filterThematique === 'all' || cat.thematiqueId === filterThematique
  );

  const groupedCategories = filteredCategories.reduce((acc, cat) => {
    if (!acc[cat.thematiqueId]) {
      acc[cat.thematiqueId] = {
        thematique: thematiques.find(t => t.id === cat.thematiqueId),
        categories: [],
      };
    }
    acc[cat.thematiqueId].categories.push(cat);
    return acc;
  }, {} as Record<number, { thematique: Thematique | undefined; categories: Categorie[] }>);

  const openCreateModal = () => {
    setEditingCategorie(null);
    setFormData({ name: '', thematiqueId: thematiques[0]?.id || 0, colorOverride: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (categorie: Categorie) => {
    setEditingCategorie(categorie);
    setFormData({
      name: categorie.name,
      thematiqueId: categorie.thematiqueId,
      colorOverride: categorie.colorOverride || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      showToast('Le nom est obligatoire', 'error');
      return;
    }
    if (!formData.thematiqueId) {
      showToast('La thématique parente est obligatoire', 'error');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const thematique = thematiques.find(t => t.id === formData.thematiqueId);

    if (editingCategorie) {
      setCategories(prev => prev.map(c => 
        c.id === editingCategorie.id 
          ? { 
              ...c, 
              name: formData.name, 
              thematiqueId: formData.thematiqueId,
              thematiqueName: thematique?.name || '',
              colorOverride: formData.colorOverride || undefined,
            }
          : c
      ));
      showToast('Catégorie modifiée avec succès', 'success');
    } else {
      const newCategorie: Categorie = {
        id: Math.max(...categories.map(c => c.id)) + 1,
        name: formData.name,
        thematiqueId: formData.thematiqueId,
        thematiqueName: thematique?.name || '',
        order: categories.filter(c => c.thematiqueId === formData.thematiqueId).length + 1,
        active: true,
        depechesCount: 0,
        colorOverride: formData.colorOverride || undefined,
      };
      setCategories(prev => [...prev, newCategorie]);
      showToast('Catégorie créée avec succès', 'success');
    }

    setIsSaving(false);
    setIsModalOpen(false);
  };

  const toggleActive = async (id: number) => {
    setCategories(prev => prev.map(c => 
      c.id === id ? { ...c, active: !c.active } : c
    ));
    showToast('Statut mis à jour', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Catégories éditoriales</h3>
          <p className="text-sm text-gray-500 mt-1">
            Les catégories sont des sous-groupes liés à une thématique parente.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterThematique}
            onChange={(e) => setFilterThematique(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="input text-sm"
          >
            <option value="all">Toutes les thématiques</option>
            {thematiques.filter(t => t.active).map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <button onClick={openCreateModal} className="btn btn-primary">
            <Plus className="h-4 w-4" />
            Nouvelle catégorie
          </button>
        </div>
      </div>

      {/* Liste groupée par thématique */}
      <div className="space-y-4">
        {Object.entries(groupedCategories).map(([thematiqueId, group]) => (
          <div key={thematiqueId} className="card overflow-hidden">
            {/* Header thématique */}
            <div 
              className="flex items-center gap-3 px-4 py-3 border-b border-gray-100"
              style={{ backgroundColor: group.thematique?.color + '10' }}
            >
              <div 
                className="h-3 w-3 rounded-full shrink-0"
                style={{ backgroundColor: group.thematique?.color }}
              />
              <span className="font-semibold text-gray-900">{group.thematique?.name}</span>
              <span className="text-sm text-gray-500">({group.categories.length} catégories)</span>
            </div>

            {/* Categories */}
            <div className="divide-y divide-gray-100">
              {group.categories.map((categorie) => (
                <div key={categorie.id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <GripVertical className="h-4 w-4 text-gray-400 cursor-grab shrink-0" />
                  
                  <span className="flex items-center justify-center h-6 w-6 rounded bg-gray-100 text-xs font-medium text-gray-600 shrink-0">
                    {categorie.order}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{categorie.name}</span>
                      {categorie.colorOverride && (
                        <div 
                          className="h-3 w-3 rounded-full border border-gray-300"
                          style={{ backgroundColor: categorie.colorOverride }}
                          title="Couleur personnalisée"
                        />
                      )}
                      {!categorie.active && (
                        <span className="badge bg-gray-100 text-gray-500 text-xs">Inactive</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{categorie.depechesCount} dépêches</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => toggleActive(categorie.id)}
                      className={cn(
                        'relative inline-flex h-5 w-9 items-center rounded-full transition-colors',
                        categorie.active ? 'bg-green-500' : 'bg-gray-300'
                      )}
                    >
                      <span className={cn(
                        'inline-block h-3 w-3 transform rounded-full bg-white transition-transform shadow-sm',
                        categorie.active ? 'translate-x-5' : 'translate-x-1'
                      )} />
                    </button>

                    <button
                      onClick={() => openEditModal(categorie)}
                      className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {Object.keys(groupedCategories).length === 0 && (
          <div className="card p-8 text-center">
            <Tag className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune catégorie trouvée</p>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-amber-800 font-medium">Catégories orphelines</p>
          <p className="text-sm text-amber-700 mt-1">
            Chaque catégorie doit obligatoirement être liée à une thématique parente.
            Les catégories héritent par défaut du style de cover de leur thématique.
          </p>
        </div>
      </div>

      {/* Modal création/édition */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategorie ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input w-full"
              placeholder="Ex: Communiqué officiel, Rapport..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Thématique parente <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.thematiqueId}
              onChange={(e) => setFormData(prev => ({ ...prev, thematiqueId: Number(e.target.value) }))}
              className="input w-full"
            >
              <option value={0}>Sélectionner une thématique...</option>
              {thematiques.filter(t => t.active).map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Couleur personnalisée (optionnel)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={formData.colorOverride || thematiques.find(t => t.id === formData.thematiqueId)?.color || '#2273BB'}
                onChange={(e) => setFormData(prev => ({ ...prev, colorOverride: e.target.value }))}
                className="h-10 w-16 rounded-lg border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={formData.colorOverride}
                onChange={(e) => setFormData(prev => ({ ...prev, colorOverride: e.target.value }))}
                className="input flex-1 font-mono text-sm"
                placeholder="Laisser vide pour hériter de la thématique"
              />
              {formData.colorOverride && (
                <button
                  onClick={() => setFormData(prev => ({ ...prev, colorOverride: '' }))}
                  className="btn btn-ghost text-sm"
                >
                  <X className="h-4 w-4" />
                  Réinitialiser
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-100">
          <button onClick={() => setIsModalOpen(false)} className="btn btn-ghost">
            Annuler
          </button>
          <button onClick={handleSave} disabled={isSaving} className="btn btn-primary">
            {isSaving ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enregistrement...
              </span>
            ) : (
              <>
                <Save className="h-4 w-4" />
                {editingCategorie ? 'Modifier' : 'Créer'}
              </>
            )}
          </button>
        </div>
      </Modal>
    </div>
  );
}

// ==================== COVERS TAB ====================
function CoversTab() {
  const { showToast } = useToast();
  const [thematiques] = useState<Thematique[]>(mockThematiques);
  const [selectedThematique, setSelectedThematique] = useState<number>(thematiques[0]?.id || 0);
  const [isSaving, setIsSaving] = useState(false);

  const [coverConfig, setCoverConfig] = useState<Record<number, {
    fontFamily: 'serif' | 'sans-serif' | 'mono';
    fontWeight: 'normal' | 'medium' | 'bold';
    textColor: string;
  }>>({});

  const currentThematique = thematiques.find(t => t.id === selectedThematique);
  const currentConfig = coverConfig[selectedThematique] || {
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    textColor: '#FFFFFF',
  };

  const updateConfig = (field: string, value: string) => {
    setCoverConfig(prev => ({
      ...prev,
      [selectedThematique]: {
        ...currentConfig,
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    showToast('Configuration des covers sauvegardée', 'success');
  };

  const fontFamilyClass = {
    'serif': 'font-serif',
    'sans-serif': 'font-sans',
    'mono': 'font-mono',
  };

  const fontWeightClass = {
    'normal': 'font-normal',
    'medium': 'font-medium',
    'bold': 'font-bold',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Configuration des covers</h3>
        <p className="text-sm text-gray-500 mt-1">
          Définissez le style des covers auto-générées pour chaque thématique.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sélection et configuration */}
        <div className="space-y-4">
          <div className="card p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Thématique
            </label>
            <div className="space-y-2">
              {thematiques.filter(t => t.active).map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedThematique(t.id)}
                  className={cn(
                    'flex items-center gap-3 w-full p-3 rounded-xl text-left transition-all',
                    selectedThematique === t.id 
                      ? 'bg-blue-50 border-2 border-[#2273BB]'
                      : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
                  )}
                >
                  <div 
                    className="h-6 w-6 rounded-lg shrink-0"
                    style={{ backgroundColor: t.color }}
                  />
                  <span className={cn(
                    'font-medium',
                    selectedThematique === t.id ? 'text-[#2273BB]' : 'text-gray-900'
                  )}>
                    {t.name}
                  </span>
                  {selectedThematique === t.id && (
                    <Check className="h-4 w-4 text-[#2273BB] ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {currentThematique && (
            <div className="card p-4 space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Droplets className="h-4 w-4 text-gray-400" />
                Style de fond
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Couleur principale
                  </label>
                  <div className="flex items-center gap-2">
                    <div 
                      className="h-8 w-8 rounded-lg border border-gray-300"
                      style={{ backgroundColor: currentThematique.color }}
                    />
                    <span className="text-sm font-mono text-gray-600">
                      {currentThematique.color}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Définie dans les thématiques
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Style gradient
                  </label>
                  <span className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">
                    {currentThematique.gradientStyle === 'solid' && 'Couleur pleine'}
                    {currentThematique.gradientStyle === 'gradient-light' && 'Gradient clair'}
                    {currentThematique.gradientStyle === 'gradient-dark' && 'Gradient sombre'}
                  </span>
                </div>
              </div>

              <hr className="border-gray-100" />

              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Type className="h-4 w-4 text-gray-400" />
                Typographie du titre
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Police
                  </label>
                  <select
                    value={currentConfig.fontFamily}
                    onChange={(e) => updateConfig('fontFamily', e.target.value)}
                    className="input w-full text-sm"
                  >
                    <option value="sans-serif">Sans-serif (moderne)</option>
                    <option value="serif">Serif (classique)</option>
                    <option value="mono">Monospace</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Graisse
                  </label>
                  <select
                    value={currentConfig.fontWeight}
                    onChange={(e) => updateConfig('fontWeight', e.target.value)}
                    className="input w-full text-sm"
                  >
                    <option value="normal">Normal</option>
                    <option value="medium">Medium</option>
                    <option value="bold">Gras</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Couleur du texte
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={currentConfig.textColor}
                    onChange={(e) => updateConfig('textColor', e.target.value)}
                    className="h-8 w-12 rounded border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={currentConfig.textColor}
                    onChange={(e) => updateConfig('textColor', e.target.value)}
                    className="input flex-1 font-mono text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Eye className="h-4 w-4 text-gray-400" />
                Aperçu de la cover
              </h4>
            </div>

            {currentThematique && (
              <div 
                className="aspect-[16/9] rounded-xl overflow-hidden flex flex-col justify-end p-6"
                style={{ 
                  background: currentThematique.gradientStyle === 'solid' 
                    ? currentThematique.color
                    : currentThematique.gradientStyle === 'gradient-light'
                    ? `linear-gradient(135deg, ${currentThematique.color} 0%, ${currentThematique.color}99 100%)`
                    : `linear-gradient(135deg, ${currentThematique.color} 0%, #1a1a1a 100%)`
                }}
              >
                <div className="space-y-2">
                  <span 
                    className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider bg-white/20"
                    style={{ color: currentConfig.textColor }}
                  >
                    {currentThematique.name}
                  </span>
                  <h2 
                    className={cn(
                      'text-2xl leading-tight',
                      fontFamilyClass[currentConfig.fontFamily],
                      fontWeightClass[currentConfig.fontWeight]
                    )}
                    style={{ color: currentConfig.textColor }}
                  >
                    Le gouvernement annonce de nouvelles mesures économiques
                  </h2>
                  <p 
                    className="text-sm opacity-80"
                    style={{ color: currentConfig.textColor }}
                  >
                    Publié le 14 décembre 2025
                  </p>
                </div>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-3 text-center">
              Aperçu de la cover auto-générée pour les dépêches de cette thématique
            </p>
          </div>

          {/* Info sur le fonctionnement */}
          <div className="card p-4 bg-gray-50 border-gray-200">
            <h5 className="font-medium text-gray-900 mb-2">Comment ça fonctionne ?</h5>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                Lors de la rédaction, le rédacteur peut choisir "Cover automatique"
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                La cover est générée avec le titre et le style de la thématique
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                Il peut aussi uploader une image personnalisée
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="btn btn-primary"
        >
          {isSaving ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Enregistrement...
            </span>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Enregistrer la configuration
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ==================== MAIN COMPONENT ====================
export default function EditorialPage() {
  const [activeTab, setActiveTab] = useState<TabId>('thematiques');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'thematiques': return <ThematiquesTab />;
      case 'categories': return <CategoriesTab />;
      case 'covers': return <CoversTab />;
      default: return null;
    }
  };

  return (
    <MainLayout
      title="Paramètres éditoriaux"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Éditorial' },
      ]}
      pageType="A"
    >
      {/* Back link */}
      <Link
        href="/parametres"
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      {/* Info banner */}
      <div className="mb-6 flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
        <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-blue-800 font-medium">Source de vérité éditoriale</p>
          <p className="text-sm text-blue-700 mt-1">
            Cette section centralise la structure éditoriale officielle de l'AVI. 
            Les paramètres définis ici sont utilisés par Admin AVI et le portail public en lecture seule.
          </p>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="mb-6 flex gap-2 border-b border-gray-200">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px',
                isActive 
                  ? 'border-[#2273BB] text-[#2273BB]' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="animate-fade-in">
        {renderTabContent()}
      </div>
    </MainLayout>
  );
}
