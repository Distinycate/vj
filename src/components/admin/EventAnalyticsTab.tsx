import { useState, useEffect } from 'react';
import { Sparkles, Users, Play, Pause, Wrench, Trophy, X, Gift } from 'lucide-react';
import { adjustStudentCoins, adjustStudentTickets } from '@/utils/cardBattle';
import RemedialEventManager from './RemedialEventManager';

export default function EventAnalyticsTab({ teacher }: { teacher: any }) {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupBusy, setSetupBusy] = useState(false);
  const [error, setError] = useState('');
  
  // End Event Modal State
  const [endEventModal, setEndEventModal] = useState<any>(null);
  const [topPlayers, setTopPlayers] = useState<any[]>([]);
  const [rewardCoins, setRewardCoins] = useState(1000);
  const [rewardTickets, setRewardTickets] = useState(5);
  const [rewarding, setRewarding] = useState(false);

  const loadEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/events', { credentials: 'include' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        setError(`โหลดกิจกรรมไม่สำเร็จ: ${json.error || res.status}`);
      } else {
        setEvents(json.events || []);
      }
    } catch (e: any) {
      setError(`โหลดกิจกรรมไม่สำเร็จ: ${e?.message || 'network error'}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const openEndEventModal = async (event: any) => {
    setEndEventModal(event);
    setTopPlayers([]);
    try {
      const res = await fetch(`/api/admin/events?topPlayersForEventId=${encodeURIComponent(event.id)}`, {
        credentials: 'include',
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setTopPlayers(json.topPlayers || []);
      }
    } catch {
      setTopPlayers([]);
    }
  };

  const confirmEndEvent = async () => {
    if (!endEventModal || rewarding || !teacher) return;
    setRewarding(true);
    try {
      // Give rewards
      for (const player of topPlayers) {
        if (rewardCoins > 0) {
          await adjustStudentCoins(teacher.id, player.user_id, rewardCoins, `ชนะกิจกรรม ${endEventModal.title}`, 'POSITIVE_BEHAVIOR');
        }
        if (rewardTickets > 0) {
          await adjustStudentTickets(teacher.id, player.user_id, rewardTickets, `ชนะกิจกรรม ${endEventModal.title}`, 'POSITIVE_BEHAVIOR');
        }
      }
      
      // Update status via authenticated Admin API
      const res = await fetch('/api/admin/events', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: endEventModal.id, status: 'completed' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'ไม่สามารถปิดกิจกรรมได้');
      }
      
      setEndEventModal(null);
      await loadEvents();
    } catch (e: any) {
      setError(`เกิดข้อผิดพลาดในการจบกิจกรรม: ${e.message}`);
    } finally {
      setRewarding(false);
    }
  };

  const toggleEventStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'upcoming' : 'active';
    const res = await fetch('/api/admin/events', {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventId: id, status: newStatus }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) {
      setError(`เปลี่ยนสถานะไม่สำเร็จ: ${json.error || res.status}`);
      return;
    }
    loadEvents();
  };

  const setupVerbMaster = async () => {
    setSetupBusy(true);
    setError('');
    const { actionSetupVerbMasterEvent } = await import('@/app/events/verb-master/actions');
    const result = await actionSetupVerbMasterEvent();
    if (result.success) {
      await loadEvents();
    } else {
      setError(`สร้างหรือซ่อมกิจกรรมไม่สำเร็จ: ${result.error}`);
    }
    setSetupBusy(false);
  };

  if (loading) return <div className="text-white text-center py-10">กำลังโหลดข้อมูล Event...</div>;

  return (
    <div className="space-y-8">
      {/* 1. Remedial Event Run Management Module (Active Spec) */}
      <RemedialEventManager teacher={teacher} />

    </div>
  );
}
