'use client';

/**
 * BlockEditor — Éditeur en blocs style Notion
 */

import { useState, useRef, useEffect } from 'react';
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  Type, 
  Heading1, 
  Heading2, 
  Heading3,
  Quote,
  AlertCircle,
  List,
  ListOrdered,
  Image as ImageIcon,
  Minus,
  Table,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  Copy,
} from 'lucide-react';
import { cn } from '@avi/ui';
import type { Block, BlockType } from './block-types';

interface BlockEditorProps {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
}

const blockIcons: Record<BlockType, typeof Type> = {
  'paragraph': Type,
  'heading1': Heading1,
  'heading2': Heading2,
  'heading3': Heading3,
  'quote': Quote,
  'callout': AlertCircle,
  'list-bullet': List,
  'list-numbered': ListOrdered,
  'image': ImageIcon,
  'divider': Minus,
  'table': Table,
};

const blockLabels: Record<BlockType, string> = {
  'paragraph': 'Texte',
  'heading1': 'Titre 1',
  'heading2': 'Titre 2',
  'heading3': 'Titre 3',
  'quote': 'Citation',
  'callout': 'Encadré',
  'list-bullet': 'Liste à puces',
  'list-numbered': 'Liste numérotée',
  'image': 'Image',
  'divider': 'Séparateur',
  'table': 'Tableau',
};

