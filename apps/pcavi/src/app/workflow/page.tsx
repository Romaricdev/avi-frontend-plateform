'use client';

/**
 * Page Workflow - Suivi des validations avec actions mockées
 * - Redacteur : voir ses depeches et leur statut de validation
 * - Admin/Validateur : valider et voir tous les statuts par niveau
 */

import { useState } from 'react';
import { 
  GitBranch, 
  CheckCircle, 
  Clock, 
  XCircle,
  AlertCircle,
  ChevronRight,
  Eye,
  Check,
  X,
  MessageSquare,
  Search,
  User,
  Building2,
  FileText,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { ConfirmModal, useToast } from '@/components/ui';

// Simulation du role utilisateur (en prod, viendrait de l'auth)
type UserRole = 'redacteur' | 'validateur' | 'admin';
const currentUserRole: UserRole = 'admin'; // Changer pour tester les vues

interface ValidationStep {
  id: number;
  name: string;
  role: string;
  status: 'completed' | 'current' | 'pending' | 'rejected';
  validator?: string;
  date?: string;
  comment?: string;
}

interface Depeche {
  id: number;
  titre: string;
  auteur: string;
  entite: string;
  dateCreation: string;
  currentStep: number;
  totalSteps: number;
  status: 'en_cours' | 'validee' | 'rejetee' | 'en_attente';
  steps: ValidationStep[];
}

const mockDepeches: Depeche[] = [
  {
    id: 1,
    titre: 'Communique sur la politique agricole 2025',
    auteur: 'Jean Dupont',
    entite: 'MINCOM / DC / SPE',
    dateCreation: '12 Jan 2025',
    currentStep: 3,
    totalSteps: 5,
    status: 'en_cours',
    steps: [
      { id: 1, name: 'Redaction', role: 'Redacteur', status: 'completed', validator: 'Jean Dupont', date: '12 Jan 10:30' },
      { id: 2, name: 'Relecture', role: 'Chef de Service', status: 'completed', validator: 'Marie Kone', date: '12 Jan 14:15' },
      { id: 3, name: 'Validation Direction', role: 'Directeur', status: 'current' },
      { id: 4, name: 'Approbation SG', role: 'Secretaire General', status: 'pending' },
      { id: 5, name: 'Publication', role: 'Systeme', status: 'pending' },
    ],
  },
  {
    id: 2,
    titre: 'Annonce reunion interministerielle',
    auteur: 'Marie Kone',
    entite: 'MINCOM / SG',
    dateCreation: '11 Jan 2025',
    currentStep: 4,
    totalSteps: 5,
    status: 'en_attente',
    steps: [
      { id: 1, name: 'Redaction', role: 'Redacteur', status: 'completed', validator: 'Marie Kone', date: '11 Jan 09:00' },
      { id: 2, name: 'Relecture', role: 'Chef de Service', status: 'completed', validator: 'Pierre Atanga', date: '11 Jan 11:30' },
      { id: 3, name: 'Validation Direction', role: 'Directeur', status: 'completed', validator: 'Pierre Atanga', date: '11 Jan 16:00' },
      { id: 4, name: 'Approbation SG', role: 'Secretaire General', status: 'current' },
      { id: 5, name: 'Publication', role: 'Systeme', status: 'pending' },
    ],
  },
  {
    id: 3,
    titre: 'Note de service #245 - Conges annuels',
    auteur: 'Paul Essomba',
    entite: 'MINCOM / DAG',
    dateCreation: '10 Jan 2025',
    currentStep: 2,
    totalSteps: 4,
    status: 'rejetee',
    steps: [
      { id: 1, name: 'Redaction', role: 'Redacteur', status: 'completed', validator: 'Paul Essomba', date: '10 Jan 08:00' },
      { id: 2, name: 'Validation Chef', role: 'Chef de Service', status: 'rejected', validator: 'Helene Nkodo', date: '10 Jan 14:00', comment: 'Format non conforme, veuillez revoir la mise en page.' },
      { id: 3, name: 'Approbation', role: 'Directeur', status: 'pending' },
      { id: 4, name: 'Publication', role: 'Systeme', status: 'pending' },
    ],
  },
  {
    id: 4,
    titre: 'Rapport trimestriel Q4 2024',
    auteur: 'Aminata Diallo',
    entite: 'MINCOM / DC / SPE',
    dateCreation: '09 Jan 2025',
    currentStep: 5,
    totalSteps: 5,
    status: 'validee',
    steps: [
      { id: 1, name: 'Redaction', role: 'Redacteur', status: 'completed', validator: 'Aminata Diallo', date: '09 Jan 09:00' },
      { id: 2, name: 'Relecture', role: 'Chef de Service', status: 'completed', validator: 'Marie Kone', date: '09 Jan 12:00' },
      { id: 3, name: 'Validation Direction', role: 'Directeur', status: 'completed', validator: 'Pierre Atanga', date: '09 Jan 15:00' },
      { id: 4, name: 'Approbation SG', role: 'Secretaire General', status: 'completed', validator: 'Jean-Pierre Biyiti', date: '10 Jan 10:00' },
      { id: 5, name: 'Publication', role: 'Systeme', status: 'completed', date: '10 Jan 10:05' },
    ],
  },
  {
    id: 5,
    titre: 'Directive communication externe 2025',
    auteur: 'Jean Dupont',
    entite: 'MINCOM / DC / SPE',
    dateCreation: '08 Jan 2025',
    currentStep: 2,
    totalSteps: 5,
    status: 'en_cours',
    steps: [
      { id: 1, name: 'Redaction', role: 'Redacteur', status: 'completed', validator: 'Jean Dupont', date: '08 Jan 14:00' },
      { id: 2, name: 'Relecture', role: 'Chef de Service', status: 'current' },
      { id: 3, name: 'Validation Direction', role: 'Directeur', status: 'pending' },
      { id: 4, name: 'Approbation SG', role: 'Secretaire General', status: 'pending' },
      { id: 5, name: 'Publication', role: 'Systeme', status: 'pending' },
    ],
  },
];

const statusConfig = {
  en_cours: { label: 'En cours', color: 'bg-blue-100 text-blue-700', dotColor: 'bg-blue-500' },
  en_attente: { label: 'En attente', color: 'bg-amber-100 text-amber-700', dotColor: 'bg-amber-500' },
  validee: { label: 'Validee', color: 'bg-green-100 text-green-700', dotColor: 'bg-green-500' },
  rejetee: { label: 'Rejetee', color: 'bg-red-100 text-red-700', dotColor: 'bg-red-500' },
};

const stepStatusConfig = {
  completed: { icon: CheckCircle, color: 'text-green-500 bg-green-100', borderColor: 'border-green-500' },
  current: { icon: Clock, color: 'text-amber-500 bg-amber-100', borderColor: 'border-amber-500' },
  pending: { icon: AlertCircle, color: 'text-gray-400 bg-gray-100', borderColor: 'border-gray-300' },
  rejected: { icon: XCircle, color: 'text-red-500 bg-red-100', borderColor: 'border-red-500' },
};

interface DepecheRowProps {
  depeche: Depeche;
  isAdmin: boolean;
  onValidate?: (id: number) => void;
  onReject?: (id: number) => void;
}

function DepecheRow({ depeche, isAdmin, onValidate, onReject }: DepecheRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = statusConfig[depeche.status];
  const progress = (depeche.currentStep / depeche.totalSteps) * 100;
  const currentStepData = depeche.steps.find(s => s.status === 'current');

  return (
    <div className="card overflow-hidden">
      {/* Main row */}
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-4">
          {/* Expand icon */}
          <button className="mt-1 p-1 rounded hover:bg-gray-200 transition-colors">
            <ChevronRight className={cn('h-4 w-4 text-gray-400 transition-transform', isExpanded && 'rotate-90')} />
          </button>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-900">{depeche.titre}</h3>
              <span className={cn('badge text-xs', status.color)}>{status.label}</span>
            </div>
            <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {depeche.auteur}
              </span>
              <span className="flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                {depeche.entite}
              </span>
              <span>{depeche.dateCreation}</span>
            </div>
          </div>

          {/* Progress */}
          <div className="hidden md:block w-48 shrink-0">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>Etape {depeche.currentStep}/{depeche.totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={cn(
                  'h-full rounded-full transition-all',
                  depeche.status === 'rejetee' ? 'bg-red-500' : 
                  depeche.status === 'validee' ? 'bg-green-500' : 'bg-blue-500'
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
            {currentStepData && (
              <p className="mt-1 text-xs text-gray-500 truncate">
                En attente : {currentStepData.name}
              </p>
            )}
          </div>

          {/* Actions for admin */}
          {isAdmin && depeche.status === 'en_cours' && currentStepData && (
            <div className="flex items-center gap-2 shrink-0" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => onValidate?.(depeche.id)}
                className="btn bg-green-600 hover:bg-green-700 text-white text-sm py-1.5 px-3"
              >
                <Check className="h-4 w-4" />
                Valider
              </button>
              <button 
                onClick={() => onReject?.(depeche.id)}
                className="btn bg-red-600 hover:bg-red-700 text-white text-sm py-1.5 px-3"
              >
                <X className="h-4 w-4" />
                Rejeter
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Expanded timeline */}
      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50 p-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Parcours de validation</h4>
          
          {/* Horizontal timeline */}
          <div className="flex items-start overflow-x-auto pb-2">
            {depeche.steps.map((step, index) => {
              const stepConfig = stepStatusConfig[step.status];
              const StepIcon = stepConfig.icon;
              
              return (
                <div key={step.id} className="flex items-start shrink-0">
                  {/* Step */}
                  <div className="flex flex-col items-center w-32">
                    <div className={cn(
                      'flex items-center justify-center h-10 w-10 rounded-full border-2',
                      stepConfig.color,
                      stepConfig.borderColor
                    )}>
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <div className="mt-2 text-center">
                      <p className="text-sm font-medium text-gray-900">{step.name}</p>
                      <p className="text-xs text-gray-500">{step.role}</p>
                      {step.validator && (
                        <p className="text-xs text-gray-600 mt-1">{step.validator}</p>
                      )}
                      {step.date && (
                        <p className="text-[10px] text-gray-400">{step.date}</p>
                      )}
                      {step.comment && (
                        <div className="mt-1 p-1.5 bg-red-50 rounded text-[10px] text-red-600 max-w-28">
                          {step.comment}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Connector */}
                  {index < depeche.steps.length - 1 && (
                    <div className="flex-1 flex items-center h-10 min-w-8 px-1">
                      <div className={cn(
                        'h-0.5 w-full',
                        step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                      )} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-4 flex items-center gap-2 pt-3 border-t border-gray-200">
            <Link 
              href={`/depeches/${depeche.id}`}
              className="btn btn-ghost text-sm"
            >
              <Eye className="h-4 w-4" />
              Voir la depeche
            </Link>
            <button className="btn btn-ghost text-sm">
              <MessageSquare className="h-4 w-4" />
              Historique
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorkflowPage() {
  const { showToast } = useToast();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionModal, setActionModal] = useState<{
    isOpen: boolean;
    type: 'validate' | 'reject';
    depecheId: number | null;
    depecheTitre: string;
  }>({
    isOpen: false,
    type: 'validate',
    depecheId: null,
    depecheTitre: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const isAdmin = currentUserRole === 'admin' || currentUserRole === 'validateur';

  const filteredDepeches = mockDepeches.filter(d => {
    if (filterStatus !== 'all' && d.status !== filterStatus) return false;
    if (searchQuery && !d.titre.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Stats
  const stats = {
    total: mockDepeches.length,
    enCours: mockDepeches.filter(d => d.status === 'en_cours').length,
    enAttente: mockDepeches.filter(d => d.status === 'en_attente').length,
    validees: mockDepeches.filter(d => d.status === 'validee').length,
    rejetees: mockDepeches.filter(d => d.status === 'rejetee').length,
  };

  // Depeches awaiting validation (for admin)
  const pendingValidation = mockDepeches.filter(d => d.status === 'en_cours' || d.status === 'en_attente');

  const openValidateModal = (id: number, titre: string) => {
    setActionModal({ isOpen: true, type: 'validate', depecheId: id, depecheTitre: titre });
  };

  const openRejectModal = (id: number, titre: string) => {
    setActionModal({ isOpen: true, type: 'reject', depecheId: id, depecheTitre: titre });
  };

  const handleConfirmAction = async () => {
    if (!actionModal.depecheId) return;
    
    setIsProcessing(true);
    // Simulation de l'action (mock)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (actionModal.type === 'validate') {
      showToast(`Dépêche "${actionModal.depecheTitre}" validée avec succès`, 'success');
    } else {
      showToast(`Dépêche "${actionModal.depecheTitre}" rejetée`, 'warning');
    }
    
    setIsProcessing(false);
    setActionModal({ isOpen: false, type: 'validate', depecheId: null, depecheTitre: '' });
  };

  const handleValidate = (id: number) => {
    const depeche = mockDepeches.find(d => d.id === id);
    if (depeche) openValidateModal(id, depeche.titre);
  };

  const handleReject = (id: number) => {
    const depeche = mockDepeches.find(d => d.id === id);
    if (depeche) openRejectModal(id, depeche.titre);
  };

  return (
    <MainLayout
      title="Workflow"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Workflow' }]}
      pageType="A"
    >
      {/* Stats */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
          </div>
        </div>
        <div className="card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('en_cours')}>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-blue-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.enCours}</p>
              <p className="text-xs text-gray-500">En cours</p>
            </div>
          </div>
        </div>
        <div className="card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('en_attente')}>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.enAttente}</p>
              <p className="text-xs text-gray-500">En attente</p>
            </div>
          </div>
        </div>
        <div className="card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('validee')}>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.validees}</p>
              <p className="text-xs text-gray-500">Validees</p>
            </div>
          </div>
        </div>
        <div className="card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('rejetee')}>
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.rejetees}</p>
              <p className="text-xs text-gray-500">Rejetees</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin: Pending validation alert */}
      {isAdmin && pendingValidation.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-amber-900">
                {pendingValidation.length} depeche{pendingValidation.length > 1 ? 's' : ''} en attente de votre validation
              </p>
              <p className="text-sm text-amber-700">
                Ces depeches necessitent votre action pour progresser dans le workflow.
              </p>
            </div>
            <button 
              onClick={() => setFilterStatus('en_cours')}
              className="btn bg-amber-600 hover:bg-amber-700 text-white"
            >
              Voir les depeches
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-3 mb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une depeche..."
              className="input pl-10 w-64"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input w-44"
          >
            <option value="all">Tous les statuts</option>
            <option value="en_cours">En cours</option>
            <option value="en_attente">En attente</option>
            <option value="validee">Validees</option>
            <option value="rejetee">Rejetees</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button className="btn btn-ghost text-sm">
            <RefreshCw className="h-4 w-4" />
            Actualiser
          </button>
          <Link href="/parametres/workflow" className="btn btn-ghost text-sm">
            <GitBranch className="h-4 w-4" />
            Configurer les workflows
          </Link>
        </div>
      </div>

      {/* Depeches list */}
      <div className="space-y-3">
        {filteredDepeches.length === 0 ? (
          <div className="card p-8 text-center">
            <GitBranch className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune depeche ne correspond aux criteres.</p>
          </div>
        ) : (
          filteredDepeches.map(depeche => (
            <DepecheRow 
              key={depeche.id} 
              depeche={depeche} 
              isAdmin={isAdmin}
              onValidate={handleValidate}
              onReject={handleReject}
            />
          ))
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-gray-500">
        <span className="font-medium">Statuts :</span>
        {Object.entries(statusConfig).map(([key, config]) => (
          <span key={key} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', config.dotColor)} />
            {config.label}
          </span>
        ))}
      </div>

      {/* Modal de confirmation */}
      <ConfirmModal
        isOpen={actionModal.isOpen}
        onClose={() => setActionModal({ isOpen: false, type: 'validate', depecheId: null, depecheTitre: '' })}
        onConfirm={handleConfirmAction}
        title={actionModal.type === 'validate' ? 'Valider la dépêche' : 'Rejeter la dépêche'}
        message={
          actionModal.type === 'validate'
            ? `Êtes-vous sûr de vouloir valider la dépêche "${actionModal.depecheTitre}" ? Elle passera à l'étape suivante du workflow.`
            : `Êtes-vous sûr de vouloir rejeter la dépêche "${actionModal.depecheTitre}" ? Elle sera renvoyée à l'auteur pour corrections.`
        }
        confirmText={actionModal.type === 'validate' ? 'Valider' : 'Rejeter'}
        cancelText="Annuler"
        variant={actionModal.type === 'validate' ? 'primary' : 'danger'}
        isLoading={isProcessing}
      />
    </MainLayout>
  );
}
