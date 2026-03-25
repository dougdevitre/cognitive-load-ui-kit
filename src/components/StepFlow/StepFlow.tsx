import React, { useState } from 'react';

interface Step { id: string; title: string; content: React.ReactNode; }
interface StepFlowProps { steps: Step[]; onComplete: (data: any) => void; }

export function StepFlow({ steps, onComplete }: StepFlowProps) {
  const [current, setCurrent] = useState(0);
  const isLast = current === steps.length - 1;
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex mb-6">
        {steps.map((s, i) => (
          <div key={s.id} className="flex-1 text-center">
            <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-sm ${i <= current ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{i + 1}</div>
            <p className="text-xs mt-1">{s.title}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-6 rounded-lg shadow mb-4">{steps[current].content}</div>
      <div className="flex gap-3">
        {current > 0 && <button onClick={() => setCurrent(current - 1)} className="flex-1 p-3 border rounded-lg">Back</button>}
        <button onClick={() => isLast ? onComplete({}) : setCurrent(current + 1)} className="flex-1 p-3 bg-blue-600 text-white rounded-lg">{isLast ? 'Complete' : 'Next'}</button>
      </div>
    </div>
  );
}
