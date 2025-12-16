'use client';

/**
 * Page Paramètres - Admin AVI
 * Configuration du portail public
 * Sections : SEO, Abonnements (Stripe), Accès & sécurité
 * ⚠️ PAS de section Publication ici (géré par Publication et Règles de diffusion)
 */

import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import { Search, CreditCard, Shield, Save, AlertTriangle, X, ChevronRight, ToggleLeft, ToggleRight, Menu, ExternalLink, Key } from 'lucide-react';
import { cn } from '@avi/ui';

type SectionId = 'seo' | 'abonnements' | 'acces';

interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
}

interface StripeSettings {
  publicKey: string;
  mode: 'test' | 'production';
  webhookEndpoint: string;
  webhookSecret: string;
}

interface AccessSettings {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  restrictedAccess: boolean;
  allowedIPs: string[];
}

const sections: { id: SectionId; label: string; icon: typeof Search; description: string }[] = [
  { id: 'seo', label: 'SEO', icon: Search, description: 'Référencement & métadonnées' },
  { id: 'abonnements', label: 'Abonnements', icon: CreditCard, description: 'Configuration Stripe' },
  { id: 'acces', label: 'Accès & sécurité', icon: Shield, description: 'Maintenance et restrictions' },
];

const initialSeo: SeoSettings = {
  siteTitle: 'AVI – Agence Virtuelle d\'Information',
  metaDescription: 'Portail officiel de l\'information gouvernementale du Cameroun.',
  keywords: ['actualités', 'gouvernement', 'cameroun', 'mincom', 'information'],
};

const initialStripe: StripeSettings = {
  publicKey: 'pk_test_51...',
  mode: 'test',
  webhookEndpoint: 'https://admin.avi.gov.cm/api/webhooks/stripe',
  webhookSecret: 'whsec_...',
};

const initialAccess: AccessSettings = {
  maintenanceMode: false,
  maintenanceMessage: 'Le portail est en maintenance. Veuillez réessayer ultérieurement.',
  restrictedAccess: false,
  allowedIPs: [],
};

