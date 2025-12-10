import React from 'react';
import { BitwiseOperator, Example } from '../types';
import { OPERATORS, EXAMPLES } from '../constants';

interface InputPanelProps {
  operator: BitwiseOperator;
  setOperator: (op: BitwiseOperator) => void;
  inputA: number;
  setInputA: (val: number) => void;
  inputB: number;
  setInputB: (val: number) => void;
  handleExampleChange: (example: Example) => void;
  isUnary: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({
  operator,
  setOperator,
  inputA,
  setInputA,
  inputB,
  setInputB,
  handleExampleChange,
  isUnary,
}) => {
  const onExampleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedExample = EXAMPLES.find(ex => ex.name === e.target.value);
    if (selectedExample) {
      handleExampleChange(selectedExample);
    }
  };

  const handleNumberInputChange = (setter: (val: number) => void, value: string) => {
    let val = parseInt(value, 10);
    if (isNaN(val)) {
        val = 0;
    }
    if (val > 255) val = 255;
    if (val < 0) val = 0;
    setter(val);
  };


  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-orange-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Operator Selection */}
        <div className="flex flex-col">
          <label className="mb-2 font-semibold text-slate-700">Operator</label>
          <div className="flex flex-wrap gap-2">
            {OPERATORS.map(op => (
              <button
                key={op.id}
                onClick={() => setOperator(op.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  operator === op.id
                    ? 'bg-orange-500 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {op.name}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="flex flex-col">
          <label className="mb-2 font-semibold text-slate-700">Inputs (0-255)</label>
          <div className="flex items-center space-x-2">
            {isUnary && <span className="font-mono text-xl text-slate-500">~</span>}
            <input
              type="number"
              value={inputA}
              onChange={(e) => handleNumberInputChange(setInputA, e.target.value)}
              min="0"
              max="255"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {!isUnary && (
                <>
                    <span className="font-mono text-xl text-slate-500">{operator}</span>
                    <input
                        type="number"
                        value={inputB}
                        onChange={(e) => handleNumberInputChange(setInputB, e.target.value)}
                        min="0"
                        max="255"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </>
            )}
          </div>
        </div>

        {/* Examples */}
        <div className="flex flex-col">
          <label htmlFor="examples" className="mb-2 font-semibold text-slate-700">
            Load Example
          </label>
          <select
            id="examples"
            onChange={onExampleSelect}
            value={EXAMPLES.find(ex => ex.operator === operator && ex.a === inputA && (isUnary ? ex.b === undefined : ex.b === inputB))?.name || ''}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
          >
            <option value="" disabled>Select an example...</option>
            {EXAMPLES.map(ex => (
              <option key={ex.name} value={ex.name}>
                {ex.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default InputPanel;
