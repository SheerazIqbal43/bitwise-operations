import React, { useState, useEffect } from 'react';
import { BitwiseOperator, VisualizationStep } from '../types';
import { ArrowLeftIcon, ArrowRightIcon, ResetIcon } from './icons';

interface VisualizerProps {
  operator: BitwiseOperator;
  a: number;
  b: number;
}

const BITS = 8;

const toBinary = (num: number, bits: number = BITS): string => {
  return num.toString(2).padStart(bits, '0');
};

const BitDisplay: React.FC<{ label: string; bits: (string|number)[]; highlightedIndices: number[], decimal: number | string }> = ({ label, bits, highlightedIndices, decimal }) => (
    <div className="flex items-center space-x-4">
        <div className="w-28 text-right">
            <p className="font-mono text-xl text-slate-700">{label}</p>
            <p className="text-xs text-slate-500">({decimal})</p>
        </div>
        <div className="flex space-x-1 bg-yellow-100 p-2 rounded-lg">
            {bits.map((bit, index) => (
                <div key={index} className={`w-8 h-8 flex items-center justify-center font-mono text-lg rounded transition-all duration-300 ${highlightedIndices.includes(index) ? 'bg-orange-400 text-white scale-110 shadow-lg' : 'bg-white'}`}>
                    {bit}
                </div>
            ))}
        </div>
    </div>
);

