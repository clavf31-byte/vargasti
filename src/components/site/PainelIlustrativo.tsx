import vargastiLogo from "@/assets/vargasti-logo-clean.png.asset.json";

function DashboardMock() {
  return (
    <div className="relative rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#062235]/95 via-[#06151f]/95 to-[#04111d]/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7),0_0_60px_-20px_rgba(34,211,238,0.4)] backdrop-blur-xl overflow-hidden">
      {/* title bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-cyan-400/70" />
          <span className="size-2 rounded-full bg-emerald-400/70" />
          <span className="size-2 rounded-full bg-slate-500/70" />
        </div>
        <div className="text-[9px] text-slate-500">app.vargasti.com.br</div>
        <div className="flex gap-2 text-slate-500"><span>—</span><span>×</span></div>
      </div>

      <div className="grid grid-cols-[110px_1fr] min-h-[280px]">
        {/* sidebar */}
        <aside className="border-r border-white/5 p-2 space-y-1 bg-black/20">
          <div className="flex items-center gap-1.5 px-2 py-1.5">
            <img src={vargastiLogo.url} alt="" className="size-5 object-contain" />
            <span className="text-[10px] font-bold text-white">VargasTI</span>
          </div>
          {["Dashboard","Clientes","Ativos","Chamados","Ordens de Serviço","Orçamentos","Agenda","Relatórios","Configurações"].map((l, i) => (
            <div key={l} className={`px-2 py-1.5 rounded text-[9px] ${i === 0 ? "bg-cyan-500/15 text-cyan-300" : "text-slate-400"}`}>
              {l}
            </div>
          ))}
        </aside>

        {/* main */}
        <div className="p-3 space-y-3">
          {/* KPIs */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { lbl: "Clientes", val: "128", trend: "↑ 12 este mês", color: "text-cyan-300" },
              { lbl: "Ativos", val: "1.482", trend: "↑ 38 este mês", color: "text-emerald-300" },
              { lbl: "Chamados", val: "256", trend: "↓ 8% vs mês passado", color: "text-cyan-300" },
              { lbl: "Ordens de Serviço", val: "189", trend: "↑ 15 este mês", color: "text-emerald-300" },
            ].map((k) => (
              <div key={k.lbl} className="rounded-md border border-white/5 bg-white/[0.02] p-2">
                <div className="text-[8px] text-slate-400 truncate">{k.lbl}</div>
                <div className="text-sm font-bold text-white">{k.val}</div>
                <div className={`text-[7px] ${k.color}`}>{k.trend}</div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-3 gap-2">
            {/* line chart */}
            <div className="col-span-1 rounded-md border border-white/5 bg-white/[0.02] p-2">
              <div className="text-[8px] text-slate-400 mb-1">Atendimentos</div>
              <svg viewBox="0 0 100 50" className="w-full h-12">
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,40 L17,28 L33,32 L50,18 L67,22 L83,10 L100,14 L100,50 L0,50 Z" fill="url(#lg)" />
                <path d="M0,40 L17,28 L33,32 L50,18 L67,22 L83,10 L100,14" fill="none" stroke="#22d3ee" strokeWidth="1.2" />
              </svg>
            </div>
            {/* donut */}
            <div className="col-span-1 rounded-md border border-white/5 bg-white/[0.02] p-2">
              <div className="text-[8px] text-slate-400 mb-1">Status dos Chamados</div>
              <div className="relative grid place-items-center h-12">
                <svg viewBox="0 0 36 36" className="size-12 -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#1e293b" strokeWidth="4" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#22d3ee" strokeWidth="4" strokeDasharray="40 88" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="30 88" strokeDashoffset="-40" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="18 88" strokeDashoffset="-70" />
                </svg>
                <div className="absolute text-[8px] font-bold text-white">256</div>
              </div>
            </div>
            {/* activity */}
            <div className="col-span-1 rounded-md border border-white/5 bg-white/[0.02] p-2 space-y-1">
              <div className="text-[8px] text-slate-400">Atividades Recentes</div>
              {[
                "Novo chamado · agora",
                "OS #189 concluída · 2h",
                "Ativo cadastrado · 5h",
                "Orçamento enviado · 1d",
              ].map((t) => (
                <div key={t} className="text-[7px] text-slate-300 truncate">{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Imagem ilustrativa da plataforma: os números do painel são de exemplo. */
export function PainelIlustrativo() {
  return (
    <div className="relative">
      <DashboardMock />
      <p className="mt-3 text-center text-[11px] text-slate-500">
        Imagem ilustrativa da plataforma. Os números são de exemplo.
      </p>
    </div>
  );
}
