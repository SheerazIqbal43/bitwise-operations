
export enum BitwiseOperator {
  AND = '&',
  OR = '|',
  XOR = '^',
  NOT = '~',
  LEFT_SHIFT = '<<',
  RIGHT_SHIFT = '>>',
}

export interface Example {
  name: string;
  operator: BitwiseOperator;
  a: number;
  b?: number;
}

export interface VisualizationStep {
  explanation: string;
  aBits?: (string | number)[];
  bBits?: (string | number)[];
  resultBits: (string | number)[];
  highlightedIndices: number[];
  operatorSymbol?: string;
  isFinal?: boolean;
}
