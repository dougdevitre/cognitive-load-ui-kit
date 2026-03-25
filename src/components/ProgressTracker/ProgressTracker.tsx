import React from 'react';
interface Props { steps: string[]; currentStep: number; completedSteps: number[]; }
export function ProgressTracker({ steps, currentStep, completedSteps }: Props) {
  return (
    <div className="space-y-2">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${completedSteps.includes(i) ? 'bg-green-500 text-white' : i === currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
            {completedSteps.includes(i) ? '✓' : i + 1}
          </div>
          <span className={`text-sm ${i === currentStep ? 'font-bold' : ''}`}>{step}</span>
        </div>
      ))}
    </div>
  );
}
