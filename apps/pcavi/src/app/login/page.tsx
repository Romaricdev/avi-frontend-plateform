'use client';

/**
 * Page d'authentification PCAVI
 * Accès interne sécurisé (VPN requis)
 * Design institutionnel sobre et professionnel
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, AlertCircle, Globe } from 'lucide-react';
import { cn } from '@avi/ui';
import Image from 'next/image';

type Language = 'fr' | 'en';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState<Language>('fr');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation basique
    if (!email || !password) {
      setError(language === 'fr' ? 'Veuillez remplir tous les champs' : 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError(language === 'fr' ? 'Adresse email invalide' : 'Invalid email address');
      return;
    }

    setIsLoading(true);

    // Simulation de l'authentification (mock)
    setTimeout(() => {
      // Succès simulé : redirection vers le dashboard
      if (email === 'admin@mincom.cm' && password === 'admin') {
        router.push('/');
      } else {
        setError(
          language === 'fr' 
            ? 'Identifiants incorrects. Veuillez réessayer.' 
            : 'Incorrect credentials. Please try again.'
        );
        setIsLoading(false);
      }
    }, 1500);
  };

  const texts = {
    fr: {
      title: 'Plateforme de Collecte',
      subtitle: 'Accès interne sécurisé',
      emailLabel: 'Adresse email',
      emailPlaceholder: 'votre.nom@mincom.cm',
      passwordLabel: 'Mot de passe',
      passwordPlaceholder: '••••••••',
      loginButton: 'Se connecter',
      loggingIn: 'Connexion en cours...',
      forgotPassword: 'Mot de passe oublié ?',
      footer: 'Ministère de la Communication - Accès réservé',
      vpnRequired: 'Connexion VPN requise',
    },
    en: {
      title: 'Collection Platform',
      subtitle: 'Secure internal access',
      emailLabel: 'Email address',
      emailPlaceholder: 'your.name@mincom.cm',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      loginButton: 'Sign in',
      loggingIn: 'Signing in...',
      forgotPassword: 'Forgot password?',
      footer: 'Ministry of Communication - Restricted access',
      vpnRequired: 'VPN connection required',
    },
  };

  const t = texts[language];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0F2A47] via-[#1E3A5F] to-[#0F2A47] relative overflow-hidden">
      {/* Motif de fond subtil */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(212, 164, 55, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(34, 115, 187, 0.3) 0%, transparent 50%)',
        }} />
      </div>

      {/* Barre supérieure VPN */}
      <div className="relative z-10 bg-[#D4A437]/10 backdrop-blur-sm border-b border-[#D4A437]/20">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-center gap-2 text-xs text-[#D4A437]">
            <Lock className="h-3 w-3" />
            <span className="font-medium">{t.vpnRequired}</span>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Carte d'authentification */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
            {/* En-tête avec logo */}
            <div className="bg-gradient-to-r from-[#0F2A47] to-[#1E3A5F] px-8 py-8 text-center relative">
              {/* Accent doré en haut */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A437] to-transparent" />
              
              {/* Logo */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <Image
                    src="/images/logo-pcavi.png"
                    alt="PCAVI Logo"
                    width={180}
                    height={60}
                    className="brightness-0 invert"
                    priority
                  />
                </div>
              </div>

              {/* Titre */}
              <h1 className="text-2xl font-bold text-white mb-1">
                {t.title}
              </h1>
              <p className="text-sm text-white/70">
                {t.subtitle}
              </p>
            </div>

            {/* Formulaire */}
            <div className="px-8 py-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Message d'erreur */}
                {error && (
                  <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.emailLabel}
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className={cn(
                        'w-full pl-11 pr-4 py-3 rounded-lg border border-gray-300 bg-white',
                        'focus:ring-2 focus:ring-[#2273BB] focus:border-[#2273BB] outline-none',
                        'transition-all text-gray-900 placeholder:text-gray-400',
                        error && !email && 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      )}
                      disabled={isLoading}
                      autoFocus
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      className={cn(
                        'w-full pl-11 pr-12 py-3 rounded-lg border border-gray-300 bg-white',
                        'focus:ring-2 focus:ring-[#2273BB] focus:border-[#2273BB] outline-none',
                        'transition-all text-gray-900 placeholder:text-gray-400',
                        error && !password && 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      )}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Mot de passe oublié */}
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    className="text-sm text-[#2273BB] hover:text-[#1a5a94] font-medium transition-colors"
                    disabled={isLoading}
                  >
                    {t.forgotPassword}
                  </button>
                </div>

                {/* Bouton de connexion */}
                <button
                  type="submit"
                  disabled={isLoading || !email || !password}
                  className={cn(
                    'w-full py-3 px-4 rounded-lg font-semibold text-white transition-all',
                    'bg-gradient-to-r from-[#2273BB] to-[#1a5a94]',
                    'hover:from-[#1a5a94] hover:to-[#2273BB]',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2273BB]',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    'shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  )}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t.loggingIn}
                    </span>
                  ) : (
                    t.loginButton
                  )}
                </button>

                {/* Aide de test (mock) */}
                <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-blue-800">
                      <p className="font-medium mb-1">Test credentials (mock):</p>
                      <p className="font-mono">admin@mincom.cm / admin</p>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Séparateur */}
            <div className="border-t border-gray-100" />

            {/* Footer de la carte */}
            <div className="px-8 py-4 bg-gray-50 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>{language === 'fr' ? 'Français' : 'English'}</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-400">{language === 'fr' ? 'EN' : 'FR'}</span>
              </button>
            </div>
          </div>

          {/* Informations sous la carte */}
          <div className="mt-6 text-center">
            <p className="text-sm text-white/70">
              {t.footer}
            </p>
            <p className="text-xs text-white/50 mt-2">
              Version 1.0.0 - © 2024 MINCOM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

