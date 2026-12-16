import type { SyntaxTreeExample, SyntaxTreeNode } from './types.ts';

export interface SyntaxTreeValidationResult {
  valid: boolean;
  errors: string[];
  leafIndices: number[];
}

const VALID_TREE_LABELS = new Set<string>([
  'S', 'Clause', 'CP', 'IP', 'TP',
  'NP', 'VP', 'AdjP', 'AdvP', 'PP',
  'N', 'Pron', 'V', 'Aux', 'Modal', 'Adj', 'Adv', 'Det', 'P', 'Conj', 'Interj', 'Comp', 'Inf', 'Prt',
  'X', "X'", 'XP', "N'", "V'", "P'", "Adj'", "Adv'",
]);

export function tokenizeSentence(sentence: string): string[] {
  return sentence
    .trim()
    .replace(/[“”"]/g, '')
    .split(/\s+/)
    .map((t) => t.replace(/^[.,!?;:()]+|[.,!?;:()]+$/g, ''))
    .filter(Boolean);
}

export function validateSyntaxTree(
  root: SyntaxTreeNode,
  expectedTokenCount?: number,
): SyntaxTreeValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const visiting = new Set<string>();
  const leafIndices: number[] = [];

  function walk(node: SyntaxTreeNode): { min: number; max: number } {
    if (!node.id || !node.id.trim()) {
      errors.push('Node missing id');
    } else if (seenIds.has(node.id)) {
      errors.push(`Duplicate node id: ${node.id}`);
    } else {
      seenIds.add(node.id);
    }

    if (visiting.has(node.id)) {
      errors.push(`Cycle detected at node: ${node.id}`);
      return { min: node.spanStart, max: node.spanEnd };
    }
    visiting.add(node.id);

    if (!node.label || !VALID_TREE_LABELS.has(node.label)) {
      errors.push(`Invalid category label "${node.label}" on node ${node.id}`);
    }

    if (node.spanStart > node.spanEnd) {
      errors.push(`Invalid span [${node.spanStart}, ${node.spanEnd}] on node ${node.id}`);
    }

    const children = node.children ?? [];
    if (children.length === 0) {
      if (typeof node.tokenIndex !== 'number') {
        errors.push(`Leaf node ${node.id} missing tokenIndex`);
      } else {
        leafIndices.push(node.tokenIndex);
        if (node.spanStart !== node.tokenIndex || node.spanEnd !== node.tokenIndex) {
          errors.push(
            `Leaf node ${node.id} span [${node.spanStart}, ${node.spanEnd}] must match tokenIndex ${node.tokenIndex}`,
          );
        }
      }
      visiting.delete(node.id);
      return { min: node.spanStart, max: node.spanEnd };
    }

    let minChild = Infinity;
    let maxChild = -Infinity;
    for (const child of children) {
      const childSpan = walk(child);
      if (childSpan.min < minChild) minChild = childSpan.min;
      if (childSpan.max > maxChild) maxChild = childSpan.max;
    }

    if (node.spanStart !== minChild || node.spanEnd !== maxChild) {
      errors.push(
        `Parent node ${node.id} span [${node.spanStart}, ${node.spanEnd}] does not match children span [${minChild}, ${maxChild}]`,
      );
    }

    visiting.delete(node.id);
    return { min: node.spanStart, max: node.spanEnd };
  }

  walk(root);

  // Verify leaf order is strictly increasing 0..n-1 with no duplicates or dropped tokens
  for (let i = 0; i < leafIndices.length; i++) {
    if (leafIndices[i] !== i) {
      errors.push(
        `Leaf token order mismatch at position ${i}: expected ${i}, got ${leafIndices[i]}`,
      );
      break;
    }
  }

  if (typeof expectedTokenCount === 'number' && leafIndices.length !== expectedTokenCount) {
    errors.push(
      `Token count mismatch: tree has ${leafIndices.length} leaves, expected ${expectedTokenCount}`,
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    leafIndices,
  };
}

export function validateSyntaxTreeExample(example: SyntaxTreeExample): SyntaxTreeValidationResult {
  const tokens = tokenizeSentence(example.sentence);
  const res = validateSyntaxTree(example.root, tokens.length);
  if (example.alternativeTrees) {
    for (const alt of example.alternativeTrees) {
      const altRes = validateSyntaxTree(alt.root, tokens.length);
      if (!altRes.valid) {
        res.valid = false;
        res.errors.push(...altRes.errors.map((e) => `[Alt] ${e}`));
      }
    }
  }
  return res;
}

/**
 * Parses simplified bracket notation such as:
 * "[S [NP [Det These] [N students]] [VP [Modal can] [V speak] [NP [N English]]]]"
 * into a validated SyntaxTreeNode structure with unique IDs and exact spans.
 */
export function buildSyntaxTreeFromBracket(
  bracketNotation: string,
  idPrefix = 'n',
): SyntaxTreeNode {
  const src = bracketNotation.trim();
  let pos = 0;
  let nodeCounter = 0;
  let leafCounter = 0;

  function skipWs() {
    while (pos < src.length && /\s/.test(src[pos])) pos++;
  }

  function parseNode(): SyntaxTreeNode {
    skipWs();
    if (src[pos] !== '[') {
      throw new Error(`Expected '[' at position ${pos} in: ${src}`);
    }
    pos++; // skip '['
    skipWs();

    // Read label
    const labelStart = pos;
    while (pos < src.length && !/[\s\[\]]/.test(src[pos])) pos++;
    const label = src.slice(labelStart, pos);
    const id = `${idPrefix}-${++nodeCounter}`;

    skipWs();
    if (src[pos] === '[') {
      const children: SyntaxTreeNode[] = [];
      while (pos < src.length) {
        skipWs();
        if (src[pos] === ']') {
          pos++;
          break;
        }
        children.push(parseNode());
      }
      return {
        id,
        label,
        spanStart: children[0]?.spanStart ?? 0,
        spanEnd: children[children.length - 1]?.spanEnd ?? 0,
        children,
      };
    }

    // Leaf token
    const tokenStart = pos;
    while (pos < src.length && src[pos] !== ']') pos++;
    // Consume closing ']'
    if (src[pos] === ']') pos++;
    const tokenText = src.slice(tokenStart, pos - 1).trim();
    if (!tokenText) {
      throw new Error(`Empty leaf token for label ${label}`);
    }
    const tokenIndex = leafCounter++;
    return {
      id,
      label,
      tokenIndex,
      spanStart: tokenIndex,
      spanEnd: tokenIndex,
    };
  }

  return parseNode();
}
