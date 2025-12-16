'use client';

/**
 * DepechesTable — Tableau de dépêches enrichi avec navigation et actions
 */

import { useRouter } from 'next/navigation';
import { Eye, Edit, Trash2, MoreHorizontal, CheckCircle, Clock, FileText, XCircle, Archive } from 'lucide-react';
import { cn } from '@avi/ui';
import { useState } from 'react';
import { ConfirmModal } from '@/components/ui';
import { useToast } from '@/components/ui';

export interface Depeche {
  id: number;
  titre: string;
  statut: 'brouillon' | 'soumise' | 'a_valider' | 'validee' | 'rejetee' | 'archivee';
  entite: string;
  signataire: string;
  date: string;
  categorie: string;
}

interface DepechesTableProps {
  depeches: Depeche[];
  showActions?: boolean;
}

const statutConfig = {
  brouillon: { 
    label: 'Brouillon', 
    icon: FileText,
    className: 'bg-gray-100 text-gray-700 border-gray-200',
  },
  soumise: { 
    label: 'Soumise', 
    icon: Clock,
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  a_valider: { 
    label: 'À valider', 
    icon: Clock,
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  validee: { 
    label: 'Validée', 
    icon: CheckCircle,
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  rejetee: { 
    label: 'Rejetée', 
    icon: XCircle,
    className: 'bg-red-50 text-red-700 border-red-200',
  },
  archivee: { 
    label: 'Archivée', 
    icon: Archive,
    className: 'bg-purple-50 text-purple-700 border-purple-200',
  },
};

export function DepechesTable({ depeches, showActions = true }: DepechesTableProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; depeche: Depeche | null }>({
    isOpen: false,
    depeche: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const handleView = (id: number) => {
    router.push(`/depeches/${id}`);
  };

  const handleEdit = (id: number) => {
    router.push(`/rediger?id=${id}`);
  };

  const handleDeleteClick = (depeche: Depeche) => {
    setDeleteModal({ isOpen: true, depeche });
    setOpenMenu(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.depeche) return;
    
    setIsDeleting(true);
    // Simulation de suppression (mock)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    showToast(`Dépêche "${deleteModal.depeche.titre}" supprimée avec succès`, 'success');
    setDeleteModal({ isOpen: false, depeche: null });
    setIsDeleting(false);
  };

  const toggleSelectAll = () => {
    if (selectedRows.length === depeches.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(depeches.map(d => d.id));
    }
  };

  const toggleSelectRow = (id: number) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === depeches.length && depeches.length > 0}
                    onChange={toggleSelectAll}
                    className="h-4 w-4 rounded border-gray-300 text-[#2273BB] focus:ring-[#2273BB]/20"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Titre
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Statut
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Entité
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Signataire
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Date
                </th>
                {showActions && (
                  <th className="w-24 px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {depeches.map((depeche, index) => {
                const statut = statutConfig[depeche.statut];
                const StatusIcon = statut.icon;
                const isSelected = selectedRows.includes(depeche.id);

                return (
                  <tr
                    key={depeche.id}
                    className={cn(
                      'transition-colors hover:bg-gray-50/50 animate-fade-in',
                      isSelected && 'bg-blue-50/50'
                    )}
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectRow(depeche.id)}
                        className="h-4 w-4 rounded border-gray-300 text-[#2273BB] focus:ring-[#2273BB]/20"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-start gap-3">
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-[300px] hover:text-[#2273BB] cursor-pointer transition-colors">
                            {depeche.titre}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            {depeche.categorie}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border',
                          statut.className
                        )}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {statut.label}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600">{depeche.entite}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600">{depeche.signataire}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-500">{depeche.date}</span>
                    </td>
                    {showActions && (
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => handleView(depeche.id)}
                            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-[#2273BB] transition-colors"
                            title="Voir"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleEdit(depeche.id)}
                            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                            title="Modifier"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(depeche)}
                            className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {depeches.length === 0 && (
          <div className="px-4 py-12 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune dépêche trouvée</p>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {depeches.map((depeche, index) => {
          const statut = statutConfig[depeche.statut];
          const StatusIcon = statut.icon;

          return (
            <div
              key={depeche.id}
              className="card p-4 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-gray-900 truncate">{depeche.titre}</h3>
                  <p className="mt-0.5 text-xs text-gray-500">{depeche.categorie}</p>
                </div>
                <div className="relative ml-2">
                  <button
                    onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                  {openMenu === depeche.id && (
                    <div className="absolute right-0 top-full z-10 mt-1 w-36 rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                      <button 
                        onClick={() => { handleView(depeche.id); setOpenMenu(null); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Eye className="h-4 w-4" /> Voir
                      </button>
                      <button 
                        onClick={() => { handleEdit(depeche.id); setOpenMenu(null); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Edit className="h-4 w-4" /> Modifier
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(depeche)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" /> Supprimer
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium border', statut.className)}>
                  <StatusIcon className="h-3 w-3" />
                  {statut.label}
                </span>
                <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                  {depeche.entite}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                <span>{depeche.signataire}</span>
                <span>{depeche.date}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de confirmation de suppression */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, depeche: null })}
        onConfirm={handleDeleteConfirm}
        title="Supprimer la dépêche"
        message={`Êtes-vous sûr de vouloir supprimer la dépêche "${deleteModal.depeche?.titre}" ? Cette action est irréversible.`}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  );
}
