'use client';

/**
 * Page Abonnés - Admin AVI
 * Liste et gestion des abonnés
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import { Search, Eye, CheckCircle, XCircle, Clock, } from 'lucide-react';
import { cn } from '@avi/ui';

interface Subscriber {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: 'active' | 'expired' | 'pending';
  startDate: string;
  endDate: string;
  totalPaid: number;
}

const mockSubscribers: Subscriber[] = [
  { id: '1', name: 'Jean Kamga', email: 'jean.kamga@email.cm', plan: 'Premium', status: 'active', startDate: '01/01/2024', endDate: '01/01/2025', totalPaid: 180000 },
  { id: '2', name: 'Marie Ngono', email: 'marie.n@email.cm', plan: 'Standard', status: 'active', startDate: '15/06/2024', endDate: '15/06/2025', totalPaid: 60000 },
  { id: '3', name: 'Paul Essomba', email: 'pessomba@email.cm', plan: 'VIP', status: 'active', startDate: '01/03/2024', endDate: '01/03/2025', totalPaid: 150000 },
  { id: '4', name: 'Sophie Ateba', email: 'sateba@email.cm', plan: 'Standard', status: 'expired', startDate: '01/01/2023', endDate: '01/01/2024', totalPaid: 60000 },
  { id: '5', name: 'Martin Fouda', email: 'mfouda@email.cm', plan: 'Premium', status: 'pending', startDate: '10/12/2024', endDate: '-', totalPaid: 0 },
];

const statusConfig = {
  active: { label: 'Actif', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  expired: { label: 'Expiré', color: 'bg-red-100 text-red-700', icon: XCircle },
  pending: { label: 'En attente', color: 'bg-amber-100 text-amber-700', icon: Clock },
};

export default function AbonnesPage() {
  const { showToast } = useToast();
  const [subscribers] = useState(mockSubscribers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = subscribers.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || s.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <MainLayout breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Abonnements' }, { label: 'Abonnés' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Abonnés</h1>
          <p className="text-sm text-gray-500 mt-1">{subscribers.length} abonné(s) au total</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50"><CheckCircle className="h-5 w-5 text-emerald-600" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{subscribers.filter(s => s.status === 'active').length}</p>
            <p className="text-xs text-gray-500">Actifs</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-50"><XCircle className="h-5 w-5 text-red-600" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{subscribers.filter(s => s.status === 'expired').length}</p>
            <p className="text-xs text-gray-500">Expirés</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-50"><Clock className="h-5 w-5 text-amber-600" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{subscribers.filter(s => s.status === 'pending').length}</p>
            <p className="text-xs text-gray-500">En attente</p>
          </div>
        </div>
      </div>

      {/* Search & filter */}
      <div className="card p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Rechercher..." className="input pl-10" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="input w-auto">
            <option value="all">Tous les statuts</option>
            <option value="active">Actifs</option>
            <option value="expired">Expirés</option>
            <option value="pending">En attente</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Abonné</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Plan</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Statut</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">Période</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">Total payé</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(sub => {
                const status = statusConfig[sub.status];
                const StatusIcon = status.icon;
                return (
                  <tr key={sub.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{sub.name}</p>
                      <p className="text-sm text-gray-500">{sub.email}</p>
                    </td>
                    <td className="px-4 py-3"><span className="badge badge-info">{sub.plan}</span></td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium', status.color)}>
                        <StatusIcon className="h-3 w-3" />{status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{sub.startDate} → {sub.endDate}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">{sub.totalPaid.toLocaleString()} FCFA</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => showToast('Détails', 'info', `Affichage du profil de ${sub.name}`)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

