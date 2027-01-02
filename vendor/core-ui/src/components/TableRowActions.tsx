import React, { useEffect, useRef, useState } from 'react';
import { ViewIcon, EditIcon, DeleteIcon } from './ActionIcons';
import { MoreVerticalIcon } from '../icons';

export interface TableRowActionItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (e: React.MouseEvent) => void;
  disabled?: boolean;
  hidden?: boolean;
  danger?: boolean;
  title?: string;
  testId?: string;
}

export interface TableRowActionsProps {
  onView?: (e: React.MouseEvent) => void;
  onEdit?: (e: React.MouseEvent) => void;
  onDelete?: (e: React.MouseEvent) => void;
  viewTitle?: string;
  editTitle?: string;
  deleteTitle?: string;
  viewDisabled?: boolean;
  editDisabled?: boolean;
  deleteDisabled?: boolean;
  size?: 'sm' | 'md';
  extraItems?: TableRowActionItem[];
  customActions?: React.ReactNode;
  triggerTestId?: string;
  triggerTitle?: string;
  style?: React.CSSProperties;
}

export const TableRowActions: React.FC<TableRowActionsProps> = ({
  onView,
  onEdit,
  onDelete,
  viewTitle = 'View Details',
  editTitle = 'Edit Record',
  deleteTitle = 'Delete Record',
  viewDisabled = false,
  editDisabled = false,
  deleteDisabled = false,
  size = 'sm',
  extraItems = [],
  customActions,
  triggerTestId = 'btn-row-actions',
  triggerTitle = 'Row Actions',
  style,
}) => {
  const [open, setOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const iconSize = size === 'sm' ? 14 : 16;

  const builtInItems: TableRowActionItem[] = [];
  if (onView) {
    builtInItems.push({
      key: 'view',
      label: viewTitle,
      icon: <ViewIcon width={iconSize} height={iconSize} />,
      onClick: onView,
      disabled: viewDisabled,
      title: viewTitle,
      testId: 'row-action-view',
    });
  }
  if (onEdit) {
    builtInItems.push({
      key: 'edit',
      label: editTitle,
      icon: <EditIcon width={iconSize} height={iconSize} />,
      onClick: onEdit,
      disabled: editDisabled,
      title: editTitle,
      testId: 'row-action-edit',
    });
  }
  for (const item of extraItems) {
    if (!item.hidden) {
      builtInItems.push(item);
    }
  }
  if (onDelete) {
    builtInItems.push({
      key: 'delete',
      label: deleteTitle,
      icon: <DeleteIcon width={iconSize} height={iconSize} />,
      onClick: onDelete,
      disabled: deleteDisabled,
      danger: true,
      title: deleteTitle,
      testId: 'row-action-delete',
    });
  }

  useEffect(() => {
    if (!open) return;

    const el = containerRef.current;
    const td = el?.closest('td');
    const tr = el?.closest('tr');
    const prevTdZ = td ? td.style.zIndex : '';
    const prevTrZ = tr ? tr.style.zIndex : '';
    if (td) td.style.zIndex = '1000';
    if (tr) tr.style.zIndex = '1000';

    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => {
      if (td) td.style.zIndex = prevTdZ;
      if (tr) tr.style.zIndex = prevTrZ;
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [open]);

  if (builtInItems.length === 0 && !customActions) {
    return null;
  }

  const toggleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setOpenUpwards(rect.bottom + 200 > window.innerHeight);
      setFocusedIndex(0);
    }
    setOpen((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
      return;
    }
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          setOpenUpwards(rect.bottom + 200 > window.innerHeight);
        }
        setOpen(true);
        setFocusedIndex(0);
      }
      return;
    }
    if (builtInItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      setFocusedIndex((prev) => (prev + 1) % builtInItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      setFocusedIndex((prev) => (prev <= 0 ? builtInItems.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && focusedIndex >= 0 && focusedIndex < builtInItems.length) {
      e.preventDefault();
      e.stopPropagation();
      const target = builtInItems[focusedIndex];
      if (!target.disabled) {
        setOpen(false);
        target.onClick(e as unknown as React.MouseEvent);
      }
    }
  };

  const btnSize = size === 'sm' ? 28 : 32;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        data-testid={triggerTestId}
        aria-haspopup="menu"
        aria-expanded={open}
        title={triggerTitle}
        onClick={toggleOpen}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${btnSize}px`,
          height: `${btnSize}px`,
          padding: 0,
          borderRadius: '6px',
          border: open ? '1px solid #94a3b8' : '1px solid #e2e8f0',
          backgroundColor: open ? '#f1f5f9' : '#ffffff',
          color: open ? '#0f172a' : '#475569',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      >
        <MoreVerticalIcon size={size === 'sm' ? 15 : 17} />
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            right: 0,
            ...(openUpwards ? { bottom: 'calc(100% + 4px)' } : { top: 'calc(100% + 4px)' }),
            minWidth: '168px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
            padding: '4px',
            zIndex: 1001,
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            textAlign: 'left',
          }}
        >
          {builtInItems.map((item, idx) => {
            const isFocused = idx === focusedIndex;
            const isDanger = Boolean(item.danger);
            return (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                data-testid={item.testId}
                title={item.title || item.label}
                disabled={item.disabled}
                onClick={(e) => {
                  e.stopPropagation();
                  if (item.disabled) return;
                  setOpen(false);
                  item.onClick(e);
                }}
                onMouseEnter={() => setFocusedIndex(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '7px 10px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: isFocused ? (isDanger ? '#fef2f2' : '#f1f5f9') : 'transparent',
                  color: item.disabled ? '#94a3b8' : isDanger ? '#dc2626' : '#334155',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  cursor: item.disabled ? 'not-allowed' : 'pointer',
                  opacity: item.disabled ? 0.5 : 1,
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.icon && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
          {customActions && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                borderTop: builtInItems.length > 0 ? '1px solid #f1f5f9' : 'none',
                marginTop: builtInItems.length > 0 ? '2px' : 0,
                paddingTop: builtInItems.length > 0 ? '4px' : 0,
              }}
            >
              {customActions}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