const Visualizer: React.FC<VisualizerProps> = ({ operator, a, b }) => {
  const [steps, setSteps] = useState<VisualizationStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const generateSteps = (): VisualizationStep[] => {
      let newSteps: VisualizationStep[] = [];
      const aBin = toBinary(a);
      const bBin = toBinary(b);

      switch (operator) {
        case BitwiseOperator.AND:
        case BitwiseOperator.OR:
        case BitwiseOperator.XOR: {
          newSteps.push({
            explanation: `Let's perform ${a} ${operator} ${b}. We'll compare each bit from right to left.`,
            aBits: aBin.split(''),
            bBits: bBin.split(''),
            resultBits: Array(BITS).fill('?'),
            highlightedIndices: [],
            operatorSymbol: operator,
          });

          let resultArr = Array(BITS).fill('');
          for (let i = BITS - 1; i >= 0; i--) {
            const bitA = parseInt(aBin[i], 2);
            const bitB = parseInt(bBin[i], 2);
            let bitResult: number;
            if (operator === BitwiseOperator.AND) bitResult = bitA & bitB;
            else if (operator === BitwiseOperator.OR) bitResult = bitA | bitB;
            else bitResult = bitA ^ bitB;
            
            resultArr[i] = bitResult.toString();

            newSteps.push({
              explanation: `At bit position ${BITS - 1 - i}: ${bitA} ${operator} ${bitB} results in ${bitResult}.`,
              aBits: aBin.split(''),
              bBits: bBin.split(''),
              resultBits: [...resultArr].map(r => r === '' ? '?' : r),
              highlightedIndices: [i],
              operatorSymbol: operator,
            });
          }
           const finalDecimal = parseInt(resultArr.join(''), 2);
          newSteps.push({
              explanation: `The final result is ${resultArr.join('')}, which is ${finalDecimal} in decimal.`,
              aBits: aBin.split(''),
              bBits: bBin.split(''),
              resultBits: resultArr,
              highlightedIndices: [],
              operatorSymbol: operator,
              isFinal: true
          });
          break;
        }

        case BitwiseOperator.NOT: {
            const resultInt = 255 - a; // 8-bit NOT simulation
            const resultBin = toBinary(resultInt);
            const aBinArray = aBin.split('');
            const resultBinArray = resultBin.split('');

            // Initial state
            newSteps.push({
                explanation: `Let's perform ~${a}. We will flip every bit, from right to left.`,
                aBits: aBinArray,
                resultBits: Array(BITS).fill('?'),
                highlightedIndices: [],
                operatorSymbol: '~'
            });

            let currentResult = Array(BITS).fill('?');
            for (let i = BITS - 1; i >= 0; i--) {
                // Update the result array for this step
                currentResult[i] = resultBinArray[i];
                
                newSteps.push({
                    explanation: `At bit position ${BITS - 1 - i}: we flip the input bit ${aBinArray[i]} to get the result bit ${resultBinArray[i]}.`,
                    aBits: aBinArray,
                    resultBits: [...currentResult], // Send a copy
                    highlightedIndices: [i], // Highlight the current bit
                    operatorSymbol: '~'
                });
            }

            // Final state
            newSteps.push({
                explanation: `The final result is ${resultBin}, which is ${resultInt} in decimal.`,
                aBits: aBinArray,
                resultBits: resultBinArray,
                highlightedIndices: [],
                operatorSymbol: '~',
                isFinal: true
            });
            break;
        }

        case BitwiseOperator.LEFT_SHIFT: {
          const shiftAmount = b;
          let currentBitsArr = aBin.split('');
          
          newSteps.push({
              explanation: `Start with ${a} (${aBin}). We will shift left by ${shiftAmount} bit${shiftAmount !== 1 ? 's' : ''}.`,
              aBits: aBin.split(''),
              resultBits: [...currentBitsArr],
              highlightedIndices: [],
          });

          for (let i = 0; i < shiftAmount; i++) {
              const discardedBit = currentBitsArr.shift();
              currentBitsArr.push('0');
              
              newSteps.push({
                  explanation: `Shift ${i + 1}: The leftmost bit '${discardedBit}' is discarded. A '0' is added on the right.`,
                  aBits: aBin.split(''),
                  resultBits: [...currentBitsArr],
                  highlightedIndices: [BITS - 1], // Highlight the new '0'
              });
          }

          const resultInt = parseInt(currentBitsArr.join(''), 2);
          newSteps.push({
              explanation: `The final result is ${currentBitsArr.join('')}, which is ${resultInt} in decimal.`,
              aBits: aBin.split(''),
              resultBits: [...currentBitsArr],
              highlightedIndices: [],
              isFinal: true
          });
          break;
      }
      case BitwiseOperator.RIGHT_SHIFT: {
          const shiftAmount = b;
          let currentBitsArr = aBin.split('');

          newSteps.push({
              explanation: `Start with ${a} (${aBin}). We will shift right by ${shiftAmount} bit${shiftAmount !== 1 ? 's' : ''}.`,
              aBits: aBin.split(''),
              resultBits: [...currentBitsArr],
              highlightedIndices: [],
          });

          for (let i = 0; i < shiftAmount; i++) {
              const discardedBit = currentBitsArr.pop();
              currentBitsArr.unshift('0');

              newSteps.push({
                  explanation: `Shift ${i + 1}: The rightmost bit '${discardedBit}' is discarded. A '0' is added on the left.`,
                  aBits: aBin.split(''),
                  resultBits: [...currentBitsArr],
                  highlightedIndices: [0], // Highlight the new '0'
              });
          }

          const resultInt = parseInt(currentBitsArr.join(''), 2);
          newSteps.push({
              explanation: `The final result is ${currentBitsArr.join('')}, which is ${resultInt} in decimal.`,
              aBits: aBin.split(''),
              resultBits: [...currentBitsArr],
              highlightedIndices: [],
              isFinal: true
          });
          break;
      }
      }
      return newSteps;
    };

    setSteps(generateSteps());
    setCurrentStep(0);
  }, [operator, a, b]);

  const current = steps[currentStep];
  if (!current) {
    return <div className="text-center p-8 bg-yellow-100 rounded-lg">Loading visualization...</div>;
  }
  
  const isUnary = operator === BitwiseOperator.NOT;
  const showOperator =
    (operator === BitwiseOperator.AND ||
      operator === BitwiseOperator.OR ||
      operator === BitwiseOperator.XOR) &&
    current.aBits &&
    current.bBits;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-orange-200">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-orange-600">Step-by-Step Execution</h2>
            <span className="text-sm font-semibold text-slate-500">Step {currentStep + 1} / {steps.length}</span>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg min-h-[100px] flex items-center justify-center text-center">
            <p className="text-slate-700 font-medium">{current.explanation}</p>
        </div>

        <div className="mt-6 space-y-4 flex flex-col items-center">
            {current.aBits && <BitDisplay label={isUnary || operator === '<<' || operator === '>>' ? 'Input' : 'Input A'} bits={current.aBits} highlightedIndices={current.highlightedIndices} decimal={a} />}
            
            {showOperator && (
                 <div className="w-28 text-right font-mono text-2xl text-orange-500 self-start ml-[132px]">{current.operatorSymbol}</div>
            )}

            {current.bBits && <BitDisplay label="Input B" bits={current.bBits} highlightedIndices={current.highlightedIndices} decimal={b} />}
            
            {(current.bBits || isUnary) && <div className="w-full pl-[148px]">
                <hr className="border-t-2 border-orange-300 my-2 w-full max-w-[308px]" />
            </div>}

            <BitDisplay 
                label="Result" 
                bits={current.resultBits} 
                highlightedIndices={current.highlightedIndices} 
                decimal={current.isFinal ? parseInt(current.resultBits.join(''), 2) : '...'}
            />
        </div>

        <div className="mt-8 flex justify-center items-center space-x-4">
            <button onClick={() => setCurrentStep(s => Math.max(0, s - 1))} disabled={currentStep === 0} className="disabled:opacity-50 disabled:cursor-not-allowed bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors shadow-md flex items-center space-x-2">
                <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrentStep(0)} disabled={currentStep === 0} className="disabled:opacity-50 disabled:cursor-not-allowed bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors shadow-md flex items-center space-x-2">
                <ResetIcon className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrentStep(s => Math.min(steps.length - 1, s + 1))} disabled={currentStep === steps.length - 1} className="disabled:opacity-50 disabled:cursor-not-allowed bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors shadow-md flex items-center space-x-2">
                <ArrowRightIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};

export default Visualizer;