import type { PosTag } from './types';

export interface PosColorStyle {
  tag: PosTag;
  labelTh: string;
  labelEn: string;
  hex: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  badgeClass: string;
}

/**
 * Standard Part-of-Speech color tokens used strictly in T-02 (Word Classes),
 * T-06 (Word Order), and T-16 (Adjectives & Adverbs).
 * Always render with visible label text (never color alone).
 */
export const POS_COLOR_MAP: Record<PosTag, PosColorStyle> = {
  N: {
    tag: 'N',
    labelTh: 'คำนาม',
    labelEn: 'Noun',
    hex: '#2563EB',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-300',
    badgeClass: 'bg-blue-600 text-white',
  },
  Pron: {
    tag: 'Pron',
    labelTh: 'สรรพนาม',
    labelEn: 'Pronoun',
    hex: '#0891B2',
    bgClass: 'bg-cyan-50',
    textClass: 'text-cyan-700',
    borderClass: 'border-cyan-300',
    badgeClass: 'bg-cyan-600 text-white',
  },
  V: {
    tag: 'V',
    labelTh: 'กริยาหลัก',
    labelEn: 'Main Verb',
    hex: '#DC2626',
    bgClass: 'bg-red-50',
    textClass: 'text-red-700',
    borderClass: 'border-red-300',
    badgeClass: 'bg-red-600 text-white',
  },
  Aux: {
    tag: 'Aux',
    labelTh: 'กริยาช่วย',
    labelEn: 'Auxiliary',
    hex: '#0D9488',
    bgClass: 'bg-teal-50',
    textClass: 'text-teal-700',
    borderClass: 'border-teal-300',
    badgeClass: 'bg-teal-600 text-white',
  },
  Modal: {
    tag: 'Modal',
    labelTh: 'กริยาช่วย (Modal)',
    labelEn: 'Modal Verb',
    hex: '#0D9488',
    bgClass: 'bg-teal-50',
    textClass: 'text-teal-700',
    borderClass: 'border-teal-300',
    badgeClass: 'bg-teal-700 text-white',
  },
  Adj: {
    tag: 'Adj',
    labelTh: 'คุณศัพท์',
    labelEn: 'Adjective',
    hex: '#16A34A',
    bgClass: 'bg-green-50',
    textClass: 'text-green-700',
    borderClass: 'border-green-300',
    badgeClass: 'bg-green-600 text-white',
  },
  Adv: {
    tag: 'Adv',
    labelTh: 'กริยาวิเศษณ์',
    labelEn: 'Adverb',
    hex: '#9333EA',
    bgClass: 'bg-purple-50',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-300',
    badgeClass: 'bg-purple-600 text-white',
  },
  Det: {
    tag: 'Det',
    labelTh: 'คำกำหนดนาม',
    labelEn: 'Determiner',
    hex: '#D97706',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-300',
    badgeClass: 'bg-amber-600 text-white',
  },
  P: {
    tag: 'P',
    labelTh: 'บุพบท',
    labelEn: 'Preposition',
    hex: '#DB2777',
    bgClass: 'bg-pink-50',
    textClass: 'text-pink-700',
    borderClass: 'border-pink-300',
    badgeClass: 'bg-pink-600 text-white',
  },
  Conj: {
    tag: 'Conj',
    labelTh: 'สันธาน',
    labelEn: 'Conjunction',
    hex: '#475569',
    bgClass: 'bg-slate-100',
    textClass: 'text-slate-700',
    borderClass: 'border-slate-300',
    badgeClass: 'bg-slate-600 text-white',
  },
};
