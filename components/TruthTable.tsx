import React from 'react';
import { BitwiseOperator } from '../types';

interface TruthTableProps {
  operator: BitwiseOperator;
  onClose: () => void;
}

const tableHeaderClass = "p-2 font-semibold bg-yellow-200 border-b-2 border-orange-300";
const tableCellClass = "p-2 border-b border-yellow-200";

const TruthTable: React.FC<TruthTableProps> = ({ operator, onClose }) => {
  const getTableData = () => {
    switch (operator) {
      case BitwiseOperator.AND:
        return {
          title: 'AND (&) Truth Table',
          headers: ['A', 'B', 'Result'],
          rows: [
            ['0', '0', '0'],
            ['0', '1', '0'],
            ['1', '0', '0'],
            ['1', '1', '1'],
          ],
          description: "The AND operator returns 1 only if both bits are 1."
        };
      case BitwiseOperator.OR:
        return {
          title: 'OR (|) Truth Table',
          headers: ['A', 'B', 'Result'],
          rows: [
            ['0', '0', '0'],
            ['0', '1', '1'],
            ['1', '0', '1'],
            ['1', '1', '1'],
          ],
          description: "The OR operator returns 1 if at least one of the bits is 1."
        };
      case BitwiseOperator.XOR:
        return {
          title: 'XOR (^) Truth Table',
          headers: ['A', 'B', 'Result'],
          rows: [
            ['0', '0', '0'],
            ['0', '1', '1'],
            ['1', '0', '1'],
            ['1', '1', '0'],
          ],
          description: "The XOR operator returns 1 only if the bits are different."
        };
      case BitwiseOperator.NOT:
        return {
          title: 'NOT (~) Operator',
          headers: ['Input', 'Result'],
          rows: [
            ['0', '1'],
            ['1', '0'],
          ],
          description: "The NOT operator inverts each bit."
        };
      case BitwiseOperator.LEFT_SHIFT:
        return {
          title: 'Left Shift (<<)',
          description: "Shifts bits to the left, filling the rightmost bits with zeros. This is equivalent to multiplication by 2 for each shift."
        };
      case BitwiseOperator.RIGHT_SHIFT:
        return {
          title: 'Right Shift (>>)',
          description: "Shifts bits to the right, filling the leftmost bits with zeros. This is equivalent to integer division by 2 for each shift."
        };
      default:
        return null;
    }
  };

  const data = getTableData();

  if (!data) return null;

  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-orange-200 animate-fade-in">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold text-orange-600">{data.title}</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <p className="text-sm text-slate-600 mb-4">{data.description}</p>
      {data.headers && data.rows && (
        <table className="w-full text-center font-mono rounded-lg overflow-hidden bg-yellow-50">
          <thead>
            <tr>
              {data.headers.map(header => <th key={header} className={tableHeaderClass}>{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => <td key={cellIndex} className={tableCellClass}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TruthTable;