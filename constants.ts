
import { BitwiseOperator, Example } from './types';

export const OPERATORS: { id: BitwiseOperator; name: string }[] = [
  { id: BitwiseOperator.AND, name: 'AND' },
  { id: BitwiseOperator.OR, name: 'OR' },
  { id: BitwiseOperator.XOR, name: 'XOR' },
  { id: BitwiseOperator.NOT, name: 'NOT' },
  { id: BitwiseOperator.LEFT_SHIFT, name: 'Left Shift' },
  { id: BitwiseOperator.RIGHT_SHIFT, name: 'Right Shift' },
];

export const EXAMPLES: Example[] = [
  { name: 'AND: 10 & 12', operator: BitwiseOperator.AND, a: 10, b: 12 },
  { name: 'AND: 85 & 170', operator: BitwiseOperator.AND, a: 85, b: 170 },
  { name: 'OR: 5 | 9', operator: BitwiseOperator.OR, a: 5, b: 9 },
  { name: 'OR: 21 | 14', operator: BitwiseOperator.OR, a: 21, b: 14 },
  { name: 'XOR: 10 ^ 5', operator: BitwiseOperator.XOR, a: 10, b: 5 },
  { name: 'XOR: 55 ^ 25', operator: BitwiseOperator.XOR, a: 55, b: 25 },
  { name: 'NOT: ~10', operator: BitwiseOperator.NOT, a: 10 },
  { name: 'NOT: ~85', operator: BitwiseOperator.NOT, a: 85 },
  { name: 'Left Shift: 5 << 2', operator: BitwiseOperator.LEFT_SHIFT, a: 5, b: 2 },
  { name: 'Left Shift: 17 << 3', operator: BitwiseOperator.LEFT_SHIFT, a: 17, b: 3 },
  { name: 'Right Shift: 20 >> 2', operator: BitwiseOperator.RIGHT_SHIFT, a: 20, b: 2 },
  { name: 'Right Shift: 128 >> 4', operator: BitwiseOperator.RIGHT_SHIFT, a: 128, b: 4 },
];
