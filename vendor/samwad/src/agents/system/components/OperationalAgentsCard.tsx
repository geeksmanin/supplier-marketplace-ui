import React from 'react';
import { Layers } from 'lucide-react';
import { AvailableAgentMeta } from '../../registry';
import { AgentAvatar } from '../../../components/AgentAvatar';

interface OperationalAgentsCardProps {
  agentsList: AvailableAgentMeta[];
  onToggleAgent: (slug: string) => void;
}

export const OperationalAgentsCard: React.FC<OperationalAgentsCardProps> = ({
  agentsList,
  onToggleAgent,
}) => {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontSize: '0.82rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: 10,
          textTransform: 'uppercase',
        }}
      >
        <Layers size={16} color="var(--color-primary)" />
        <span>Operational Assistants in Workspace</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {agentsList.map((ag) => (
          <div
            key={ag.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 8,
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AgentAvatar size={26} icon={ag.avatarIcon} isVerified={false} />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text-primary)' }}>
                  {ag.name}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {ag.description}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleAgent(ag.slug)}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                border: 'none',
                fontSize: '0.72rem',
                fontWeight: 700,
                backgroundColor: ag.isEnabled ? 'var(--bg-success-subtle)' : 'var(--bg-muted)',
                color: ag.isEnabled ? 'var(--color-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              {ag.isEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
