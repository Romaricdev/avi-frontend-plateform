'use client';

/**
 * ActivityTimeline — Timeline d'activité récente enrichie
 */

import { FileText, CheckCircle, XCircle, Edit, Send, ArrowRight } from 'lucide-react';
import { cn } from '@avi/ui';
import Link from 'next/link';

interface Activity {
  id: number;
  type: 'created' | 'validated' | 'rejected' | 'submitted' | 'edited';
  title: string;
  user: {
    name: string;
    avatar: string;
  };
  time: string;
  depecheId?: string;
}

const activities: Activity[] = [
  {
    id: 1,
    type: 'validated',
    title: 'Communiqué sur la politique agricole',
    user: { name: 'Marie Kone', avatar: 'MK' },
    time: 'Il y a 15 min',
    depecheId: '#DPC-248',
  },
  {
    id: 2,
    type: 'submitted',
    title: 'Annonce réunion interministérielle',
    user: { name: 'Jean Dupont', avatar: 'JD' },
    time: 'Il y a 45 min',
    depecheId: '#DPC-247',
  },
  {
    id: 3,
    type: 'rejected',
    title: 'Note de service #245',
    user: { name: 'Pierre Atanga', avatar: 'PA' },
    time: 'Il y a 2h',
    depecheId: '#DPC-245',
  },
  {
    id: 4,
    type: 'created',
    title: 'Rapport trimestriel Q1 2025',
    user: { name: 'Aminata Diallo', avatar: 'AD' },
    time: 'Il y a 3h',
    depecheId: '#DPC-244',
  },
  {
    id: 5,
    type: 'edited',
    title: 'Directive communication externe',
    user: { name: 'Jean Dupont', avatar: 'JD' },
    time: 'Il y a 5h',
    depecheId: '#DPC-243',
  },
];

const typeConfig = {
  created: {
    icon: FileText,
    color: 'bg-[#2273BB]',
    textColor: 'text-[#2273BB]',
    label: 'a créé',
  },
  validated: {
    icon: CheckCircle,
    color: 'bg-emerald-500',
    textColor: 'text-emerald-600',
    label: 'a validé',
  },
  rejected: {
    icon: XCircle,
    color: 'bg-red-500',
    textColor: 'text-red-600',
    label: 'a rejeté',
  },
  submitted: {
    icon: Send,
    color: 'bg-amber-500',
    textColor: 'text-amber-600',
    label: 'a soumis',
  },
  edited: {
    icon: Edit,
    color: 'bg-purple-500',
    textColor: 'text-purple-600',
    label: 'a modifié',
  },
};

export function ActivityTimeline() {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">Activité récente</h3>
        <span className="text-xs text-gray-400">Dernières 24h</span>
      </div>

      <div className="divide-y divide-gray-50">
        {activities.map((activity, index) => {
          const config = typeConfig[activity.type];
          const Icon = config.icon;
          // Extraire l'ID numérique de la dépêche pour la navigation
          const depecheNumericId = activity.depecheId?.replace('#DPC-', '') || activity.id;

          return (
            <Link
              key={activity.id}
              href={`/depeches/${depecheNumericId}`}
              className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer group animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                  {activity.user.avatar}
                </div>
                <div
                  className={cn(
                    'absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-white',
                    config.color
                  )}
                >
                  <Icon className="h-3 w-3" />
                </div>
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-sm text-gray-700">
                  <span className="font-medium text-gray-900">{activity.user.name}</span>
                  {' '}
                  <span className={config.textColor}>{config.label}</span>
                </p>
                <p className="mt-0.5 text-sm font-medium text-gray-900 truncate group-hover:text-[#2273BB] transition-colors">
                  {activity.title}
                </p>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-gray-400">
                  <span>{activity.time}</span>
                  {activity.depecheId && (
                    <>
                      <span>•</span>
                      <span className="font-mono">{activity.depecheId}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Arrow on hover */}
              <ArrowRight className="h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
            </Link>
          );
        })}
      </div>

      <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50">
        <Link
          href="/depeches"
          className="text-sm font-medium text-[#2273BB] hover:underline inline-flex items-center gap-1"
        >
          Voir tout l'historique
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

