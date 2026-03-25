import React, { useState } from 'react';
interface Props { legalText: string; plainText: string; defaultMode?: 'legal' | 'plain'; }
export function PlainLanguageToggle({ legalText, plainText, defaultMode = 'plain' }: Props) {
  const [mode, setMode] = useState(defaultMode);
  return (
    <div>
      <button onClick={() => setMode(mode === 'legal' ? 'plain' : 'legal')} className="text-sm text-blue-600 underline mb-2">
        {mode === 'legal' ? '🔄 Show in plain language' : '🔄 Show legal language'}
      </button>
      <p className="text-base">{mode === 'legal' ? legalText : plainText}</p>
    </div>
  );
}