export function BlockEditor({ blocks, onChange }: BlockEditorProps) {
  const [showAddMenu, setShowAddMenu] = useState<string | null>(null);
  const [showBlockMenu, setShowBlockMenu] = useState<string | null>(null);
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      // Don't close if clicking inside a menu
      if (target.closest('[data-menu="block-menu"]') || target.closest('[data-menu="add-menu"]')) {
        return;
      }
      setShowAddMenu(null);
      setShowBlockMenu(null);
    };

    if (showAddMenu || showBlockMenu) {
      // Add listener after a small delay to prevent immediate closure
      const timeoutId = setTimeout(() => {
        document.addEventListener('click', handleClickOutside);
      }, 0);
      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener('click', handleClickOutside);
      };
    }
  }, [showAddMenu, showBlockMenu]);

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addBlock = (afterId: string | null, type: BlockType) => {
    const newBlock: Block = {
      id: generateId(),
      type,
      content: '',
    };

    if (afterId === null) {
      onChange([...blocks, newBlock]);
    } else {
      const index = blocks.findIndex(b => b.id === afterId);
      const newBlocks = [...blocks];
      newBlocks.splice(index + 1, 0, newBlock);
      onChange(newBlocks);
    }
    setShowAddMenu(null);
  };

  const updateBlock = (id: string, content: string) => {
    onChange(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const deleteBlock = (id: string) => {
    if (blocks.length > 1) {
      onChange(blocks.filter(b => b.id !== id));
    }
    setShowBlockMenu(null);
  };

  const moveBlock = (id: string, direction: 'up' | 'down') => {
    const index = blocks.findIndex(b => b.id === id);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === blocks.length - 1)
    ) return;

    const newBlocks = [...blocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
    onChange(newBlocks);
    setShowBlockMenu(null);
  };

  const duplicateBlock = (id: string) => {
    const block = blocks.find(b => b.id === id);
    if (block) {
      const newBlock = { ...block, id: generateId() };
      const index = blocks.findIndex(b => b.id === id);
      const newBlocks = [...blocks];
      newBlocks.splice(index + 1, 0, newBlock);
      onChange(newBlocks);
    }
    setShowBlockMenu(null);
  };

  // const changeBlockType = (id: string, newType: BlockType) => {
  //   onChange(blocks.map(b => b.id === id ? { ...b, type: newType } : b));
  //   setShowBlockMenu(null);
  // };

  const renderBlockContent = (block: Block) => {
    switch (block.type) {
      case 'heading1':
        return (
          <input
            type="text"
            value={block.content}
            onChange={(e) => updateBlock(block.id, e.target.value)}
            placeholder="Titre 1"
            className="w-full text-2xl font-bold text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
          />
        );
      case 'heading2':
        return (
          <input
            type="text"
            value={block.content}
            onChange={(e) => updateBlock(block.id, e.target.value)}
            placeholder="Titre 2"
            className="w-full text-xl font-semibold text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
          />
        );
      case 'heading3':
        return (
          <input
            type="text"
            value={block.content}
            onChange={(e) => updateBlock(block.id, e.target.value)}
            placeholder="Titre 3"
            className="w-full text-lg font-semibold text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
          />
        );
      case 'quote':
        return (
          <div className="border-l-4 border-[#2273BB] pl-4 py-1 bg-blue-50/50 -mx-2 px-4 rounded-r-lg">
            <textarea
              value={block.content}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              placeholder="Citation..."
              className="w-full text-gray-700 italic bg-transparent border-0 outline-none resize-none placeholder:text-gray-400"
              rows={2}
            />
          </div>
        );
      case 'callout':
        return (
          <div className="flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-lg -mx-2">
            <AlertCircle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
            <textarea
              value={block.content}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              placeholder="Information importante..."
              className="w-full text-gray-700 bg-transparent border-0 outline-none resize-none placeholder:text-gray-400"
              rows={2}
            />
          </div>
        );
      case 'divider':
        return <hr className="border-t-2 border-gray-200 my-2" />;
      case 'image':
        return (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
            <ImageIcon className="h-10 w-10 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Cliquez pour ajouter une image</p>
            <input
              type="text"
              value={block.content}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              placeholder="Légende de l'image (optionnel)"
              className="mt-3 w-full max-w-xs mx-auto text-sm text-center bg-transparent border-b border-gray-300 outline-none placeholder:text-gray-400"
            />
          </div>
        );
      default:
        return (
          <textarea
            value={block.content}
            onChange={(e) => updateBlock(block.id, e.target.value)}
            placeholder="Écrivez ici... (tapez / pour les commandes)"
            className="w-full text-gray-700 bg-transparent border-0 outline-none resize-none placeholder:text-gray-400 leading-relaxed"
            rows={1}
            style={{ minHeight: '1.5rem' }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = target.scrollHeight + 'px';
            }}
          />
        );
    }
  };

  return (
    <div className="space-y-1 relative" ref={menuRef}>
      {blocks.map((block, index) => (
        <div
          key={block.id}
          className={cn(
            'group relative flex gap-2 py-2 px-2 -mx-2 rounded-lg transition-colors',
            draggedBlock === block.id && 'opacity-50',
            'hover:bg-gray-50'
          )}
          draggable
          onDragStart={() => setDraggedBlock(block.id)}
          onDragEnd={() => setDraggedBlock(null)}
        >
          {/* Drag handle & Add button */}
          <div className="flex items-start gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity" data-menu="add-menu">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowAddMenu(showAddMenu === block.id ? null : block.id);
                setShowBlockMenu(null);
              }}
              className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-600"
              title="Ajouter un bloc"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-600 cursor-grab"
              title="Déplacer"
            >
              <GripVertical className="h-4 w-4" />
            </button>
          </div>

          {/* Block content */}
          <div className="flex-1 min-w-0">
            {renderBlockContent(block)}
          </div>

          {/* Block menu */}
          <div className="relative" data-menu="block-menu">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBlockMenu(showBlockMenu === block.id ? null : block.id);
                setShowAddMenu(null);
              }}
              className={cn(
                'p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-opacity',
                showBlockMenu === block.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              )}
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {showBlockMenu === block.id && (
              <div 
                data-menu="block-menu"
                className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-200 shadow-lg py-1 z-50 animate-fade-in"
              >
                <button
                  onClick={() => moveBlock(block.id, 'up')}
                  disabled={index === 0}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  <ArrowUp className="h-4 w-4" /> Monter
                </button>
                <button
                  onClick={() => moveBlock(block.id, 'down')}
                  disabled={index === blocks.length - 1}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  <ArrowDown className="h-4 w-4" /> Descendre
                </button>
                <hr className="my-1" />
                <button
                  onClick={() => duplicateBlock(block.id)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Copy className="h-4 w-4" /> Dupliquer
                </button>
                <hr className="my-1" />
                <button
                  onClick={() => deleteBlock(block.id)}
                  disabled={blocks.length <= 1}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" /> Supprimer
                </button>
              </div>
            )}
          </div>

          {/* Add block menu */}
          {showAddMenu === block.id && (
            <div 
              data-menu="add-menu"
              className="absolute left-0 top-full mt-1 w-64 bg-white rounded-xl border border-gray-200 shadow-lg py-2 z-50 animate-fade-in"
            >
              <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase">Basiques</div>
              {(['paragraph', 'heading1', 'heading2', 'heading3'] as BlockType[]).map(type => {
                const Icon = blockIcons[type];
                return (
                  <button
                    key={type}
                    onClick={() => addBlock(block.id, type)}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Icon className="h-4 w-4 text-gray-400" />
                    {blockLabels[type]}
                  </button>
                );
              })}
              
              <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase mt-2">Enrichis</div>
              {(['quote', 'callout', 'list-bullet', 'divider'] as BlockType[]).map(type => {
                const Icon = blockIcons[type];
                return (
                  <button
                    key={type}
                    onClick={() => addBlock(block.id, type)}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Icon className="h-4 w-4 text-gray-400" />
                    {blockLabels[type]}
                  </button>
                );
              })}

              <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase mt-2">Médias</div>
              {(['image'] as BlockType[]).map(type => {
                const Icon = blockIcons[type];
                return (
                  <button
                    key={type}
                    onClick={() => addBlock(block.id, type)}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Icon className="h-4 w-4 text-gray-400" />
                    {blockLabels[type]}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {/* Add block at the end */}
      <button
        onClick={() => addBlock(blocks[blocks.length - 1]?.id || null, 'paragraph')}
        className="flex items-center gap-2 w-full py-3 px-2 -mx-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
      >
        <Plus className="h-4 w-4" />
        <span className="text-sm">Ajouter un bloc</span>
      </button>
    </div>
  );
}

