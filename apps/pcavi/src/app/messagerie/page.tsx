'use client';

/**
 * Page Messagerie — Interface de messagerie enrichie
 * Type A avec éléments Type C (chat immersif)
 */

import { useState } from 'react';
import { 
  Search, 
  Send, 
  Phone, 
  Video, 
  MoreVertical, 
  Paperclip, 
  Smile,
  Plus,
  Users,
  Check,
  CheckCheck,
  Image as ImageIcon,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

type TabType = 'messages' | 'groups' | 'calls';

interface Conversation {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
  online?: boolean;
  isGroup?: boolean;
}

interface Message {
  id: number;
  sender: string;
  content: string;
  time: string;
  date: string;
  isMe: boolean;
  status?: 'sent' | 'delivered' | 'read';
}

import { useToast } from '@/components/ui';

const conversations: Conversation[] = [
  {
    id: 1,
    name: 'Marie Essomba',
    lastMessage: 'Merci pour le document, je le transmets',
    time: '10:30',
    unread: 2,
    avatar: 'ME',
    online: true,
  },
  {
    id: 2,
    name: 'Équipe Communication',
    lastMessage: 'Pierre: Réunion confirmée pour demain',
    time: '09:15',
    unread: 0,
    avatar: 'EC',
    isGroup: true,
  },
  {
    id: 3,
    name: 'Pierre Atanga',
    lastMessage: 'Le rapport est prêt pour validation',
    time: 'Hier',
    unread: 0,
    avatar: 'PA',
    online: false,
  },
  {
    id: 4,
    name: 'Louis Kamga',
    lastMessage: 'Ok, je valide la dépêche',
    time: 'Hier',
    unread: 0,
    avatar: 'LK',
    online: true,
  },
  {
    id: 5,
    name: 'Service Juridique',
    lastMessage: 'Vérification terminée',
    time: 'Lun',
    unread: 0,
    avatar: 'SJ',
    isGroup: true,
  },
];

const messages: Message[] = [
  {
    id: 1,
    sender: 'Marie Essomba',
    content: 'Bonjour, avez-vous finalisé le communiqué sur la politique agricole ?',
    time: '10:15',
    date: "Aujourd'hui",
    isMe: false,
  },
  {
    id: 2,
    sender: 'Moi',
    content: 'Oui, je viens de le soumettre pour validation. Il devrait être sur votre bureau.',
    time: '10:20',
    date: "Aujourd'hui",
    isMe: true,
    status: 'read',
  },
  {
    id: 3,
    sender: 'Marie Essomba',
    content: 'Parfait ! Je le vérifie et je le transmets au directeur dans la journée.',
    time: '10:25',
    date: "Aujourd'hui",
    isMe: false,
  },
  {
    id: 4,
    sender: 'Marie Essomba',
    content: 'Merci pour le document, je le transmets',
    time: '10:30',
    date: "Aujourd'hui",
    isMe: false,
  },
];

export default function MessageriePage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>('messages');
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSending, setIsSending] = useState(false);

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    
    setIsSending(true);
    // Simulation d'envoi (mock)
    await new Promise(resolve => setTimeout(resolve, 500));
    
    showToast('Message envoyé', 'success');
    setNewMessage('');
    setIsSending(false);
  };

  const handleNewConversation = () => {
    showToast('Nouvelle conversation créée', 'info');
  };

  const handleAudioCall = () => {
    showToast(`Appel audio vers ${selectedConv?.name} en cours...`, 'info');
    // Simulation d'appel
    setTimeout(() => {
      showToast('Appel audio terminé (mock)', 'info');
    }, 3000);
  };

  const handleVideoCall = () => {
    showToast(`Appel vidéo vers ${selectedConv?.name} en cours...`, 'info');
    // Simulation d'appel
    setTimeout(() => {
      showToast('Appel vidéo terminé (mock)', 'info');
    }, 3000);
  };

  const handleAttachment = () => {
    showToast('Sélection de fichier... (mock)', 'info');
  };

  // Group messages by date
  const messagesByDate = messages.reduce((acc, msg) => {
    if (!acc[msg.date]) {
      acc[msg.date] = [];
    }
    acc[msg.date].push(msg);
    return acc;
  }, {} as Record<string, Message[]>);

  const tabs = [
    { id: 'messages' as TabType, label: 'Messages', count: conversations.filter(c => c.unread > 0).length },
    { id: 'groups' as TabType, label: 'Groupes', count: 3 },
    { id: 'calls' as TabType, label: 'Appels', count: 0 },
  ];

  return (
    <MainLayout
      title="Messagerie"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Messagerie' }]}
      pageType="operational"
      noPadding
    >
      <div className="flex h-[calc(100vh-5rem)] bg-white rounded-xl border border-gray-200 overflow-hidden mx-4 lg:mx-6 my-4">
        {/* Sidebar */}
        <div className="w-80 shrink-0 border-r border-gray-200 flex flex-col">
          {/* Tabs - hauteur fixe alignée avec le header de conversation */}
          <div className="flex items-center justify-between px-4 h-[66px] border-b border-gray-100">
            <div className="flex gap-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'px-3 py-1.5 text-sm font-medium rounded-lg transition-colors',
                    activeTab === tab.id
                      ? 'bg-[#2273BB] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={cn(
                      'ml-1.5 px-1.5 py-0.5 text-[10px] rounded-full',
                      activeTab === tab.id
                        ? 'bg-white/20'
                        : 'bg-gray-200'
                    )}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="px-4 py-2.5 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10 text-sm py-2"
              />
            </div>
          </div>

          {/* Conversations list */}
          <div className="flex-1 overflow-y-auto">
            {conversations
              .filter(c => 
                (activeTab === 'messages' && !c.isGroup) ||
                (activeTab === 'groups' && c.isGroup)
              )
              .map((conv, index) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={cn(
                  'flex w-full items-center gap-3 p-3 text-left transition-colors animate-fade-in',
                  selectedConversation === conv.id
                    ? 'bg-[#2273BB]/5 border-l-2 border-[#2273BB]'
                    : 'hover:bg-gray-50 border-l-2 border-transparent'
                )}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="relative shrink-0">
                  <div
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-white',
                      conv.isGroup ? 'bg-purple-500' : 'bg-[#2273BB]'
                    )}
                  >
                    {conv.isGroup ? <Users className="h-5 w-5" /> : conv.avatar}
                  </div>
                  {conv.online && !conv.isGroup && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  )}
                </div>
                
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className={cn(
                      'truncate font-medium',
                      conv.unread > 0 ? 'text-gray-900' : 'text-gray-700'
                    )}>
                      {conv.name}
                    </p>
                    <span className={cn(
                      'text-xs shrink-0',
                      conv.unread > 0 ? 'text-[#2273BB] font-medium' : 'text-gray-400'
                    )}>
                      {conv.time}
                    </span>
                  </div>
                  <p className={cn(
                    'truncate text-sm mt-0.5',
                    conv.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'
                  )}>
                    {conv.lastMessage}
                  </p>
                </div>
                
                {conv.unread > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2273BB] text-[10px] font-bold text-white shrink-0">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Bouton Nouveau message - sticky en bas - hauteur fixe alignée avec input zone */}
          <div className="sticky bottom-0 h-[74px] flex items-center px-4 border-t border-gray-100 bg-white">
            <button 
              onClick={handleNewConversation}
              className="flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2273BB] text-white font-medium hover:bg-[#1a5a96] transition-colors shadow-sm"
            >
              <Plus className="h-5 w-5" />
              <span>Nouveau message</span>
            </button>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col">
          {/* Chat header - hauteur fixe alignée avec les onglets */}
          <div className="flex items-center justify-between border-b border-gray-100 px-4 h-[66px]">
            <div className="flex items-center gap-3">
              <div className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white',
                selectedConv?.isGroup ? 'bg-purple-500' : 'bg-[#2273BB]'
              )}>
                {selectedConv?.isGroup ? <Users className="h-5 w-5" /> : selectedConv?.avatar}
              </div>
              <div>
                <p className="font-medium text-gray-900">{selectedConv?.name}</p>
                {selectedConv?.online && !selectedConv?.isGroup && (
                  <p className="text-xs text-emerald-600 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    En ligne
                  </p>
                )}
                {selectedConv?.isGroup && (
                  <p className="text-xs text-gray-500">5 membres</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={handleAudioCall}
                className="p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                title="Appel audio"
              >
                <Phone className="h-5 w-5" />
              </button>
              <button 
                onClick={handleVideoCall}
                className="p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                title="Appel vidéo"
              >
                <Video className="h-5 w-5" />
              </button>
              <button className="p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50">
            {Object.entries(messagesByDate).map(([date, msgs]) => (
              <div key={date}>
                {/* Date separator */}
                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs font-medium text-gray-400 px-2">{date}</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Messages */}
                <div className="space-y-3">
                  {msgs.map((msg, index) => (
                    <div
                      key={msg.id}
                      className={cn(
                        'flex animate-slide-up',
                        msg.isMe ? 'justify-end' : 'justify-start'
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className={cn(
                          'max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm',
                          msg.isMe
                            ? 'bg-[#2273BB] text-white rounded-br-md'
                            : 'bg-white text-gray-900 rounded-bl-md border border-gray-100'
                        )}
                      >
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                        <div className={cn(
                          'flex items-center justify-end gap-1 mt-1',
                          msg.isMe ? 'text-white/60' : 'text-gray-400'
                        )}>
                          <span className="text-[10px]">{msg.time}</span>
                          {msg.isMe && msg.status && (
                            msg.status === 'read' ? (
                              <CheckCheck className="h-3 w-3" />
                            ) : (
                              <Check className="h-3 w-3" />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Input area - hauteur fixe alignée avec bouton "Nouveau message" */}
          <div className="border-t border-gray-100 h-[74px] flex items-center px-4 bg-white">
            <div className="flex items-center gap-2 w-full">
              <button 
                onClick={handleAttachment}
                className="p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                title="Joindre un fichier"
              >
                <Paperclip className="h-5 w-5" />
              </button>
              <button className="p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                <ImageIcon className="h-5 w-5" />
              </button>
              
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Écrivez un message..."
                  className="input pr-10"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-gray-400 hover:text-gray-600">
                  <Smile className="h-5 w-5" />
                </button>
              </div>
              
              <button 
                onClick={handleSendMessage}
                className={cn(
                  'btn p-2.5 transition-all',
                  newMessage.trim() ? 'btn-primary' : 'btn-secondary'
                )}
                disabled={!newMessage.trim() || isSending}
              >
                {isSending ? (
                  <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
