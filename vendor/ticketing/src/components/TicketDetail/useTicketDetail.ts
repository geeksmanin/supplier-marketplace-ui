import { useEffect, useState, useCallback } from 'react';
import { ticketingClient } from '../../api/ticketingClient';
import { defaultBrandResolver } from '../../api/contactsAndBrands';
import { fetchQueryTypes } from '../../api/queryTypes';
import { fetchSupportLevels } from '../../api/supportLevels';
import type { Ticket, BrandOption, QueryType, SupportLevel } from '../../types/ticket';

export interface TicketActivity {
  id: string;
  ticket_id: string;
  actor_id: string;
  actor_name: string;
  actor_type: string;
  event_type: string;
  details: string;
  tenant_code: string;
  created_at: string;
}

export function useTicketDetail(id?: string) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [activities, setActivities] = useState<TicketActivity[]>([]);
  const [brands, setBrands] = useState<BrandOption[]>([]);
  const [queryTypes, setQueryTypes] = useState<QueryType[]>([]);
  const [supportLevels, setSupportLevels] = useState<SupportLevel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  useEffect(() => {
    const loadMaster = async () => {
      try {
        const [brandList, qList, lvls] = await Promise.all([
          defaultBrandResolver.getBrands().catch(() => []),
          fetchQueryTypes().catch(() => []),
          fetchSupportLevels().catch(() => []),
        ]);
        setBrands(brandList);
        setQueryTypes(qList);
        setSupportLevels(lvls);
      } catch (err) {
        console.error('Failed to load master metadata', err);
      }
    };
    loadMaster();
  }, []);

  const loadTicket = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const [ticketRes, activitiesRes, brandsRes, queryTypesRes] = await Promise.all([
        ticketingClient.get('/tickets/detail', { params: { id } }),
        ticketingClient.get('/tickets/detail/activities', { params: { id } }),
        defaultBrandResolver.getBrands().catch(() => []),
        fetchQueryTypes().catch(() => []),
      ]);
      setTicket(ticketRes.data?.data || null);
      setActivities(activitiesRes.data?.data || []);
      setBrands(brandsRes || []);
      setQueryTypes(queryTypesRes || []);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } }; message?: string })?.response?.data?.message ||
        (err instanceof Error ? err.message : 'Failed to load ticket');
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTicket();
  }, [loadTicket]);

  const handleAssignTicket = useCallback(
    async (_ticketId: string, payload: { newTeamId: string; newStaffId: string; reason: string }) => {
      if (!id) return;
      await ticketingClient.put(`/tickets/${id}`, {
        assigned_team_id: payload.newTeamId,
        assigned_staff_id: payload.newStaffId,
        reason: payload.reason,
      });
      await loadTicket();
    },
    [id, loadTicket]
  );

  return {
    ticket,
    activities,
    brands,
    queryTypes,
    supportLevels,
    loading,
    error,
    copied,
    handleShare,
    handleAssignTicket,
  };
}
