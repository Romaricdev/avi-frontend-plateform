'use client';

/**
 * Page Plans & Audiences - Admin AVI
 * Gestion des plans d'abonnement payants
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import { CreditCard, Plus, Edit3, Trash2, Users, DollarSign, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { cn } from '@avi/ui';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  frequency: 'month' | 'year';
  audienceId: string;
  features: string[];
  isActive: boolean;
  subscribersCount: number;
}

const mockPlans: Plan[] = [
  { id: '1', name: 'Abonnement Standard', description: 'Accès aux contenus réservés aux abonnés', price: 5000, frequency: 'month', audienceId: 'abonnes', features: ['Accès complet aux articles', 'Newsletter hebdomadaire', 'Alertes thématiques'], isActive: true, subscribersCount: 1234 },
  { id: '2', name: 'Premium', description: 'Accès prioritaire et contenus exclusifs', price: 15000, frequency: 'month', audienceId: 'premium', features: ['Tout Standard', 'Contenus exclusifs', 'Téléchargements PDF', 'Accès API'], isActive: true, subscribersCount: 456 },
  { id: '3', name: 'VIP Annuel', description: 'Partenaires et officiels', price: 150000, frequency: 'year', audienceId: 'vip', features: ['Tout Premium', 'Accès événements', 'Support dédié', 'Rapports personnalisés'], isActive: false, subscribersCount: 23 },
];

const audiences = [
  { id: 'abonnes', name: 'Abonnés' },
  { id: 'premium', name: 'Premium' },
  { id: 'vip', name: 'VIP' },
];

export default function PlansPage() {
  const { showToast } = useToast();
  const [plans, setPlans] = useState(mockPlans);
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const togglePlan = (id: string) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
    showToast('Plan modifié', 'success');
  };

  const deletePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
    showToast('Plan supprimé', 'info');
  };

  const totalRevenue = plans.filter(p => p.isActive).reduce((acc, p) => acc + (p.price * p.subscribersCount * (p.frequency === 'year' ? 1 : 12)), 0);

  return (
    <MainLayout breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Abonnements' }, { label: 'Plans & audiences' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Plans & audiences</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez vos offres d'abonnement payantes</p>
        </div>
        <button onClick={() => { setEditingPlan(null); setShowModal(true); }} className="btn btn-primary">
          <Plus className="h-4 w-4" /> Nouveau plan
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50"><CreditCard className="h-5 w-5 text-emerald-600" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{plans.filter(p => p.isActive).length}</p>
            <p className="text-xs text-gray-500">Plans actifs</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyan-50"><Users className="h-5 w-5 text-cyan-600" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{plans.reduce((a, p) => a + p.subscribersCount, 0).toLocaleString()}</p>
            <p className="text-xs text-gray-500">Abonnés total</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <div className="p-3 rounded-xl bg-amber-100"><DollarSign className="h-5 w-5 text-amber-600" /></div>
          <div>
            <p className="text-2xl font-bold text-amber-900">{(totalRevenue / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-amber-700">Revenus annuels (FCFA)</p>
          </div>
        </div>
      </div>

      {/* Plans list */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plans.map(plan => (
          <div key={plan.id} className={cn('card p-5 transition-opacity', !plan.isActive && 'opacity-60')}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{plan.description}</p>
              </div>
              <button onClick={() => togglePlan(plan.id)}>
                {plan.isActive ? <ToggleRight className="h-7 w-7 text-emerald-600" /> : <ToggleLeft className="h-7 w-7 text-gray-400" />}
              </button>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900">{plan.price.toLocaleString()}</span>
              <span className="text-sm text-gray-500 ml-1">FCFA/{plan.frequency === 'month' ? 'mois' : 'an'}</span>
            </div>
            <div className="mb-4 p-2 rounded-lg bg-gray-50">
              <span className="text-xs text-gray-500">Audience liée : </span>
              <span className="text-xs font-semibold text-gray-700">{audiences.find(a => a.id === plan.audienceId)?.name}</span>
            </div>
            <ul className="space-y-2 mb-4">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="h-4 w-4 text-emerald-500 shrink-0" />{f}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">{plan.subscribersCount} abonné(s)</span>
              <div className="flex items-center gap-1">
                <button onClick={() => { setEditingPlan(plan); setShowModal(true); }} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                  <Edit3 className="h-4 w-4" />
                </button>
                <button onClick={() => deletePlan(plan.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal placeholder */}
      {showModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowModal(false)} />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-lg font-semibold mb-4">{editingPlan ? 'Modifier le plan' : 'Nouveau plan'}</h2>
            <p className="text-sm text-gray-500 mb-4">Configuration complète disponible après intégration backend.</p>
            <button onClick={() => { showToast('Plan enregistré', 'success'); setShowModal(false); }} className="w-full btn btn-primary">Enregistrer</button>
            <button onClick={() => setShowModal(false)} className="w-full btn btn-ghost mt-2">Annuler</button>
          </div>
        </>
      )}
    </MainLayout>
  );
}

