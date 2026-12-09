import { supabase } from '@/utils/supabase/client';

export const gameService = {
  /**
   * Fetch stage content and questions
   */
  async getStageData(stageNumber: number) {
    const { data, error } = await supabase
      .from('stages')
      .select('*, stage_questions(*)')
      .eq('stage_number', stageNumber)
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Fetch items in inventory (for use in game)
   */
  async getInventory() {
    const res = await fetch('/api/student/inventory', { credentials: 'include' });
    if (!res.ok) throw new Error('Failed to fetch inventory');
    const json = await res.json();
    return Array.isArray(json.inventory) ? json.inventory : [];
  }
};
