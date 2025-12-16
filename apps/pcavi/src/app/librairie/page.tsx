'use client';

/**
 * Page Librairie — Recherche et consultation des dépêches avec actions mockées
 * Type A: Page opérationnelle
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  SlidersHorizontal, 
  Download, 
  Eye, 
  Calendar,
  FileText,
  X,
  Copy,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { mockDepeches } from '@/lib/mock-data';
import { useToast } from '@/components/ui';

export default function LibrairiePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const handleView = (id: number) => {
    router.push(`/depeches/${id}`);
  };

  const handleDownload = (titre: string) => {
    showToast(`Téléchargement de "${titre}" en cours...`, 'info');
    // Simulation du téléchargement
    setTimeout(() => {
      showToast(`"${titre}" téléchargé avec succès`, 'success');
    }, 1500);
  };

  const handleDuplicate = (titre: string) => {
    showToast(`Dépêche "${titre}" dupliquée. Vous pouvez la modifier.`, 'success');
    router.push('/rediger');
  };

  const periods = [
    { id: 'all', label: 'Toutes périodes' },
    { id: 'week', label: 'Cette semaine' },
    { id: 'month', label: 'Ce mois' },
    { id: 'quarter', label: 'Ce trimestre' },
    { id: 'year', label: 'Cette année' },
  ];

  // Filter only published (validated) dispatches
  const publishedDepeches = mockDepeches.filter(d => d.statut === 'validee' || d.statut === 'archivee');

  return (
    <MainLayout
      title="Librairie"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Librairie' }]}
      pageType="operational"
    >
      {/* Search hero */}
      <div className="card p-6 mb-6 bg-gradient-to-br from-[#2273BB]/5 to-white border-[#2273BB]/10">
        <div className="max-w-2xl mx-auto text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Rechercher dans la librairie
          </h2>
          <p className="text-gray-500 text-sm">
            Consultez et téléchargez les dépêches publiées
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par titre, thème, entité, date..."
            className="input input-lg pl-12 pr-12"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Quick filters */}
        <div className="max-w-2xl mx-auto mt-4 flex flex-wrap gap-2 justify-center">
          {periods.map(period => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full transition-colors',
                selectedPeriod === period.id
                  ? 'bg-[#2273BB] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              )}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          {publishedDepeches.length} documents disponibles
        </p>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn('btn', showFilters ? 'btn-primary' : 'btn-secondary')}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtres avancés
        </button>
      </div>

      {/* Advanced filters */}
      {showFilters && (
        <div className="card p-4 mb-6 animate-slide-up">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Catégorie</label>
              <select className="input">
                <option value="">Toutes</option>
                <option value="communique">Communiqué</option>
                <option value="note">Note de service</option>
                <option value="rapport">Rapport</option>
                <option value="directive">Directive</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Entité</label>
              <select className="input">
                <option value="">Toutes les entités</option>
                <option value="mincom">MINCOM</option>
                <option value="minader">MINADER</option>
                <option value="minsante">MINSANTE</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Thématique</label>
              <select className="input">
                <option value="">Toutes</option>
                <option value="politique">Politique</option>
                <option value="economie">Économie</option>
                <option value="social">Social</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Année</label>
              <select className="input">
                <option value="">Toutes</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
            <button className="btn btn-ghost">Réinitialiser</button>
            <button className="btn btn-primary">Appliquer</button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="space-y-3">
        {publishedDepeches.map((depeche, index) => (
          <div 
            key={depeche.id} 
            className="card p-4 hover:shadow-md transition-all cursor-pointer group animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="shrink-0 p-3 rounded-lg bg-gray-100 group-hover:bg-[#2273BB]/10 transition-colors">
                <FileText className="h-6 w-6 text-gray-500 group-hover:text-[#2273BB]" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-medium text-gray-900 group-hover:text-[#2273BB] transition-colors truncate">
                      {depeche.titre}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span>{depeche.categorie}</span>
                      <span>•</span>
                      <span>{depeche.entite}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {depeche.date}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleView(depeche.id); }}
                      className="btn btn-ghost p-2" 
                      title="Voir"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDuplicate(depeche.titre); }}
                      className="btn btn-ghost p-2" 
                      title="Dupliquer"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDownload(depeche.titre); }}
                      className="btn btn-ghost p-2" 
                      title="Télécharger"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="badge badge-neutral">{depeche.signataire}</span>
                  {depeche.statut === 'archivee' && (
                    <span className="badge bg-purple-50 text-purple-700 border-purple-200">Archivée</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {publishedDepeches.length === 0 && (
          <div className="card p-12 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucun document trouvé</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
