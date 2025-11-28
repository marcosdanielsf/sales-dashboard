import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const createStub = () => ({
  from: () => ({
    select: () => ({
      single: async () => ({ data: null, error: null }),
    }),
  }),
});

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : (createStub() as any);

// Types baseados no schema SQL
export interface KPIMetrics {
  total_leads: number;
  leads_today: number;
  leads_7d: number;
  leads_30d: number;
  leads_month: number;
  active_leads: number;
  total_won: number;
  total_lost: number;
  conversion_rate: number;
  conversion_rate_month: number;
  total_revenue: number;
  revenue_today: number;
  revenue_month: number;
  avg_ticket: number;
  avg_ticket_month: number;
  avg_days_to_contact: number;
  avg_days_to_qualify: number;
  avg_days_to_close: number;
  avg_days_in_funnel_active: number;
  stage_lead: number;
  stage_contact: number;
  stage_qualified: number;
  stage_proposal: number;
  stage_negotiation: number;
  stage_won: number;
  stage_lost: number;
}

export interface FunnelMetric {
  id: string;
  stage_name: string;
  stage_code: string;
  stage_order: number;
  color: string;
  count: number;
  total_estimated_value: number;
  total_won_value: number;
  percentage: number;
  conversion_to_next: number;
}

export interface UserRanking {
  id: string;
  user_name: string;
  email: string;
  role: string;
  team: string;
  status: string;
  total_leads: number;
  active_leads: number;
  total_won: number;
  total_lost: number;
  total_revenue: number;
  avg_ticket: number;
  conversion_rate: number;
  avg_days_to_close: number;
  avg_days_to_contact: number;
  leads_this_month: number;
  won_this_month: number;
  revenue_this_month: number;
}

export interface ClientRanking {
  id: string;
  client_name: string;
  industry: string;
  tier: string;
  status: string;
  total_leads: number;
  active_leads: number;
  total_won: number;
  total_lost: number;
  total_revenue: number;
  avg_ticket: number;
  conversion_rate: number;
  avg_days_to_close: number;
  total_investment: number;
  roi_percentage: number;
  leads_this_month: number;
  revenue_this_month: number;
}

export interface EvolutionDaily {
  date: string;
  day_name: string;
  is_weekend: boolean;
  leads_created: number;
  estimated_value: number;
  leads_contacted: number;
  leads_won: number;
  revenue: number;
  leads_lost: number;
}

export interface SourcePerformance {
  id: string;
  source_name: string;
  source_type: string;
  cost_per_lead: number;
  total_leads: number;
  total_won: number;
  total_revenue: number;
  conversion_rate: number;
  total_cost: number;
  roi_percentage: number;
  leads_this_month: number;
}
