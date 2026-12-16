'use client';

import React, { useState } from 'react';
import { GitBranch, Code2, Eye, ZoomIn, ZoomOut } from 'lucide-react';
import type { SyntaxTreeExample, SyntaxTreeNode } from '@/lib/grammar/types';
import {
  GRAMMATICAL_FUNCTIONS,
  WORD_CLASS_TAXONOMY,
  type GrammaticalFunctionId,
  type WordClassId,
} from '@/lib/grammar/taxonomy';
import { tokenizeSentence } from '@/lib/grammar/syntaxTree';

interface SyntaxTreeVisualizerProps {
  tree: SyntaxTreeExample;
}

function getNodeColorClasses(label: string): string {
  if (label in WORD_CLASS_TAXONOMY) {
    return WORD_CLASS_TAXONOMY[label as WordClassId].pillClass;
  }
  switch (label) {
    case 'S':
    case 'Clause':
    case 'CP':
    case 'TP':
    case 'IP':
      return 'bg-slate-800/90 border-slate-500/60 text-slate-100';
    case 'NP':
      return 'bg-blue-950/70 border-blue-500/50 text-blue-200';
    case 'VP':
      return 'bg-rose-950/70 border-rose-500/50 text-rose-200';
    case 'AdjP':
      return 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200';
    case 'AdvP':
      return 'bg-purple-950/70 border-purple-500/50 text-purple-200';
    case 'PP':
      return 'bg-pink-950/70 border-pink-500/50 text-pink-200';
    default:
      return 'bg-slate-900/80 border-slate-700 text-slate-200';
  }
}

function TreeNodeBranch({
  node,
  tokens,
}: {
  node: SyntaxTreeNode;
  tokens: string[];
}) {
  const isLeaf = !node.children || node.children.length === 0;
  const wordText =
    isLeaf && typeof node.tokenIndex === 'number' ? tokens[node.tokenIndex] ?? '' : '';
  const fnMeta =
    node.functionTag && node.functionTag in GRAMMATICAL_FUNCTIONS
      ? GRAMMATICAL_FUNCTIONS[node.functionTag as GrammaticalFunctionId]
      : null;

  return (
    <div className="inline-flex flex-col items-center">
      <div
        className={`px-2.5 py-1 rounded-lg border text-xs font-bold shadow-sm flex items-center gap-1.5 whitespace-nowrap ${getNodeColorClasses(node.label)}`}
      >
        <span>{node.label}</span>
        {fnMeta && (
          <span
            title={`${fnMeta.en} (${fnMeta.th})`}
            className="px-1.5 py-0.5 rounded bg-slate-950/70 text-[10px] font-black text-amber-300 border border-amber-500/30"
          >
            {fnMeta.id}
          </span>
        )}
      </div>

      {isLeaf ? (
        <div className="mt-1.5 flex flex-col items-center">
          <div className="w-px h-3 bg-slate-600" aria-hidden="true" />
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap">
            {wordText}
          </span>
        </div>
      ) : (
        <div className="mt-1.5 flex flex-col items-center">
          <div className="w-px h-3 bg-slate-600" aria-hidden="true" />
          <div className="flex items-start gap-3 sm:gap-4 pt-2 border-t border-slate-700/80 px-1">
            {node.children!.map((child) => (
              <TreeNodeBranch key={child.id} node={child} tokens={tokens} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SyntaxTreeVisualizer({ tree }: SyntaxTreeVisualizerProps) {
  const [selectedAltIdx, setSelectedAltIdx] = useState<number>(-1);
  const [showBracket, setShowBracket] = useState(false);
  const [zoom, setZoom] = useState(1);

  const tokens = tokenizeSentence(tree.sentence);
  const activeTree =
    selectedAltIdx >= 0 && tree.alternativeTrees?.[selectedAltIdx]
      ? tree.alternativeTrees[selectedAltIdx]
      : {
          interpretationTh: tree.titleTh,
          bracketNotation: tree.bracketNotation,
          root: tree.root,
        };

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-violet-400 shrink-0" />
          <h4 className="text-sm font-black text-white">{tree.titleTh}</h4>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 font-bold">
            {tree.mode === 'simplified' ? 'Simplified Tree' : 'Advanced Tree'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
            aria-label="ย่อขนาดแผนภูมิต้นไม้"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(2))))}
            aria-label="ขยายขนาดแผนภูมิต้นไม้"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowBracket((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
          >
            {showBracket ? <Eye className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
            <span>{showBracket ? 'ดูแผนภูมิ' : 'ดู Bracket'}</span>
          </button>
        </div>
      </div>

      <div className="text-sm text-slate-200 font-semibold">
        {tree.sentence}{' '}
        <span className="text-xs text-slate-400 font-normal">({tree.translationTh})</span>
      </div>

      {tree.alternativeTrees && tree.alternativeTrees.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-amber-300">การตีความที่เป็นไปได้:</span>
          <button
            type="button"
            onClick={() => setSelectedAltIdx(-1)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              selectedAltIdx === -1
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            แบบที่ 1 (หลัก)
          </button>
          {tree.alternativeTrees.map((alt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedAltIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                selectedAltIdx === idx
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              แบบที่ {idx + 2}: {alt.interpretationTh}
            </button>
          ))}
        </div>
      )}

      {showBracket ? (
        <pre
          className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-300 overflow-x-auto font-mono"
          aria-label="Bracket notation ของโครงสร้างประโยค"
        >
          {activeTree.bracketNotation}
        </pre>
      ) : (
        <div className="overflow-x-auto py-3 px-2 rounded-xl bg-slate-950/80 border border-slate-800/80">
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
            className="inline-block min-w-max"
          >
            <TreeNodeBranch node={activeTree.root} tokens={tokens} />
          </div>
        </div>
      )}
    </div>
  );
}
