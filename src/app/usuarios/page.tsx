'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  fetchAllLeads, 
  calculateFunnelMetrics, 
  calculatePercentages,
  groupByUsuario,
  type DashLead,
  type FunnelMetrics
} from '@/lib/queries';

interface UserRow {
  user: string;
  leads_total: number;
  leads_traf: number;
  leads_bpo: number;
  qualif_total: number;
  agend_total: number;
  calls_total: number;
  ganhos_total: number;
  noshow_total: number;
  perdido_total: number;
  taxa_conv: string;
}

export default function UsuariosPage() {
  const [metrics, setMetrics] = useState<FunnelMetrics | null>(null);
  const [percentages, setPercentages] = useState<ReturnType<typeof calculatePercentages> | null>(null);
  const [userData, setUserData] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const leads = await fetchAllLeads();
      
      if (leads.length === 0) {
        setError('Nenhum lead encontrado');
        setLoading(false);
        return;
      }
      
      // Métricas gerais
      const funnelMetrics = calculateFunnelMetrics(leads);
      const pcts = calculatePercentages(funnelMetrics);
      setMetrics(funnelMetrics);
      setPercentages(pcts);
      
      // Agrupar por usuário
      const byUser = groupByUsuario(leads);
      const userRows: UserRow[] = [];
      
      byUser.forEach((userLeads, userName) => {
        const userMetrics = calculateFunnelMetrics(userLeads);
        const userPcts = calculatePercentages(userMetrics);
        
        userRows.push({
          user: userName,
          leads_total: userMetrics.leads_total,
          leads_traf: userMetrics.leads_traf,
          leads_bpo: userMetrics.leads_otb,
          qualif_total: userMetrics.leads_qualif_total,
          agend_total: userMetrics.leads_agend_total,
          calls_total: userMetrics.calls_total,
          ganhos_total: userMetrics.leads_venda_total,
          noshow_total: userMetrics.noshow_total,
          perdido_total: userMetrics.perdido_total,
          taxa_conv: userPcts.taxa_conv_total,
        });
      });
      
      // Ordenar por leads (maior para menor)
      userRows.sort((a, b) => b.leads_total - a.leads_total);
      setUserData(userRows);
      
    } catch (err) {
      console.error('Erro:', err);
      setError('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <div className="text-cyan-400 text-xl">Carregando dados...</div>
      </div>
    );
  }

  if (error || !metrics || !percentages) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="text-red-400 text-xl mb-4">{error || 'Sem dados'}</div>
          <button onClick={loadData} className="bg-blue-600 text-white px-4 py-2 rounded">
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <main className="flex-1 ml-[230px] overflow-y-auto p-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-light"><span className="text-white">Overview</span> <span className="text-cyan-400">Usuários</span></h1>
            <button onClick={loadData} className="bg-blue-600/20 border border-blue-500 text-blue-400 px-4 py-2 rounded-lg text-sm hover:bg-blue-600/30">
              🔄 Atualizar
            </button>
          </div>

          {/* FUNIL */}
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <div className="grid grid-cols-[100px_repeat(16,1fr)] gap-1 text-center text-xs text-gray-400 mb-3">
              <div></div><div>Prospec</div><div>Lead</div><div>%</div><div>Qualif</div><div>%</div><div>Agend</div><div>%</div><div>NoShow</div><div>%</div><div>Calls</div><div>%</div><div>Ganho</div><div>%</div><div>Perdido</div><div>Tx Conv</div>
            </div>
            {/* TRÁFEGO */}
            <div className="grid grid-cols-[100px_repeat(16,1fr)] gap-1 items-center mb-2">
              <div className="flex items-center gap-1"><span className="text-cyan-400 font-semibold text-sm">TRÁFEGO</span><span className="text-gray-500">▶</span></div>
              <div className="text-center text-gray-500">—</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_traf.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_leads_qualif_traf}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_qualif_traf.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_qualif_agend_traf}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_agend_traf}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_agend_calls_traf}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_noshow_traf}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_noshow_traf}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.calls_traf}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_calls_venda_traf}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_venda_traf}</div>
              <div className="text-center text-gray-300 text-sm">—</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_desqualif_traf}</div>
              <div className={`rounded px-2 py-1 text-center font-bold text-sm ${parseFloat(percentages.taxa_conv_traf) >= 5 ? 'bg-green-500/20 border border-green-500 text-green-400' : 'bg-red-500/20 border border-red-500 text-red-400'}`}>{percentages.taxa_conv_traf}%</div>
            </div>
            {/* BPO */}
            <div className="grid grid-cols-[100px_repeat(16,1fr)] gap-1 items-center mb-2">
              <div className="flex items-center gap-1"><span className="text-cyan-400 font-semibold text-sm">BPO</span><span className="text-gray-500">▶</span></div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.prospec_otb.toLocaleString('pt-BR')}</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_otb.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_leads_qualif_otb}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_qualif_otb.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_qualif_agend_otb}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_agend_otb}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_agend_calls_otb}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_noshow_otb}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_noshow_otb}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.calls_otb}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_calls_venda_otb}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_venda_otb}</div>
              <div className="text-center text-gray-300 text-sm">—</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_desqualif_otb}</div>
              <div className={`rounded px-2 py-1 text-center font-bold text-sm ${parseFloat(percentages.taxa_conv_otb) >= 5 ? 'bg-green-500/20 border border-green-500 text-green-400' : 'bg-red-500/20 border border-red-500 text-red-400'}`}>{percentages.taxa_conv_otb}%</div>
            </div>
            {/* TOTAL */}
            <div className="grid grid-cols-[100px_repeat(16,1fr)] gap-1 items-center border-t border-slate-700 pt-2">
              <div className="flex items-center gap-1"><span className="text-green-400 font-semibold text-sm">TOTAL</span><span className="text-gray-500">▶</span></div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.prospec_otb.toLocaleString('pt-BR')}</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_total.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_leads_qualif_total}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_qualif_total.toLocaleString('pt-BR')}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_qualif_agend_total}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_agend_total}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_agend_calls_total}%</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.noshow_total}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_noshow_total}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.calls_total}</div>
              <div className="text-center text-gray-300 text-sm">{percentages.pct_calls_venda_total}%</div>
              <div className="bg-blue-600 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.leads_venda_total}</div>
              <div className="text-center text-gray-300 text-sm">—</div>
              <div className="bg-orange-500 rounded px-2 py-1 text-center text-white font-bold text-sm">{metrics.perdido_total.toLocaleString('pt-BR')}</div>
              <div className={`rounded px-2 py-1 text-center font-bold text-sm ${parseFloat(percentages.taxa_conv_total) >= 5 ? 'bg-green-500/20 border border-green-500 text-green-400' : 'bg-red-500/20 border border-red-500 text-red-400'}`}>{percentages.taxa_conv_total}%</div>
            </div>
          </div>

          {/* TABELA DE USUÁRIOS */}
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
            <h3 className="text-gray-300 text-sm font-semibold mb-4">Métricas por Usuário</h3>
            <div className="overflow-x-auto">
              <table className="text-sm whitespace-nowrap w-full">
                <thead>
                  <tr className="text-gray-400 border-b border-slate-700">
                    <th className="text-left py-2 px-3 sticky left-0 bg-slate-900 z-10">Usuário</th>
                    <th className="text-right py-2 px-3">Leads TRAF</th>
                    <th className="text-right py-2 px-3">Leads BPO</th>
                    <th className="text-right py-2 px-3">Total</th>
                    <th className="text-right py-2 px-3">Qualif</th>
                    <th className="text-right py-2 px-3">Agend</th>
                    <th className="text-right py-2 px-3">NoShow</th>
                    <th className="text-right py-2 px-3">Calls</th>
                    <th className="text-right py-2 px-3">Ganhos</th>
                    <th className="text-right py-2 px-3">Perdidos</th>
                    <th className="text-right py-2 px-3">Tx Conv</th>
                  </tr>
                </thead>
                <tbody>
                  {userData.map((row, i) => (
                    <tr key={i} className="text-white border-b border-slate-800 hover:bg-slate-800/30">
                      <td className="py-2 px-3 text-cyan-400 sticky left-0 bg-slate-900 font-medium">{row.user}</td>
                      <td className="py-2 px-3 text-right text-green-400">{row.leads_traf}</td>
                      <td className="py-2 px-3 text-right text-orange-400">{row.leads_bpo}</td>
                      <td className="py-2 px-3 text-right font-bold">{row.leads_total}</td>
                      <td className="py-2 px-3 text-right">{row.qualif_total}</td>
                      <td className="py-2 px-3 text-right">{row.agend_total}</td>
                      <td className="py-2 px-3 text-right text-red-400">{row.noshow_total}</td>
                      <td className="py-2 px-3 text-right">{row.calls_total}</td>
                      <td className="py-2 px-3 text-right text-green-400">{row.ganhos_total}</td>
                      <td className="py-2 px-3 text-right text-red-400">{row.perdido_total}</td>
                      <td className="py-2 px-3 text-right">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${parseFloat(row.taxa_conv) >= 5 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {row.taxa_conv}%
                        </span>
                      </td>
                    </tr>
                  ))}
                  {userData.length === 0 && (
                    <tr><td colSpan={11} className="py-8 text-center text-gray-500">Nenhum usuário encontrado</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
