'use client';

/**
 * Page Dépêches Publiées - Admin AVI
 * Liste des dépêches actuellement publiées sur le portail public
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import {
  Search,
  Globe,
  Archive,
  Eye,
  MoreHorizontal,
  Clock,
  Building2,
  TrendingUp,
  ExternalLink,
  Copy,
  Ban,
} from 'lucide-react';

interface Depeche {
  id: number;
  titre: string;
  thematique: string;
  entite: string;
  datePublication: string;
  vues: number;
  partages: number;
}

const mockPublished: Depeche[] = [
  {
    id: 1,
    titre: 'Inauguration du nouveau Centre Hospitalier de Yaoundé',
    thematique: 'Santé',
    entite: 'MINSANTE',
    datePublication: '13/12/2024 08:00',
    vues: 2453,
    partages: 156,
  },
  {
    id: 2,
    titre: 'Nouvelle réglementation sur les exportations agricoles',
    thematique: 'Économie',
    entite: 'MINCOMMERCE',
    datePublication: '12/12/2024 14:30',
    vues: 1876,
    partages: 89,
  },
  {
    id: 3,
    titre: 'Résultats du baccalauréat 2024 - Session de rattrapage',
    thematique: 'Éducation',
    entite: 'MINESEC',
    datePublication: '12/12/2024 10:00',
    vues: 5621,
    partages: 432,
  },
];

export default function DepechesPublieesPage() {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const handleUnpublish = (_id: number) => {
    showToast('Dépublication', 'warning', 'La dépêche a été retirée du portail public');
    setOpenMenu(null);
  };

  const handleArchive = (_id: number) => {
    showToast('Archivage', 'info', 'La dépêche a été archivée');
    setOpenMenu(null);
  };

  const handleCopyLink = () => {
    showToast('Lien copié', 'success', 'Le lien a été copié dans le presse-papier');
    setOpenMenu(null);
  };

  return (
    <MainLayout
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches' },
        { label: 'Publiées' },
      ]}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dépêches publiées</h1>
          <p className="text-sm text-gray-500 mt-1">
            {mockPublished.length} dépêche(s) actuellement en ligne
          </p>
        </div>
        <a href="#" className="btn btn-secondary">
          <ExternalLink className="h-4 w-4" />
          Voir le portail public
        </a>
      </div>

      <div className="card p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une dépêche publiée..."
            className="input pl-10"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-12">
                <Globe className="h-4 w-4 text-cyan-600" />
              </th>
              <th>Dépêche</th>
              <th className="hidden md:table-cell">Thématique</th>
              <th className="hidden lg:table-cell">Entité</th>
              <th className="hidden sm:table-cell">Performance</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockPublished.map((depeche, index) => (
              <tr key={depeche.id} className="animate-slide-up" style={{ animationDelay: `${index * 30}ms` }}>
                <td>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-50">
                    <Globe className="h-4 w-4 text-cyan-600" />
                  </div>
                </td>
                <td>
                  <div className="max-w-md">
                    <p className="font-medium text-gray-900 truncate">{depeche.titre}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span>Publié le {depeche.datePublication}</span>
                    </div>
                  </div>
                </td>
                <td className="hidden md:table-cell">
                  <span className="badge badge-published">{depeche.thematique}</span>
                </td>
                <td className="hidden lg:table-cell">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span>{depeche.entite}</span>
                  </div>
                </td>
                <td className="hidden sm:table-cell">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-gray-600">
                      <Eye className="h-3.5 w-3.5" />
                      {depeche.vues.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-600">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {depeche.partages}
                    </span>
                  </div>
                </td>
                <td className="text-right">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    {openMenu === depeche.id && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                        <div className="dropdown-menu right-0 z-50">
                          <button className="dropdown-item">
                            <Eye className="h-4 w-4" />
                            Voir sur le portail
                          </button>
                          <button className="dropdown-item" onClick={handleCopyLink}>
                            <Copy className="h-4 w-4" />
                            Copier le lien
                          </button>
                          <button className="dropdown-item" onClick={() => handleArchive(depeche.id)}>
                            <Archive className="h-4 w-4" />
                            Archiver
                          </button>
                          <hr className="my-1" />
                          <button className="dropdown-item dropdown-item-danger" onClick={() => handleUnpublish(depeche.id)}>
                            <Ban className="h-4 w-4" />
                            Dépublier
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}
