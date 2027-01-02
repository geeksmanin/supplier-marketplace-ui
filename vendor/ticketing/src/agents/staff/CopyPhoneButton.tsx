import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyPhoneButtonProps {
  phone: string;
  testId?: string;
}

export const CopyPhoneButton: React.FC<CopyPhoneButtonProps> = ({ phone, testId }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!phone) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(phone).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={handleCopy}
      title="Copy phone number"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '3px',
        padding: '2px 7px',
        borderRadius: '6px',
        backgroundColor: copied ? '#DCFCE7' : '#F1F5F9',
        border: copied ? '1px solid #86EFAC' : '1px solid #CBD5E1',
        color: copied ? '#15803D' : '#334155',
        fontSize: '0.7rem',
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
};

