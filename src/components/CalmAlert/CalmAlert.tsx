import React, { useState } from 'react';
interface Props { type: 'info' | 'warning' | 'success'; message: string; dismissable?: boolean; }
const styles = { info: 'bg-blue-50 border-blue-200 text-blue-800', warning: 'bg-amber-50 border-amber-200 text-amber-800', success: 'bg-green-50 border-green-200 text-green-800' };
const icons = { info: 'ℹ️', warning: '💡', success: '✅' };
export function CalmAlert({ type, message, dismissable = true }: Props) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className={`p-4 rounded-lg border ${styles[type]} flex items-start gap-3`}>
      <span>{icons[type]}</span>
      <p className="flex-1 text-sm">{message}</p>
      {dismissable && <button onClick={() => setVisible(false)} className="text-lg leading-none">×</button>}
    </div>
  );
}