export default function ParametresPage() {
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState<SectionId>('seo');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [seo, setSeo] = useState<SeoSettings>(initialSeo);
  const [stripe, setStripe] = useState<StripeSettings>(initialStripe);
  const [access, setAccess] = useState<AccessSettings>(initialAccess);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    const seoChanged = JSON.stringify(seo) !== JSON.stringify(initialSeo);
    const stripeChanged = JSON.stringify(stripe) !== JSON.stringify(initialStripe);
    const accessChanged = JSON.stringify(access) !== JSON.stringify(initialAccess);
    setHasChanges(seoChanged || stripeChanged || accessChanged);
  }, [seo, stripe, access]);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSaving(false);
    showToast('Paramètres enregistrés', 'success');
    setHasChanges(false);
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !seo.keywords.includes(newKeyword.trim())) {
      setSeo(prev => ({ ...prev, keywords: [...prev.keywords, newKeyword.trim()] }));
      setNewKeyword('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setSeo(prev => ({ ...prev, keywords: prev.keywords.filter(k => k !== keyword) }));
  };

  return (
    <MainLayout breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Paramètres' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-sm text-gray-500 mt-1">Configuration du portail public</p>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden btn btn-secondary">
          <Menu className="h-4 w-4" />{sections.find(s => s.id === activeSection)?.label}
        </button>
      </div>

      <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900">Les modifications affectent le portail public</p>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden md:block w-56 shrink-0">
          <nav className="card overflow-hidden sticky top-[80px]">
            <div className="p-3 bg-gray-50 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase">Sections</p>
            </div>
            <ul className="p-2">
              {sections.map(s => {
                const Icon = s.icon;
                const isActive = activeSection === s.id;
                return (
                  <li key={s.id}>
                    <button onClick={() => setActiveSection(s.id)} className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all', isActive ? 'bg-cyan-50 text-cyan-900' : 'text-gray-600 hover:bg-gray-50')}>
                      <Icon className={cn('h-4 w-4', isActive ? 'text-cyan-600' : 'text-gray-400')} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{s.label}</p>
                        <p className="text-[10px] text-gray-500 truncate">{s.description}</p>
                      </div>
                      {isActive && <ChevronRight className="h-4 w-4 text-cyan-600" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileMenuOpen(false)} />
            <div className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 shadow-xl md:hidden animate-slide-in-left">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <p className="font-semibold">Sections</p>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-400"><X className="h-5 w-5" /></button>
              </div>
              <ul className="p-2">
                {sections.map(s => {
                  const Icon = s.icon;
                  return (
                    <li key={s.id}>
                      <button onClick={() => { setActiveSection(s.id); setMobileMenuOpen(false); }} className={cn('w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left', activeSection === s.id ? 'bg-cyan-50 text-cyan-900' : 'text-gray-600')}>
                        <Icon className="h-5 w-5" /><span className="font-medium">{s.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="card overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {(() => { const s = sections.find(x => x.id === activeSection); const Icon = s?.icon || Search; return (<><div className="p-2 rounded-lg bg-white shadow-sm"><Icon className="h-5 w-5 text-gray-600" /></div><div><h2 className="font-semibold text-gray-900">{s?.label}</h2><p className="text-xs text-gray-500">{s?.description}</p></div></>); })()}
              </div>
            </div>

            <div className="p-6">
              {/* SEO */}
              {activeSection === 'seo' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Titre du site</label>
                    <input type="text" value={seo.siteTitle} onChange={(e) => setSeo(prev => ({ ...prev, siteTitle: e.target.value }))} className="input" />
                    <p className="text-xs text-gray-500 mt-1">Affiché dans l'onglet navigateur et Google</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta description</label>
                    <textarea value={seo.metaDescription} onChange={(e) => setSeo(prev => ({ ...prev, metaDescription: e.target.value.slice(0, 160) }))} rows={3} className="input resize-none" />
                    <div className="flex justify-between mt-1">
                      <p className="text-xs text-gray-500">Description Google</p>
                      <span className={cn('text-xs', seo.metaDescription.length > 150 ? 'text-amber-600' : 'text-gray-400')}>{seo.metaDescription.length}/160</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mots-clés</label>
                    <div className="flex gap-2 mb-2">
                      <input type="text" value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())} placeholder="Ajouter..." className="input flex-1" />
                      <button onClick={addKeyword} className="btn btn-secondary">Ajouter</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {seo.keywords.map(k => (
                        <span key={k} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 text-sm text-gray-700">
                          {k}<button onClick={() => removeKeyword(k)} className="p-0.5 rounded-full hover:bg-gray-200"><X className="h-3 w-3" /></button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <p className="text-xs text-gray-500"><strong>Note :</strong> Les images de couverture (OG) sont gérées par thématique/catégorie dans PCAVI → Paramètres éditoriaux.</p>
                  </div>
                </div>
              )}

              {/* Stripe */}
              {activeSection === 'abonnements' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                    <div className="flex items-start gap-3">
                      <CreditCard className="h-5 w-5 text-purple-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-purple-900">Configuration Stripe</p>
                        <p className="text-xs text-purple-700 mt-0.5">Les plans et audiences sont gérés dans <strong>Abonnements → Plans</strong>.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Clé publique Stripe</label>
                    <input type="text" value={stripe.publicKey} onChange={(e) => setStripe(prev => ({ ...prev, publicKey: e.target.value }))} className="input font-mono text-sm" placeholder="pk_test_..." />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mode Stripe</label>
                    <div className="flex gap-2">
                      <button onClick={() => setStripe(prev => ({ ...prev, mode: 'test' }))} className={cn('flex-1 btn', stripe.mode === 'test' ? 'btn-primary' : 'btn-secondary')}>
                        Test
                      </button>
                      <button onClick={() => setStripe(prev => ({ ...prev, mode: 'production' }))} className={cn('flex-1 btn', stripe.mode === 'production' ? 'btn-primary' : 'btn-secondary')}>
                        Production
                      </button>
                    </div>
                    {stripe.mode === 'test' && (
                      <p className="text-xs text-amber-600 mt-2 flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> Mode test - Aucun paiement réel</p>
                    )}
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <label className="block text-xs font-medium text-gray-600 mb-2">Webhooks (lecture seule)</label>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-gray-500">Endpoint</span>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 text-xs bg-white px-2 py-1 rounded border border-gray-200 truncate">{stripe.webhookEndpoint}</code>
                          <button className="btn btn-ghost btn-sm"><ExternalLink className="h-3 w-3" /></button>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Secret</span>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 text-xs bg-white px-2 py-1 rounded border border-gray-200">whsec_•••••••••••</code>
                          <button className="btn btn-ghost btn-sm"><Key className="h-3 w-3" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Accès & sécurité */}
              {activeSection === 'acces' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="p-4 rounded-xl border-2 border-amber-200 bg-amber-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-amber-600" />
                        <div>
                          <p className="font-medium text-amber-900">Mode maintenance</p>
                          <p className="text-xs text-amber-700">Bloquer l'accès au portail</p>
                        </div>
                      </div>
                      <button onClick={() => setAccess(prev => ({ ...prev, maintenanceMode: !prev.maintenanceMode }))}>
                        {access.maintenanceMode ? <ToggleRight className="h-8 w-8 text-amber-600" /> : <ToggleLeft className="h-8 w-8 text-gray-400" />}
                      </button>
                    </div>
                    {access.maintenanceMode && (
                      <div className="animate-fade-in">
                        <label className="block text-xs font-medium text-amber-800 mb-1">Message</label>
                        <textarea value={access.maintenanceMessage} onChange={(e) => setAccess(prev => ({ ...prev, maintenanceMessage: e.target.value }))} rows={2} className="input resize-none bg-white" />
                      </div>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="font-medium text-gray-900">Accès restreint (VPN/IP)</p>
                          <p className="text-xs text-gray-500">Limiter l'accès à certaines adresses IP</p>
                        </div>
                      </div>
                      <button onClick={() => setAccess(prev => ({ ...prev, restrictedAccess: !prev.restrictedAccess }))}>
                        {access.restrictedAccess ? <ToggleRight className="h-8 w-8 text-emerald-600" /> : <ToggleLeft className="h-8 w-8 text-gray-400" />}
                      </button>
                    </div>
                    {access.restrictedAccess && (
                      <div className="mt-3 animate-fade-in">
                        <label className="block text-xs font-medium text-gray-600 mb-1">Adresses IP autorisées</label>
                        <textarea value={access.allowedIPs.join('\n')} onChange={(e) => setAccess(prev => ({ ...prev, allowedIPs: e.target.value.split('\n').filter(Boolean) }))} placeholder="Une IP par ligne" rows={3} className="input font-mono text-sm resize-none" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Save button */}
          <div className="sticky bottom-4 mt-6">
            <div className={cn('card p-4 flex items-center justify-between transition-all', hasChanges ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200 shadow-lg' : 'bg-gray-50')}>
              <span className="text-sm text-gray-600">{hasChanges ? 'Modifications non enregistrées' : 'Paramètres à jour'}</span>
              <button onClick={handleSave} disabled={!hasChanges || isSaving} className={cn('btn', hasChanges ? 'btn-primary' : 'bg-gray-200 text-gray-400 cursor-not-allowed')}>
                {isSaving ? (<><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Enregistrement...</>) : (<><Save className="h-4 w-4" />Enregistrer</>)}
              </button>
            </div>
          </div>
        </main>
      </div>
    </MainLayout>
  );
}
