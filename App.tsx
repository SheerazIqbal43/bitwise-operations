import React, { useState, useCallback } from 'react';
import { BitwiseOperator, Example } from './types';
import { EXAMPLES } from './constants';
import InputPanel from './components/InputPanel';
import Visualizer from './components/Visualizer';
import TruthTable from './components/TruthTable';

const App: React.FC = () => {
  const [operator, setOperator] = useState<BitwiseOperator>(EXAMPLES[0].operator);
  const [inputA, setInputA] = useState<number>(EXAMPLES[0].a);
  const [inputB, setInputB] = useState<number>(EXAMPLES[0].b || 0);
  const [truthTableOperator, setTruthTableOperator] = useState<BitwiseOperator | null>(EXAMPLES[0].operator);

  const handleExampleChange = useCallback((example: Example) => {
    setOperator(example.operator);
    setInputA(example.a);
    setInputB(example.b === undefined ? 0 : example.b);
    setTruthTableOperator(example.operator);
  }, []);

  const handleOperatorChange = useCallback((op: BitwiseOperator) => {
    setOperator(op);
    setTruthTableOperator(op);
  }, []);

  const isUnary = operator === BitwiseOperator.NOT;

  return (
    <div className="min-h-screen bg-yellow-50 text-slate-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-orange-600">
            Bitwise Operations
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Created by: Sheeraz Iqbal
          </p>
        </header>

        <main>
          <InputPanel
            operator={operator}
            setOperator={handleOperatorChange}
            inputA={inputA}
            setInputA={setInputA}
            inputB={inputB}
            setInputB={setInputB}
            handleExampleChange={handleExampleChange}
            isUnary={isUnary}
          />
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2">
              <Visualizer
                operator={operator}
                a={inputA}
                b={inputB}
              />
            </div>
            <div className="lg:col-span-1">
              {truthTableOperator && (
                <TruthTable 
                  operator={truthTableOperator} 
                  onClose={() => setTruthTableOperator(null)} 
                />
              )}
            </div>
          </div>
        </main>
        
        <footer className="text-center mt-12 text-sm text-slate-500">
        </footer>
      </div>
    </div>
  );
};

export default App;