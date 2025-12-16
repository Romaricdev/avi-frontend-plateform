'use client';

/**
 * Page Entites - Vue arborescente hierarchique avec actions mockées
 * Affiche toujours la structure en arbre, meme en mode "compact"
 * Formulaire de création conforme au PRD
 */

import { useState, useMemo } from 'react';
// import { useRouter } from 'next/navigation';
import {
  Building2,
  Plus,
  Search,
  ChevronRight,
  ChevronDown,
  Users,
  FileText,
  Edit,
  Trash2,
  Eye,
  FolderTree,
  Maximize2,
  Minimize2,
  Mail,
  Phone,
  Check,
  AlertCircle,
  ChevronUp,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { Modal, ConfirmModal, useToast } from '@/components/ui';

interface Entity {
  id: number;
  name: string;
  code: string;
  type: 'ministry' | 'direction' | 'service' | 'unit' | 'cellule' | 'autre';
  responsable: string;
  usersCount: number;
  depechesCount: number;
  children?: Entity[];
  parentId?: number;
  canCreateDepeches?: boolean;
  validationLevel?: 'parent' | 'parent_central' | 'central';
  isActive?: boolean;
}

// Utilisateurs mockés pour le sélecteur de responsable
interface MockUser {
  id: number;
  name: string;
  role: string;
  avatar: string;
  entity: string;
}

const mockUsers: MockUser[] = [
  { id: 1, name: 'M. René Emmanuel Sadi', role: 'Ministre', avatar: 'RS', entity: 'MINCOM' },
  { id: 2, name: 'M. Jean-Pierre Biyiti', role: 'Secrétaire Général', avatar: 'JB', entity: 'SG' },
  { id: 3, name: 'M. Pierre Atanga', role: 'Directeur', avatar: 'PA', entity: 'DC' },
  { id: 4, name: 'Mme Marie Kone', role: 'Sous-Directrice', avatar: 'MK', entity: 'SDPE' },
  { id: 5, name: 'M. Jean Dupont', role: 'Chef de Service', avatar: 'JD', entity: 'SR' },
  { id: 6, name: 'Mme Claire Essomba', role: 'Cheffe de Cellule', avatar: 'CE', entity: 'CELCOM' },
  { id: 7, name: 'M. Paul Mbarga', role: 'Chef de Cellule', avatar: 'PM', entity: 'CI' },
  { id: 8, name: 'M. Eric Fouda', role: 'Sous-Directeur', avatar: 'EF', entity: 'SDN' },
  { id: 9, name: 'Mme Hélène Nkodo', role: 'Directrice', avatar: 'HN', entity: 'DAG' },
  { id: 10, name: 'M. François Owona', role: 'Inspecteur Général', avatar: 'FO', entity: 'IG' },
];

// Types d'entités conformes au PRD
const entityTypes = [
  { value: 'ministry', label: 'Ministère' },
  { value: 'direction', label: 'Direction' },
  { value: 'service', label: 'Service' },
  { value: 'cellule', label: 'Cellule' },
  { value: 'autre', label: 'Autre' },
];

// Niveaux de validation
const validationLevels = [
  { value: 'parent', label: 'Validation par l\'entité parente' },
  { value: 'parent_central', label: 'Validation parent + entité centrale' },
  { value: 'central', label: 'Validation directe centrale' },
];

// Interface pour le nouveau formulaire d'entité
interface NewEntityForm {
  name: string;
  code: string;
  type: Entity['type'];
  parentId: number | null;
  responsableId: number | null;
  canCreateDepeches: boolean;
  validationLevel: 'parent' | 'parent_central' | 'central';
  description: string;
  email: string;
  phone: string;
  isActive: boolean;
}

const entitiesTree: Entity[] = [
  {
    id: 1,
    name: 'Ministere de la Communication',
    code: 'MINCOM',
    type: 'ministry',
    responsable: 'M. Rene Emmanuel Sadi',
    usersCount: 156,
    depechesCount: 423,
    children: [
      {
        id: 2,
        name: 'Secretariat General',
        code: 'SG',
        type: 'direction',
        responsable: 'M. Jean-Pierre Biyiti',
        usersCount: 24,
        depechesCount: 89,
        children: [
          {
            id: 21,
            name: 'Cellule de Communication',
            code: 'CELCOM',
            type: 'service',
            responsable: 'Mme Claire Essomba',
            usersCount: 8,
            depechesCount: 45,
          },
          {
            id: 22,
            name: 'Cellule Informatique',
            code: 'CI',
            type: 'service',
            responsable: 'M. Paul Mbarga',
            usersCount: 6,
            depechesCount: 12,
          },
        ],
      },
      {
        id: 3,
        name: 'Direction de la Communication',
        code: 'DC',
        type: 'direction',
        responsable: 'M. Pierre Atanga',
        usersCount: 42,
        depechesCount: 156,
        children: [
          {
            id: 31,
            name: 'Sous-Direction de la Presse Ecrite',
            code: 'SDPE',
            type: 'service',
            responsable: 'Mme Marie Kone',
            usersCount: 18,
            depechesCount: 78,
            children: [
              {
                id: 311,
                name: 'Service Redaction',
                code: 'SR',
                type: 'unit',
                responsable: 'M. Jean Dupont',
                usersCount: 8,
                depechesCount: 45,
              },
              {
                id: 312,
                name: 'Service Edition',
                code: 'SE',
                type: 'unit',
                responsable: 'Mme Aminata Diallo',
                usersCount: 6,
                depechesCount: 23,
              },
            ],
          },
          {
            id: 32,
            name: 'Sous-Direction de lAudiovisuel',
            code: 'SDAV',
            type: 'service',
            responsable: 'M. Louis Kamga',
            usersCount: 14,
            depechesCount: 48,
          },
          {
            id: 33,
            name: 'Sous-Direction du Numerique',
            code: 'SDN',
            type: 'service',
            responsable: 'M. Eric Fouda',
            usersCount: 10,
            depechesCount: 30,
          },
        ],
      },
      {
        id: 4,
        name: 'Direction des Affaires Generales',
        code: 'DAG',
        type: 'direction',
        responsable: 'Mme Helene Nkodo',
        usersCount: 28,
        depechesCount: 67,
      },
      {
        id: 5,
        name: 'Inspection Generale',
        code: 'IG',
        type: 'direction',
        responsable: 'M. Francois Owona',
        usersCount: 12,
        depechesCount: 34,
      },
    ],
  },
  {
    id: 100,
    name: 'Ministere de lAgriculture',
    code: 'MINADER',
    type: 'ministry',
    responsable: 'M. Gabriel Mbairobe',
    usersCount: 89,
    depechesCount: 234,
    children: [
      {
        id: 101,
        name: 'Direction de la Production Vegetale',
        code: 'DPV',
        type: 'direction',
        responsable: 'M. Samuel Ndi',
        usersCount: 34,
        depechesCount: 98,
      },
      {
        id: 102,
        name: 'Direction de la Production Animale',
        code: 'DPA',
        type: 'direction',
        responsable: 'Mme Judith Mbock',
        usersCount: 28,
        depechesCount: 76,
      },
    ],
  },
  {
    id: 200,
    name: 'Ministere de la Sante Publique',
    code: 'MINSANTE',
    type: 'ministry',
    responsable: 'Dr. Manaouda Malachie',
    usersCount: 124,
    depechesCount: 312,
  },
];

const typeConfig: Record<string, { label: string; color: string; borderColor: string; dotColor: string; bgLight: string }> = {
  ministry: { 
    label: 'Ministere', 
    color: 'bg-[#0F2A47] text-white',
    borderColor: 'border-[#0F2A47]',
    dotColor: 'bg-[#2273BB]',
    bgLight: 'bg-[#0F2A47]/5',
  },
  direction: { 
    label: 'Direction', 
    color: 'bg-amber-600 text-white',
    borderColor: 'border-amber-500',
    dotColor: 'bg-amber-500',
    bgLight: 'bg-amber-50',
  },
  service: { 
    label: 'Service', 
    color: 'bg-emerald-600 text-white',
    borderColor: 'border-emerald-500',
    dotColor: 'bg-emerald-500',
    bgLight: 'bg-emerald-50',
  },
  unit: { 
    label: 'Unite', 
    color: 'bg-purple-600 text-white',
    borderColor: 'border-purple-500',
    dotColor: 'bg-purple-500',
    bgLight: 'bg-purple-50',
  },
  cellule: { 
    label: 'Cellule', 
    color: 'bg-sky-600 text-white',
    borderColor: 'border-sky-500',
    dotColor: 'bg-sky-500',
    bgLight: 'bg-sky-50',
  },
  autre: { 
    label: 'Autre', 
    color: 'bg-gray-600 text-white',
    borderColor: 'border-gray-500',
    dotColor: 'bg-gray-500',
    bgLight: 'bg-gray-50',
  },
};

// Fonction pour obtenir la liste plate des entités avec leur hiérarchie
function flattenEntities(entities: Entity[], level = 0, prefix = ''): { entity: Entity; level: number; path: string }[] {
  let result: { entity: Entity; level: number; path: string }[] = [];
  for (const entity of entities) {
    const path = prefix ? `${prefix} > ${entity.name}` : entity.name;
    result.push({ entity, level, path });
    if (entity.children) {
      result = result.concat(flattenEntities(entity.children, level + 1, path));
    }
  }
  return result;
}

interface TreeNodeProps {
  entity: Entity;
  level: number;
  isLast: boolean;
  parentLines: boolean[];
  expandedNodes: Set<number>;
  onToggle: (id: number) => void;
  isCompact: boolean;
  onView: (entity: Entity) => void;
  onEdit: (entity: Entity) => void;
  onDelete: (entity: Entity) => void;
}

function TreeNode({ entity, level, isLast, parentLines, expandedNodes, onToggle, isCompact, onView, onEdit, onDelete }: TreeNodeProps) {
  const hasChildren = entity.children && entity.children.length > 0;
  const isExpanded = expandedNodes.has(entity.id);
  const config = typeConfig[entity.type];

  return (
    <div className="select-none">
      {/* Node row */}
      <div 
        className={cn(
          'group relative flex items-center transition-all',
          isCompact ? 'py-1.5' : 'py-2',
        )}
      >
        {/* Tree lines */}
        <div className="flex items-center shrink-0" style={{ width: `${level * 24}px` }}>
          {parentLines.map((showLine, idx) => (
            <div key={idx} className="relative w-6 h-full flex justify-center">
              {showLine && (
                <div className="absolute top-0 bottom-0 w-px bg-gray-300" />
              )}
            </div>
          ))}
        </div>

        {/* Connection line and expand button */}
        {level > 0 && (
          <div className="relative w-6 h-8 shrink-0">
            {/* Vertical line from parent */}
            <div className={cn(
              'absolute left-1/2 -translate-x-1/2 w-px bg-gray-300',
              isLast ? 'top-0 h-4' : 'top-0 bottom-0'
            )} />
            {/* Horizontal line to node */}
            <div className="absolute top-4 left-1/2 w-3 h-px bg-gray-300" />
          </div>
        )}

        {/* Expand/Collapse button */}
        <button
          onClick={() => hasChildren && onToggle(entity.id)}
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-md shrink-0 transition-all mr-2',
            hasChildren 
              ? 'hover:bg-gray-200 text-gray-600 cursor-pointer' 
              : 'text-transparent cursor-default'
          )}
        >
          {hasChildren && (
            isExpanded 
              ? <ChevronDown className="h-4 w-4" /> 
              : <ChevronRight className="h-4 w-4" />
          )}
        </button>

        {/* Entity content */}
        <div className={cn(
          'flex-1 flex items-center gap-3 rounded-lg border transition-all',
          isCompact ? 'px-3 py-2' : 'px-4 py-3',
          level === 0 
            ? 'bg-gradient-to-r from-[#0F2A47] to-[#1E3A5F] border-[#0F2A47] text-white shadow-md' 
            : cn('bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm', config.bgLight)
        )}>
          {/* Type indicator */}
          <div className={cn(
            'shrink-0 rounded-md flex items-center justify-center',
            isCompact ? 'h-8 w-8' : 'h-10 w-10',
            level === 0 ? 'bg-white/20' : config.color
          )}>
            <Building2 className={cn(
              isCompact ? 'h-4 w-4' : 'h-5 w-5',
              level === 0 ? 'text-[#D4A437]' : 'text-white'
            )} />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={cn(
                'font-semibold truncate',
                level === 0 ? 'text-white' : 'text-gray-900',
                isCompact ? 'text-sm' : 'text-base'
              )}>
                {entity.name}
              </span>
              <span className={cn(
                'font-mono shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium',
                level === 0 ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
              )}>
                {entity.code}
              </span>
              {level > 0 && (
                <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-medium', config.color)}>
                  {config.label}
                </span>
              )}
            </div>
            {!isCompact && (
              <div className={cn(
                'mt-1 flex items-center gap-4 text-xs',
                level === 0 ? 'text-white/70' : 'text-gray-500'
              )}>
                <span>{entity.responsable}</span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {entity.usersCount} utilisateurs
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  {entity.depechesCount} depeches
                </span>
              </div>
            )}
          </div>

          {/* Stats compact */}
          {isCompact && (
            <div className={cn(
              'hidden sm:flex items-center gap-4 text-xs shrink-0',
              level === 0 ? 'text-white/70' : 'text-gray-500'
            )}>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {entity.usersCount}
              </span>
              <span className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                {entity.depechesCount}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className={cn(
            'flex items-center gap-1 transition-opacity shrink-0',
            level === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          )}>
            <button 
              onClick={(e) => { e.stopPropagation(); onView(entity); }}
              className={cn(
              'p-1.5 rounded-md transition-colors',
              level === 0 
                ? 'text-white/70 hover:text-white hover:bg-white/10' 
                : 'text-gray-400 hover:text-[#2273BB] hover:bg-blue-50'
            )} title="Voir les détails">
              <Eye className="h-4 w-4" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(entity); }}
              className={cn(
              'p-1.5 rounded-md transition-colors',
              level === 0 
                ? 'text-white/70 hover:text-white hover:bg-white/10' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
            )} title="Modifier">
              <Edit className="h-4 w-4" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(entity); }}
              className={cn(
              'p-1.5 rounded-md transition-colors',
              level === 0 
                ? 'text-white/70 hover:text-white hover:bg-white/10' 
                : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
            )} title="Supprimer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div>
          {entity.children!.map((child, index) => (
            <TreeNode
              key={child.id}
              entity={child}
              level={level + 1}
              isLast={index === entity.children!.length - 1}
              parentLines={[...parentLines, !isLast]}
              expandedNodes={expandedNodes}
              onToggle={onToggle}
              isCompact={isCompact}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function countEntities(entities: Entity[]): { total: number; byType: Record<string, number> } {
  let total = 0;
  const byType: Record<string, number> = { ministry: 0, direction: 0, service: 0, unit: 0 };
  
  function count(list: Entity[]) {
    for (const entity of list) {
      total++;
      byType[entity.type]++;
      if (entity.children) count(entity.children);
    }
  }
  count(entities);
  return { total, byType };
}

function getAllIds(entities: Entity[]): number[] {
  let ids: number[] = [];
  for (const entity of entities) {
    ids.push(entity.id);
    if (entity.children) {
      ids = ids.concat(getAllIds(entity.children));
    }
  }
  return ids;
}

// Formulaire initial
const initialFormState: NewEntityForm = {
  name: '',
  code: '',
  type: 'service',
  parentId: 1, // MINCOM par défaut
  responsableId: null,
  canCreateDepeches: true,
  validationLevel: 'parent',
  description: '',
  email: '',
  phone: '',
  isActive: true,
};

export default function EntitesPage() {
  // const _router = useRouter();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompact, setIsCompact] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(() => new Set([1, 2, 3, 100]));
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; entity: Entity | null }>({
    isOpen: false,
    entity: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<NewEntityForm>(initialFormState);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof NewEntityForm, string>>>({});

  // Liste plate des entités pour le sélecteur
  const flatEntities = useMemo(() => flattenEntities(entitiesTree), []);

  // Validation du formulaire
  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof NewEntityForm, string>> = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Le nom de l\'entité est obligatoire';
    }
    if (!formData.code.trim()) {
      errors.code = 'Le code est obligatoire';
    } else if (!/^[A-Z0-9-]+$/.test(formData.code)) {
      errors.code = 'Le code doit être en majuscules (ex: DIR-COM)';
    }
    if (!formData.parentId && formData.type !== 'ministry') {
      errors.parentId = 'L\'entité parente est obligatoire';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Vérifier si le formulaire est valide pour activer le bouton
  const isFormValid = useMemo(() => {
    return formData.name.trim() !== '' && 
           formData.code.trim() !== '' && 
           (formData.parentId !== null || formData.type === 'ministry');
  }, [formData]);

  const handleView = (entity: Entity) => {
    setSelectedEntity(entity);
    setShowViewModal(true);
  };

  const handleEdit = (entity: Entity) => {
    setSelectedEntity(entity);
    // Pré-remplir le formulaire avec les données de l'entité
    setFormData({
      name: entity.name,
      code: entity.code,
      type: entity.type,
      parentId: entity.parentId || null,
      responsableId: mockUsers.find(u => u.name === entity.responsable)?.id || null,
      canCreateDepeches: entity.canCreateDepeches ?? true,
      validationLevel: entity.validationLevel || 'parent',
      description: '',
      email: '',
      phone: '',
      isActive: entity.isActive ?? true,
    });
    setShowEditModal(true);
  };

  const handleDeleteClick = (entity: Entity) => {
    setDeleteModal({ isOpen: true, entity });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.entity) return;
    
    setIsDeleting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    showToast(`Entité "${deleteModal.entity.name}" supprimée avec succès`, 'success');
    setDeleteModal({ isOpen: false, entity: null });
    setIsDeleting(false);
  };

  const handleCreateEntity = async () => {
    if (!validateForm()) {
      showToast('Veuillez corriger les erreurs du formulaire', 'warning');
      return;
    }
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Responsable sélectionné (placeholder pour future logique)
    mockUsers.find(u => u.id === formData.responsableId);
    // Responsable sélectionné (placeholder pour future logique)
    mockUsers.find(u => u.id === formData.responsableId);
    showToast(`Entité "${formData.name}" créée avec succès`, 'success');
    setShowCreateModal(false);
    setFormData(initialFormState);
    setFormErrors({});
    setShowOptionalFields(false);
    setIsSubmitting(false);
  };

  const handleUpdateEntity = async () => {
    if (!validateForm()) {
      showToast('Veuillez corriger les erreurs du formulaire', 'warning');
      return;
    }
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    showToast(`Entité "${formData.name}" modifiée avec succès`, 'success');
    setShowEditModal(false);
    setFormData(initialFormState);
    setFormErrors({});
    setSelectedEntity(null);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setFormErrors({});
    setShowOptionalFields(false);
  };

  const toggleNode = (id: number) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedNodes(new Set(getAllIds(entitiesTree)));
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  const stats = countEntities(entitiesTree);

  return (
    <MainLayout
      title="Entites"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Entites' }]}
      pageType="A"
    >
      {/* Stats */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5 mb-6">
        <div className="card p-4 col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FolderTree className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Total entites</p>
            </div>
          </div>
        </div>
        {Object.entries(typeConfig).map(([type, config]) => (
          <div key={type} className="card p-4">
            <div className="flex items-center gap-3">
              <span className={cn('h-3 w-3 rounded-full shrink-0', config.dotColor)} />
              <div>
                <p className="text-xl font-bold text-gray-900">{stats.byType[type]}</p>
                <p className="text-xs text-gray-500">{config.label}s</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 mb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une entite..."
              className="input pl-10 w-64"
            />
          </div>
          
          <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setIsCompact(false)}
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all',
                !isCompact ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              <Maximize2 className="h-4 w-4" />
              Detaille
            </button>
            <button
              onClick={() => setIsCompact(true)}
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all',
                isCompact ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              <Minimize2 className="h-4 w-4" />
              Compact
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={expandAll} className="btn btn-ghost text-sm">
            Tout deplier
          </button>
          <button onClick={collapseAll} className="btn btn-ghost text-sm">
            Tout replier
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4" />
            Nouvelle entite
          </button>
        </div>
      </div>

      {/* Tree */}
      <div className="card p-4 lg:p-6">
        <div className="space-y-1">
          {entitiesTree.map((entity, index) => (
            <TreeNode
              key={entity.id}
              entity={entity}
              level={0}
              isLast={index === entitiesTree.length - 1}
              parentLines={[]}
              expandedNodes={expandedNodes}
              onToggle={toggleNode}
              isCompact={isCompact}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
        <span className="font-medium">Legende :</span>
        {Object.entries(typeConfig).map(([type, config]) => (
          <span key={type} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', config.dotColor)} />
            {config.label}
          </span>
        ))}
      </div>

      {/* Modal de création d'entité - Formulaire amélioré conforme au PRD */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => { setShowCreateModal(false); resetForm(); }}
        title="Nouvelle entité"
        size="2xl"
      >
        <div className="max-h-[70vh] overflow-y-auto pr-4 -mr-4">
          {/* Section: Informations principales */}
          <div className="space-y-4 pb-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#2273BB]" />
              Informations principales
            </h3>
            
            {/* Nom de l'entité */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de l'entité <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={cn('input', formErrors.name && 'border-red-300 focus:border-red-500 focus:ring-red-500')}
                placeholder="Ex: Direction de la Communication"
              />
              {formErrors.name && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.name}
                </p>
              )}
            </div>

            {/* Code / Acronyme */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Code / Acronyme <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                className={cn('input font-mono', formErrors.code && 'border-red-300 focus:border-red-500 focus:ring-red-500')}
                placeholder="Ex: DIR-COM"
                maxLength={20}
              />
              {formErrors.code ? (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.code}
                </p>
              ) : (
                <p className="mt-1 text-xs text-gray-500">Majuscules et tirets uniquement (ex: MINCOM, DIR-COM, CELL-JUR)</p>
              )}
            </div>

            {/* Type d'entité et Entité parente */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type d'entité <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Entity['type'] })}
                  className="input"
                >
                  {entityTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Entité parente <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.parentId || ''}
                  onChange={(e) => setFormData({ ...formData, parentId: e.target.value ? Number(e.target.value) : null })}
                  className={cn('input', formErrors.parentId && 'border-red-300 focus:border-red-500 focus:ring-red-500')}
                >
                  <option value="">— Aucune (entité racine) —</option>
                  {flatEntities.map(({ entity, level }) => (
                    <option key={entity.id} value={entity.id}>
                      {'  '.repeat(level)}{level > 0 ? '└ ' : ''}{entity.name} ({entity.code})
                    </option>
                  ))}
                </select>
                {formErrors.parentId && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {formErrors.parentId}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Séparateur */}
          <div className="border-t border-gray-200 my-4" />

          {/* Section: Configuration */}
          <div className="space-y-4 pb-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide flex items-center gap-2">
              <FolderTree className="h-4 w-4 text-[#2273BB]" />
              Configuration
            </h3>

            {/* Responsable principal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Responsable principal
              </label>
              <select
                value={formData.responsableId || ''}
                onChange={(e) => setFormData({ ...formData, responsableId: e.target.value ? Number(e.target.value) : null })}
                className="input"
              >
                <option value="">— Sélectionner un responsable —</option>
                {mockUsers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} — {user.role} ({user.entity})
                  </option>
                ))}
              </select>
              {formData.responsableId && (
                <div className="mt-2 flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  {(() => {
                    const user = mockUsers.find(u => u.id === formData.responsableId);
                    if (!user) return null;
                    return (
                      <>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2273BB] text-white text-sm font-semibold">
                          {user.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.role}</p>
                        </div>
                        <button
                          onClick={() => setFormData({ ...formData, responsableId: null })}
                          className="p-1 rounded hover:bg-gray-200 text-gray-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Autorisation de création de dépêches */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Autorisation de création de dépêches</p>
                <p className="text-xs text-gray-500">Cette entité peut créer et soumettre des dépêches</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={formData.canCreateDepeches}
                onClick={() => setFormData({ ...formData, canCreateDepeches: !formData.canCreateDepeches })}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  formData.canCreateDepeches ? 'bg-[#2273BB]' : 'bg-gray-300'
                )}
              >
                <span className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  formData.canCreateDepeches ? 'translate-x-6' : 'translate-x-1'
                )} />
              </button>
            </div>

            {/* Niveau de validation requis */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Niveau de validation requis
              </label>
              <select
                value={formData.validationLevel}
                onChange={(e) => setFormData({ ...formData, validationLevel: e.target.value as 'parent' | 'parent_central' | 'central' })}
                className="input"
              >
                {validationLevels.map(level => (
                  <option key={level.value} value={level.value}>{level.label}</option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Définit le circuit de validation par défaut pour les dépêches de cette entité
              </p>
            </div>
          </div>

          {/* Section optionnelle (repliable) */}
          <div className="border-t border-gray-200 mt-4">
            <button
              type="button"
              onClick={() => setShowOptionalFields(!showOptionalFields)}
              className="flex items-center justify-between w-full py-3 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                Informations complémentaires (optionnel)
              </span>
              {showOptionalFields ? (
                <ChevronUp className="h-4 w-4 text-gray-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-400" />
              )}
            </button>

            {showOptionalFields && (
              <div className="space-y-4 pb-4 animate-fade-in">
                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description de l'entité
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input resize-none"
                    rows={3}
                    placeholder="Description des missions et attributions de l'entité..."
                  />
                </div>

                {/* Contacts */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Mail className="h-3 w-3 inline-block mr-1" />
                      Email institutionnel
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input"
                      placeholder="direction@mincom.cm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Phone className="h-3 w-3 inline-block mr-1" />
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input"
                      placeholder="+237 222 XX XX XX"
                    />
                  </div>
                </div>

                {/* Statut */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Statut de l'entité</p>
                    <p className="text-xs text-gray-500">
                      {formData.isActive ? 'L\'entité est active et opérationnelle' : 'L\'entité est désactivée'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-xs font-medium',
                      formData.isActive ? 'text-emerald-600' : 'text-gray-500'
                    )}>
                      {formData.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={formData.isActive}
                      onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                      className={cn(
                        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                        formData.isActive ? 'bg-emerald-500' : 'bg-gray-300'
                      )}
                    >
                      <span className={cn(
                        'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                        formData.isActive ? 'translate-x-6' : 'translate-x-1'
                      )} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer avec boutons */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
          <button 
            onClick={() => { setShowCreateModal(false); resetForm(); }} 
            className="btn btn-ghost"
            disabled={isSubmitting}
          >
            Annuler
          </button>
          <button 
            onClick={handleCreateEntity} 
            className="btn btn-primary"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Création...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Créer l'entité
              </>
            )}
          </button>
        </div>
      </Modal>

      {/* Modal de visualisation d'entité */}
      <Modal
        isOpen={showViewModal}
        onClose={() => { setShowViewModal(false); setSelectedEntity(null); }}
        title={selectedEntity?.name || 'Détails de l\'entité'}
        size="md"
      >
        {selectedEntity && (
          <div className="space-y-4">
            {/* En-tête avec type */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className={cn(
                'h-12 w-12 rounded-lg flex items-center justify-center',
                typeConfig[selectedEntity.type]?.color || 'bg-gray-500 text-white'
              )}>
                <Building2 className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{selectedEntity.name}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <span className="font-mono bg-gray-200 px-1.5 py-0.5 rounded text-xs">{selectedEntity.code}</span>
                  <span>•</span>
                  <span>{typeConfig[selectedEntity.type]?.label || 'Entité'}</span>
                </p>
              </div>
            </div>

            {/* Informations */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Responsable</p>
                <p className="text-sm font-medium text-gray-900">{selectedEntity.responsable}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Utilisateurs</p>
                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                  <Users className="h-4 w-4 text-[#2273BB]" />
                  {selectedEntity.usersCount}
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Dépêches</p>
                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                  <FileText className="h-4 w-4 text-[#2273BB]" />
                  {selectedEntity.depechesCount}
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Sous-entités</p>
                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                  <FolderTree className="h-4 w-4 text-[#2273BB]" />
                  {selectedEntity.children?.length || 0}
                </p>
              </div>
            </div>

            {/* Sous-entités */}
            {selectedEntity.children && selectedEntity.children.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Sous-entités directes</p>
                <div className="space-y-1">
                  {selectedEntity.children.map(child => (
                    <div key={child.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className={cn('h-2 w-2 rounded-full', typeConfig[child.type]?.dotColor)} />
                      <span className="text-sm text-gray-900">{child.name}</span>
                      <span className="text-xs text-gray-500 font-mono">({child.code})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
          <button 
            onClick={() => { setShowViewModal(false); setSelectedEntity(null); }} 
            className="btn btn-ghost"
          >
            Fermer
          </button>
          <button 
            onClick={() => { 
              setShowViewModal(false); 
              if (selectedEntity) handleEdit(selectedEntity);
            }} 
            className="btn btn-primary"
          >
            <Edit className="h-4 w-4" />
            Modifier
          </button>
        </div>
      </Modal>

      {/* Modal d'édition d'entité */}
      <Modal
        isOpen={showEditModal}
        onClose={() => { setShowEditModal(false); setSelectedEntity(null); resetForm(); }}
        title={`Modifier : ${selectedEntity?.name || ''}`}
        size="2xl"
      >
        <div className="max-h-[70vh] overflow-y-auto pr-4 -mr-4">
          {/* Section: Informations principales */}
          <div className="space-y-4 pb-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#2273BB]" />
              Informations principales
            </h3>
            
            {/* Nom de l'entité */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de l'entité <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={cn('input', formErrors.name && 'border-red-300 focus:border-red-500 focus:ring-red-500')}
                placeholder="Ex: Direction de la Communication"
              />
              {formErrors.name && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.name}
                </p>
              )}
            </div>

            {/* Code / Acronyme */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Code / Acronyme <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                className={cn('input font-mono', formErrors.code && 'border-red-300 focus:border-red-500 focus:ring-red-500')}
                placeholder="Ex: DIR-COM"
                maxLength={20}
              />
            </div>

            {/* Type d'entité et Entité parente */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type d'entité
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Entity['type'] })}
                  className="input"
                >
                  {entityTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Entité parente
                </label>
                <select
                  value={formData.parentId || ''}
                  onChange={(e) => setFormData({ ...formData, parentId: e.target.value ? Number(e.target.value) : null })}
                  className="input"
                >
                  <option value="">— Aucune (entité racine) —</option>
                  {flatEntities.filter(f => f.entity.id !== selectedEntity?.id).map(({ entity, level }) => (
                    <option key={entity.id} value={entity.id}>
                      {'  '.repeat(level)}{level > 0 ? '└ ' : ''}{entity.name} ({entity.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Responsable */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Responsable principal
              </label>
              <select
                value={formData.responsableId || ''}
                onChange={(e) => setFormData({ ...formData, responsableId: e.target.value ? Number(e.target.value) : null })}
                className="input"
              >
                <option value="">— Sélectionner un responsable —</option>
                {mockUsers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} — {user.role}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Séparateur */}
          <div className="border-t border-gray-200 my-4" />

          {/* Configuration */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Autorisation de création de dépêches</p>
                <p className="text-xs text-gray-500">Cette entité peut créer et soumettre des dépêches</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={formData.canCreateDepeches}
                onClick={() => setFormData({ ...formData, canCreateDepeches: !formData.canCreateDepeches })}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  formData.canCreateDepeches ? 'bg-[#2273BB]' : 'bg-gray-300'
                )}
              >
                <span className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  formData.canCreateDepeches ? 'translate-x-6' : 'translate-x-1'
                )} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Statut de l'entité</p>
                <p className="text-xs text-gray-500">
                  {formData.isActive ? 'L\'entité est active' : 'L\'entité est désactivée'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={formData.isActive}
                onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  formData.isActive ? 'bg-emerald-500' : 'bg-gray-300'
                )}
              >
                <span className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  formData.isActive ? 'translate-x-6' : 'translate-x-1'
                )} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
          <button 
            onClick={() => { setShowEditModal(false); setSelectedEntity(null); resetForm(); }} 
            className="btn btn-ghost"
            disabled={isSubmitting}
          >
            Annuler
          </button>
          <button 
            onClick={handleUpdateEntity} 
            className="btn btn-primary"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Enregistrement...
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                Enregistrer les modifications
              </>
            )}
          </button>
        </div>
      </Modal>

      {/* Modal de confirmation de suppression */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, entity: null })}
        onConfirm={handleDeleteConfirm}
        title="Supprimer l'entité"
        message={`Êtes-vous sûr de vouloir supprimer l'entité "${deleteModal.entity?.name}" ? Cette action est irréversible et supprimera également toutes les sous-entités.`}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
        isLoading={isDeleting}
      />
    </MainLayout>
  );
}
