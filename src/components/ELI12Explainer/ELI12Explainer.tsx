import React, { useState } from 'react';
interface Props { term: string; explanation: string; children: React.ReactNode; }
export function ELI12Explainer({ term, explanation, children }: Props) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline">
      <span onClick={() => setShow(!show)} className="border-b-2 border-dotted border-blue-400 cursor-pointer">{children}</span>
      {show && (
        <div className="absolute z-10 bg-blue-50 border border-blue-200 rounded-lg p-3 shadow-lg max-w-xs mt-1">
          <p className="font-bold text-sm text-blue-800">What does "{term}" mean?</p>
          <p className="text-sm mt-1">{explanation}</p>
          <button onClick={() => setShow(false)} className="text-xs text-blue-600 mt-2">Got it ✓</button>
        </div>
      )}
    </span>
  );
}
