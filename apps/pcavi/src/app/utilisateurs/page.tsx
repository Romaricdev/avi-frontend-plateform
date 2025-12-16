'use client';

/**
 * Page Utilisateurs - Vue hierarchique par entite avec actions mockées
 * Affiche toujours les utilisateurs dans leur contexte organisationnel
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Plus, 
  Search, 
  ChevronRight,
  ChevronDown,
  Building2,
  Mail,
  Phone,
  Edit,
  Trash2,
  Eye,
  ShieldCheck,
  Crown,
  Maximize2,
  Minimize2,
  UserPlus,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { ConfirmModal, useToast } from '@/components/ui';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'validateur' | 'redacteur' | 'lecteur';
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
  position: string;
  lastActivity: string;
}

interface EntityNode {
  id: number;
  name: string;
  code: string;
  type: 'ministry' | 'direction' | 'service' | 'unit';
  users: User[];
  children?: EntityNode[];
}

const organizationTree: EntityNode[] = [
  {
    id: 1,
    name: 'Ministere de la Communication',
    code: 'MINCOM',
    type: 'ministry',
    users: [
      {
        id: 1,
        name: 'M. Rene Emmanuel Sadi',
        email: 'ministre@mincom.cm',
        phone: '+237 222 20 00 01',
        role: 'admin',
        status: 'active',
        position: 'Ministre',
        lastActivity: 'Aujourdhui',
      },
    ],
    children: [
      {
        id: 2,
        name: 'Secretariat General',
        code: 'SG',
        type: 'direction',
        users: [
          {
            id: 2,
            name: 'Jean-Pierre Biyiti',
            email: 'jp.biyiti@mincom.cm',
            phone: '+237 222 20 00 02',
            role: 'validateur',
            status: 'active',
            position: 'Secretaire General',
            lastActivity: 'Il y a 1h',
          },
          {
            id: 3,
            name: 'Marie-Claire Ateba',
            email: 'mc.ateba@mincom.cm',
            phone: '+237 222 20 00 03',
            role: 'redacteur',
            status: 'active',
            position: 'Assistante',
            lastActivity: 'Il y a 3h',
          },
        ],
        children: [
          {
            id: 21,
            name: 'Cellule de Communication',
            code: 'CELCOM',
            type: 'service',
            users: [
              {
                id: 21,
                name: 'Claire Essomba',
                email: 'c.essomba@mincom.cm',
                phone: '+237 222 20 00 21',
                role: 'validateur',
                status: 'active',
                position: 'Chef de Cellule',
                lastActivity: 'Il y a 2h',
              },
              {
                id: 22,
                name: 'Paul Mbock',
                email: 'p.mbock@mincom.cm',
                phone: '+237 222 20 00 22',
                role: 'redacteur',
                status: 'active',
                position: 'Charge de Com',
                lastActivity: 'Aujourdhui',
              },
            ],
          },
        ],
      },
      {
        id: 3,
        name: 'Direction de la Communication',
        code: 'DC',
        type: 'direction',
        users: [
          {
            id: 31,
            name: 'Pierre Atanga',
            email: 'p.atanga@mincom.cm',
            phone: '+237 222 20 00 10',
            role: 'validateur',
            status: 'active',
            position: 'Directeur',
            lastActivity: 'Il y a 30min',
          },
          {
            id: 32,
            name: 'Sylvie Mbarga',
            email: 's.mbarga@mincom.cm',
            phone: '+237 222 20 00 11',
            role: 'validateur',
            status: 'active',
            position: 'Directeur Adjoint',
            lastActivity: 'Hier',
          },
        ],
        children: [
          {
            id: 31,
            name: 'Service Presse Ecrite',
            code: 'SPE',
            type: 'service',
            users: [
              {
                id: 311,
                name: 'Marie Kone',
                email: 'm.kone@mincom.cm',
                phone: '+237 222 20 00 20',
                role: 'validateur',
                status: 'active',
                position: 'Chef de Service',
                lastActivity: 'Il y a 1h',
              },
              {
                id: 312,
                name: 'Jean Dupont',
                email: 'j.dupont@mincom.cm',
                phone: '+237 222 20 00 21',
                role: 'redacteur',
                status: 'active',
                position: 'Redacteur Principal',
                lastActivity: 'Aujourdhui',
              },
              {
                id: 313,
                name: 'Aminata Diallo',
                email: 'a.diallo@mincom.cm',
                phone: '+237 222 20 00 22',
                role: 'redacteur',
                status: 'active',
                position: 'Redactrice',
                lastActivity: 'Il y a 2h',
              },
              {
                id: 314,
                name: 'Paul Essomba',
                email: 'p.essomba@mincom.cm',
                phone: '+237 222 20 00 23',
                role: 'lecteur',
                status: 'pending',
                position: 'Stagiaire',
                lastActivity: 'Jamais',
              },
            ],
            children: [
              {
                id: 311,
                name: 'Unite Redaction',
                code: 'UR',
                type: 'unit',
                users: [
                  {
                    id: 3111,
                    name: 'Francis Ndi',
                    email: 'f.ndi@mincom.cm',
                    phone: '+237 222 20 00 30',
                    role: 'redacteur',
                    status: 'active',
                    position: 'Redacteur',
                    lastActivity: 'Il y a 4h',
                  },
                  {
                    id: 3112,
                    name: 'Rose Eyenga',
                    email: 'r.eyenga@mincom.cm',
                    phone: '+237 222 20 00 31',
                    role: 'redacteur',
                    status: 'inactive',
                    position: 'Redactrice',
                    lastActivity: 'Il y a 2 semaines',
                  },
                ],
              },
            ],
          },
          {
            id: 32,
            name: 'Service Audiovisuel',
            code: 'SAV',
            type: 'service',
            users: [
              {
                id: 321,
                name: 'Louis Kamga',
                email: 'l.kamga@mincom.cm',
                phone: '+237 222 20 00 30',
                role: 'validateur',
                status: 'active',
                position: 'Chef de Service',
                lastActivity: 'Il y a 5h',
              },
            ],
          },
        ],
      },
      {
        id: 4,
        name: 'Direction des Affaires Generales',
        code: 'DAG',
        type: 'direction',
        users: [
          {
            id: 41,
            name: 'Helene Nkodo',
            email: 'h.nkodo@mincom.cm',
            phone: '+237 222 20 00 40',
            role: 'validateur',
            status: 'active',
            position: 'Directrice',
            lastActivity: 'Hier',
          },
        ],
      },
    ],
  },
];

const roleConfig = {
  admin: { 
    label: 'Admin', 
    fullLabel: 'Administrateur',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    dotColor: 'bg-purple-500',
    icon: Crown,
  },
  validateur: { 
    label: 'Valid.', 
    fullLabel: 'Validateur',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    dotColor: 'bg-blue-500',
    icon: ShieldCheck,
  },
  redacteur: { 
    label: 'Redac.', 
    fullLabel: 'Redacteur',
    color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    dotColor: 'bg-emerald-500',
    icon: Users,
  },
  lecteur: { 
    label: 'Lect.', 
    fullLabel: 'Lecteur',
    color: 'bg-gray-100 text-gray-600 border-gray-200',
    dotColor: 'bg-gray-400',
    icon: Eye,
  },
};

const statusConfig = {
  active: { label: 'Actif', color: 'bg-green-500', ring: 'ring-green-500' },
  inactive: { label: 'Inactif', color: 'bg-gray-400', ring: 'ring-gray-400' },
  pending: { label: 'En attente', color: 'bg-amber-500', ring: 'ring-amber-500' },
};

const entityTypeConfig = {
  ministry: { dotColor: 'bg-[#2273BB]', bgColor: 'bg-[#0F2A47]' },
  direction: { dotColor: 'bg-amber-500', bgColor: 'bg-amber-600' },
  service: { dotColor: 'bg-emerald-500', bgColor: 'bg-emerald-600' },
  unit: { dotColor: 'bg-purple-500', bgColor: 'bg-purple-600' },
};

interface UserCardProps {
  user: User;
  isCompact: boolean;
}

function UserCard({ user, isCompact }: UserCardProps) {
  const role = roleConfig[user.role];
  const status = statusConfig[user.status];
  const RoleIcon = role.icon;

  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  if (isCompact) {
    return (
      <div className="group flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
        <div className="relative">
          <div className={cn(
            'flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-white',
            role.dotColor
          )}>
            {initials}
          </div>
          <span className={cn(
            'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white',
            status.color
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
          <p className="text-xs text-gray-500 truncate">{user.position}</p>
        </div>
        <span className={cn('text-[10px] px-1.5 py-0.5 rounded border', role.color)}>
          {role.label}
        </span>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
          <button className="p-1 rounded hover:bg-gray-200" title="Voir">
            <Eye className="h-3.5 w-3.5 text-gray-500" />
          </button>
          <button className="p-1 rounded hover:bg-gray-200" title="Modifier">
            <Edit className="h-3.5 w-3.5 text-gray-500" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group card p-4 hover:shadow-md transition-all">
      <div className="flex items-start gap-3">
        <div className="relative">
          <div className={cn(
            'flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-white shadow-sm',
            role.dotColor
          )}>
            {initials}
          </div>
          <span className={cn(
            'absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white',
            status.color
          )} title={status.label} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold text-gray-900">{user.name}</p>
            <span className={cn('text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1', role.color)}>
              <RoleIcon className="h-3 w-3" />
              {role.fullLabel}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-0.5">{user.position}</p>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 shrink-0">
          <button className="p-1.5 rounded-md hover:bg-gray-100" title="Voir">
            <Eye className="h-4 w-4 text-gray-500" />
          </button>
          <button className="p-1.5 rounded-md hover:bg-gray-100" title="Modifier">
            <Edit className="h-4 w-4 text-gray-500" />
          </button>
          <button className="p-1.5 rounded-md hover:bg-red-50" title="Supprimer">
            <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs text-gray-500">
        <a href={`mailto:${user.email}`} className="flex items-center gap-1.5 hover:text-blue-600 truncate">
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{user.email}</span>
        </a>
        <a href={`tel:${user.phone}`} className="flex items-center gap-1.5 hover:text-blue-600">
          <Phone className="h-3.5 w-3.5 shrink-0" />
          {user.phone}
        </a>
      </div>

      <p className="mt-2 text-[10px] text-gray-400">
        Derniere activite : {user.lastActivity}
      </p>
    </div>
  );
}

interface EntityBranchProps {
  entity: EntityNode;
  level: number;
  isLast: boolean;
  parentLines: boolean[];
  expandedNodes: Set<number>;
  onToggle: (id: number) => void;
  isCompact: boolean;
}

function EntityBranch({ entity, level, isLast, parentLines, expandedNodes, onToggle, isCompact }: EntityBranchProps) {
  const hasChildren = (entity.children && entity.children.length > 0) || entity.users.length > 0;
  const isExpanded = expandedNodes.has(entity.id);
  const typeConfig = entityTypeConfig[entity.type];

  return (
    <div>
      {/* Entity header */}
      <div className="flex items-center">
        {/* Tree lines */}
        <div className="flex items-center shrink-0" style={{ width: `${level * 24}px` }}>
          {parentLines.map((showLine, idx) => (
            <div key={idx} className="relative w-6 h-12 flex justify-center">
              {showLine && (
                <div className="absolute top-0 bottom-0 w-px bg-gray-300" />
              )}
            </div>
          ))}
        </div>

        {/* Connection line */}
        {level > 0 && (
          <div className="relative w-6 h-12 shrink-0">
            <div className={cn(
              'absolute left-1/2 -translate-x-1/2 w-px bg-gray-300',
              isLast ? 'top-0 h-6' : 'top-0 bottom-0'
            )} />
            <div className="absolute top-6 left-1/2 w-3 h-px bg-gray-300" />
          </div>
        )}

        {/* Toggle */}
        <button
          onClick={() => onToggle(entity.id)}
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg shrink-0 mr-2 transition-all',
            hasChildren ? 'hover:bg-gray-200 text-gray-600' : 'text-transparent'
          )}
        >
          {hasChildren && (isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />)}
        </button>

        {/* Entity header card */}
        <div className={cn(
          'flex-1 flex items-center gap-3 rounded-lg px-4 py-3 transition-all',
          level === 0 
            ? 'bg-gradient-to-r from-[#0F2A47] to-[#1E3A5F] text-white shadow-md' 
            : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm'
        )}>
          <div className={cn(
            'h-8 w-8 rounded-lg flex items-center justify-center shrink-0',
            level === 0 ? 'bg-white/20' : typeConfig.bgColor
          )}>
            <Building2 className={cn('h-4 w-4', level === 0 ? 'text-[#D4A437]' : 'text-white')} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={cn('font-semibold', level === 0 ? 'text-white' : 'text-gray-900')}>
                {entity.name}
              </span>
              <span className={cn(
                'text-[10px] font-mono px-1.5 py-0.5 rounded',
                level === 0 ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
              )}>
                {entity.code}
              </span>
            </div>
          </div>

          <div className={cn(
            'flex items-center gap-1 text-xs shrink-0',
            level === 0 ? 'text-white/70' : 'text-gray-500'
          )}>
            <Users className="h-3.5 w-3.5" />
            <span className="font-medium">{entity.users.length}</span>
            <span className="hidden sm:inline">utilisateur{entity.users.length > 1 ? 's' : ''}</span>
          </div>

          <button className={cn(
            'p-1.5 rounded-md transition-colors shrink-0',
            level === 0 
              ? 'text-white/70 hover:text-white hover:bg-white/10' 
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
          )}>
            <UserPlus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Users and children */}
      {isExpanded && (
        <div>
          {/* Users grid */}
          {entity.users.length > 0 && (
            <div className="flex">
              {/* Tree alignment */}
              <div className="shrink-0" style={{ width: `${(level + 1) * 24 + 40}px` }}>
                <div className="flex h-full">
                  {[...parentLines, !isLast].map((showLine, idx) => (
                    <div key={idx} className="relative w-6 flex justify-center">
                      {showLine && <div className="absolute top-0 bottom-0 w-px bg-gray-300" />}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Users */}
              <div className={cn(
                'flex-1 py-3',
                isCompact ? 'space-y-1' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3'
              )}>
                {entity.users.map((user) => (
                  <UserCard key={user.id} user={user} isCompact={isCompact} />
                ))}
              </div>
            </div>
          )}

          {/* Children entities */}
          {entity.children && entity.children.map((child, index) => (
            <EntityBranch
              key={child.id}
              entity={child}
              level={level + 1}
              isLast={index === entity.children!.length - 1}
              parentLines={[...parentLines, !isLast]}
              expandedNodes={expandedNodes}
              onToggle={onToggle}
              isCompact={isCompact}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function countStats(nodes: EntityNode[]): { total: number; active: number; inactive: number; pending: number; byRole: Record<string, number> } {
  let total = 0;
  let active = 0;
  let inactive = 0;
  let pending = 0;
  const byRole: Record<string, number> = { admin: 0, validateur: 0, redacteur: 0, lecteur: 0 };

  function count(list: EntityNode[]) {
    for (const node of list) {
      for (const user of node.users) {
        total++;
        if (user.status === 'active') active++;
        if (user.status === 'inactive') inactive++;
        if (user.status === 'pending') pending++;
        byRole[user.role]++;
      }
      if (node.children) count(node.children);
    }
  }
  count(nodes);
  return { total, active, inactive, pending, byRole };
}

function getAllIds(nodes: EntityNode[]): number[] {
  let ids: number[] = [];
  for (const node of nodes) {
    ids.push(node.id);
    if (node.children) ids = ids.concat(getAllIds(node.children));
  }
  return ids;
}

export default function UtilisateursPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompact, setIsCompact] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(() => new Set([1, 2, 3, 21, 31]));
  const [filterRole, setFilterRole] = useState<string>('all');
  const [actionModal, setActionModal] = useState<{
    isOpen: boolean;
    type: 'activate' | 'deactivate' | 'delete';
    user: User | null;
  }>({ isOpen: false, type: 'activate', user: null });
  const [isProcessing, setIsProcessing] = useState(false);

  // const handleUserAction = (type: 'activate' | 'deactivate' | 'delete', user: User) => {
  //   setActionModal({ isOpen: true, type, user });
  // };

  const confirmAction = async () => {
    if (!actionModal.user) return;
    
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const messages = {
      activate: `Utilisateur "${actionModal.user.name}" activé avec succès`,
      deactivate: `Utilisateur "${actionModal.user.name}" désactivé`,
      delete: `Utilisateur "${actionModal.user.name}" supprimé`,
    };
    
    showToast(messages[actionModal.type], actionModal.type === 'delete' ? 'warning' : 'success');
    setIsProcessing(false);
    setActionModal({ isOpen: false, type: 'activate', user: null });
  };

  const handleCreateUser = () => {
    router.push('/utilisateurs/creer');
  };

  const toggleNode = (id: number) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const expandAll = () => setExpandedNodes(new Set(getAllIds(organizationTree)));
  const collapseAll = () => setExpandedNodes(new Set());

  const stats = countStats(organizationTree);

  return (
    <MainLayout
      title="Utilisateurs"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Utilisateurs' }]}
      pageType="A"
    >
      {/* Stats */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5 mb-6">
        <div className="card p-4 col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.active}</p>
              <p className="text-xs text-gray-500">Actifs</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-gray-400" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.inactive}</p>
              <p className="text-xs text-gray-500">Inactifs</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.pending}</p>
              <p className="text-xs text-gray-500">En attente</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100">
              <ShieldCheck className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.byRole.validateur}</p>
              <p className="text-xs text-gray-500">Validateurs</p>
            </div>
          </div>
        </div>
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
              placeholder="Rechercher un utilisateur..."
              className="input pl-10 w-64"
            />
          </div>

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="input w-44"
          >
            <option value="all">Tous les roles</option>
            <option value="admin">Administrateurs</option>
            <option value="validateur">Validateurs</option>
            <option value="redacteur">Redacteurs</option>
            <option value="lecteur">Lecteurs</option>
          </select>
          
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
            onClick={handleCreateUser}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4" />
            Nouvel utilisateur
          </button>
        </div>
      </div>

      {/* Organization tree */}
      <div className="card p-4 lg:p-6">
        {organizationTree.map((entity, index) => (
          <EntityBranch
            key={entity.id}
            entity={entity}
            level={0}
            isLast={index === organizationTree.length - 1}
            parentLines={[]}
            expandedNodes={expandedNodes}
            onToggle={toggleNode}
            isCompact={isCompact}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
        <span className="font-medium">Roles :</span>
        {Object.entries(roleConfig).map(([role, config]) => (
          <span key={role} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', config.dotColor)} />
            {config.fullLabel}
          </span>
        ))}
      </div>

      {/* Modal de confirmation d'action */}
      <ConfirmModal
        isOpen={actionModal.isOpen}
        onClose={() => setActionModal({ isOpen: false, type: 'activate', user: null })}
        onConfirm={confirmAction}
        title={
          actionModal.type === 'activate' ? 'Activer l\'utilisateur' :
          actionModal.type === 'deactivate' ? 'Désactiver l\'utilisateur' :
          'Supprimer l\'utilisateur'
        }
        message={
          actionModal.type === 'activate' 
            ? `Êtes-vous sûr de vouloir activer l'utilisateur "${actionModal.user?.name}" ? Il pourra accéder au système.`
            : actionModal.type === 'deactivate'
            ? `Êtes-vous sûr de vouloir désactiver l'utilisateur "${actionModal.user?.name}" ? Il ne pourra plus se connecter.`
            : `Êtes-vous sûr de vouloir supprimer l'utilisateur "${actionModal.user?.name}" ? Cette action est irréversible.`
        }
        confirmText={
          actionModal.type === 'activate' ? 'Activer' :
          actionModal.type === 'deactivate' ? 'Désactiver' :
          'Supprimer'
        }
        cancelText="Annuler"
        variant={actionModal.type === 'delete' ? 'danger' : actionModal.type === 'deactivate' ? 'warning' : 'primary'}
        isLoading={isProcessing}
      />
    </MainLayout>
  );
}
