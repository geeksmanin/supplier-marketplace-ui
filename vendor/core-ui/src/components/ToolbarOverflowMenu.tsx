import React, { useEffect, useRef, useState } from 'react';
import { MoreVerticalIcon } from '../icons';

export interface ToolbarOverflowMenuItem {
  key: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  badge?: string;
  disabled?: boolean;
  hidden?: boolean;
  testId?: string;
  title?: string;
}

export interface ToolbarOverflowMenuProps {
  items: ToolbarOverflowMenuItem[];
  triggerTestId?: string;
  triggerTitle?: string;
  style?: React.CSSProperties;
}

export const ToolbarOverflowMenu: React.FC<ToolbarOverflowMenuProps> = ({
  items,
  triggerTestId = 'btn-toolbar-more-actions',
  triggerTitle = 'More actions',
  style,
}) => {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleItems = items.filter((item) => !item.hidden);
  const hasActive = visibleItems.some((item) => Boolean(item.active));

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (visibleItems.length === 0) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      return;
    }
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
        setFocusedIndex(0);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      setFocusedIndex((prev) => (prev + 1) % visibleItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      setFocusedIndex((prev) => (prev <= 0 ? visibleItems.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && focusedIndex >= 0 && focusedIndex < visibleItems.length) {
      e.preventDefault();
      e.stopPropagation();
      const target = visibleItems[focusedIndex];
      if (!target.disabled) {
        setOpen(false);
        target.onClick();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', ...style }}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        data-testid={triggerTestId}
        data-has-active={hasActive ? 'true' : 'false'}
        aria-haspopup="menu"
        aria-expanded={open}
        title={triggerTitle}
        onClick={() => {
          setOpen((prev) => !prev);
          setFocusedIndex(0);
        }}
        style={{
          position: 'relative',
          height: '36px',
          width: '36px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: hasActive ? '#eef2ff' : '#ffffff',
          color: hasActive ? '#4f46e5' : '#475569',
          border: `1px solid ${hasActive ? '#c7d2fe' : '#cbd5e1'}`,
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        <MoreVerticalIcon size={16} />
        {hasActive && (
          <span
            style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#f59e0b',
              border: '1.5px solid #ffffff',
            }}
          />
        )}
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            minWidth: '240px',
            maxWidth: '300px',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.14), 0 4px 10px -4px rgba(15, 23, 42, 0.08)',
            padding: '5px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {visibleItems.map((item, idx) => {
            const isFocused = idx === focusedIndex;
            const isActive = Boolean(item.active);
            return (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                data-testid={item.testId}
                aria-pressed={item.active !== undefined ? isActive : undefined}
                disabled={item.disabled}
                title={item.title}
                onMouseEnter={() => setFocusedIndex(idx)}
                onClick={() => {
                  if (item.disabled) return;
                  setOpen(false);
                  item.onClick();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  width: '100%',
                  padding: '8px 10px',
                  border: 'none',
                  borderRadius: '7px',
                  backgroundColor: isActive
                    ? '#fef3c7'
                    : isFocused
                      ? '#f1f5f9'
                      : 'transparent',
                  color: isActive ? '#b45309' : item.disabled ? '#94a3b8' : '#1e293b',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 600 : 500,
                  textAlign: 'left',
                  cursor: item.disabled ? 'not-allowed' : 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '8px', textAlign: 'left' }}>
                  {item.icon && <span style={{ marginTop: '2px', flexShrink: 0 }}>{item.icon}</span>}
                  <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>{item.label}</span>
                    {item.description && (
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 400,
                          color: isActive ? '#92400e' : '#64748b',
                          whiteSpace: 'normal',
                          lineHeight: 1.3,
                        }}
                      >
                        {item.description}
                      </span>
                    )}
                  </span>
                </span>
                {(item.badge || isActive) && (
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      padding: '1px 6px',
                      borderRadius: '999px',
                      backgroundColor: isActive ? '#fde68a' : '#e2e8f0',
                      color: isActive ? '#92400e' : '#475569',
                    }}
                  >
                    {item.badge || 'Active'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
