import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Upload, Wallet, ArrowDownCircle, ArrowUpCircle, RefreshCcw, Vault, Image as ImageIcon, Search, Download, Trash2 } from "lucide-react";
const Card = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const Button = ({ children, className = "", ...props }) => (
  <button className={className} {...props}>
    {children}
  </button>
);

const money = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value || 0));

export default function DashboardOperacoesCiclos() {
  const [cycles, setCycles] = useState([
    {
      id: 1,
      data: "2026-05-14",
      deposito: 100,
      redeposito: 50,
      saque: 280,
      bau: 80,
      status: "Finalizado",
      observacao: "Ciclo com saque validado e lucro separado no baú.",
      prints: [],
    },
    {
      id: 2,
      data: "2026-05-13",
      deposito: 150,
      redeposito: 0,
      saque: 230,
      bau: 40,
      status: "Finalizado",
      observacao: "Operação conservadora.",
      prints: [],
    },
  ]);

  const [form, setForm] = useState({
    data: new Date().toISOString().slice(0, 10),
    deposito: "",
    redeposito: "",
    saque: "",
    bau: "",
    status: "Ativo",
    observacao: "",
    prints: [],
  });

  const [search, setSearch] = useState("");

  const totals = useMemo(() => {
    const deposito = cycles.reduce((sum, item) => sum + Number(item.deposito || 0), 0);
    const redeposito = cycles.reduce((sum, item) => sum + Number(item.redeposito || 0), 0);
    const saque = cycles.reduce((sum, item) => sum + Number(item.saque || 0), 0);
    const bau = cycles.reduce((sum, item) => sum + Number(item.bau || 0), 0);
    const lucro = saque + bau - deposito - redeposito;
    const saldoOperacional = saque - bau;
    return { deposito, redeposito, saque, bau, lucro, saldoOperacional };
  }, [cycles]);

  const filteredCycles = cycles.filter((item) => {
    const text = `${item.id} ${item.data} ${item.status} ${item.observacao}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePrintUpload = (event) => {
    const files = Array.from(event.target.files || []);
    const mappedFiles = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setForm((prev) => ({ ...prev, prints: [...prev.prints, ...mappedFiles] }));
  };

  const addCycle = () => {
    if (!form.deposito && !form.saque && !form.redeposito && !form.bau) return;

    const newCycle = {
      id: cycles.length ? Math.max(...cycles.map((item) => item.id)) + 1 : 1,
      data: form.data,
      deposito: Number(form.deposito || 0),
      redeposito: Number(form.redeposito || 0),
      saque: Number(form.saque || 0),
      bau: Number(form.bau || 0),
      status: form.status,
      observacao: form.observacao,
      prints: form.prints,
    };

    setCycles((prev) => [newCycle, ...prev]);
    setForm({
      data: new Date().toISOString().slice(0, 10),
      deposito: "",
      redeposito: "",
      saque: "",
      bau: "",
      status: "Ativo",
      observacao: "",
      prints: [],
    });
  };

  const deleteCycle = (id) => {
    setCycles((prev) => prev.filter((item) => item.id !== id));
  };

  const StatCard = ({ title, value, icon: Icon, helper }) => (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className="rounded-2xl border border-emerald-500/20 bg-zinc-950/80 shadow-xl shadow-emerald-950/20 backdrop-blur">
        <CardContent className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">{title}</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{value}</h3>
              <p className="mt-1 text-xs text-zinc-500">{helper}</p>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300">
              <Icon size={24} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-black p-4 text-white md:p-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.20),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(234,179,8,0.12),transparent_30%)]" />

      <main className="relative mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-zinc-950/70 p-5 shadow-2xl backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-emerald-300">Painel operacional</p>
            <h1 className="mt-2 text-3xl font-black md:text-5xl">Dashboard de Ciclos</h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Controle depósitos, saques, re-depósitos, baús e prints das operações em um painel online moderno.
            </p>
          </div>
          <Button className="rounded-2xl bg-emerald-400 px-5 py-6 font-bold text-black hover:bg-emerald-300">
            <Download className="mr-2" size={18} /> Exportar relatório
          </Button>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          <StatCard title="Total depositado" value={money(totals.deposito)} icon={ArrowDownCircle} helper="Entradas iniciais" />
          <StatCard title="Re-depósito" value={money(totals.redeposito)} icon={RefreshCcw} helper="Novas entradas" />
          <StatCard title="Total sacado" value={money(totals.saque)} icon={ArrowUpCircle} helper="Saídas registradas" />
          <StatCard title="Baú" value={money(totals.bau)} icon={Vault} helper="Lucro reservado" />
          <StatCard title="Lucro líquido" value={money(totals.lucro)} icon={Wallet} helper="Saque + baú - entradas" />
          <StatCard title="Ciclos" value={cycles.length} icon={ImageIcon} helper="Operações salvas" />
        </section>

        <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <Card className="rounded-3xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur">
            <CardContent className="space-y-4 p-5">
              <div>
                <h2 className="text-xl font-bold">Adicionar ciclo</h2>
                <p className="text-sm text-zinc-400">Registre cada operação com valores e prints.</p>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Data</span>
                  <input type="date" value={form.data} onChange={(e) => handleChange("data", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Depósito</span>
                  <input type="number" placeholder="R$ 0,00" value={form.deposito} onChange={(e) => handleChange("deposito", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Re-depósito</span>
                  <input type="number" placeholder="R$ 0,00" value={form.redeposito} onChange={(e) => handleChange("redeposito", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Saque</span>
                  <input type="number" placeholder="R$ 0,00" value={form.saque} onChange={(e) => handleChange("saque", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Baú</span>
                  <input type="number" placeholder="R$ 0,00" value={form.bau} onChange={(e) => handleChange("bau", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-zinc-400">Status</span>
                  <select value={form.status} onChange={(e) => handleChange("status", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400">
                    <option>Ativo</option>
                    <option>Finalizado</option>
                    <option>Pendente</option>
                    <option>Cancelado</option>
                  </select>
                </label>
              </div>

              <label className="space-y-1 block">
                <span className="text-xs text-zinc-400">Observação</span>
                <textarea value={form.observacao} onChange={(e) => handleChange("observacao", e.target.value)} placeholder="Ex: saque aprovado, baú atualizado, comprovante anexado..." className="min-h-24 w-full rounded-2xl border border-white/10 bg-black/60 p-3 outline-none focus:border-emerald-400" />
              </label>

              <div className="rounded-3xl border border-dashed border-emerald-400/30 bg-emerald-400/5 p-4">
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 text-center">
                  <Upload className="text-emerald-300" />
                  <span className="font-semibold">Adicionar print</span>
                  <span className="text-xs text-zinc-400">Comprovantes, prints da plataforma ou resultados.</span>
                  <input type="file" multiple accept="image/*" onChange={handlePrintUpload} className="hidden" />
                </label>

                {form.prints.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {form.prints.map((file, index) => (
                      <img key={`${file.name}-${index}`} src={file.url} alt={file.name} className="h-20 w-full rounded-xl object-cover" />
                    ))}
                  </div>
                )}
              </div>

              <Button onClick={addCycle} className="w-full rounded-2xl bg-emerald-400 py-6 font-black text-black hover:bg-emerald-300">
                <Plus className="mr-2" size={18} /> Salvar ciclo
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur">
            <CardContent className="p-5">
              <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-bold">Histórico de ciclos</h2>
                  <p className="text-sm text-zinc-400">Todos os registros ficam listados aqui.</p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/60 px-3 py-2">
                  <Search size={18} className="text-zinc-500" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar ciclo..." className="bg-transparent text-sm outline-none" />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left text-sm">
                    <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                      <tr>
                        <th className="p-4">Ciclo</th>
                        <th className="p-4">Data</th>
                        <th className="p-4">Depósito</th>
                        <th className="p-4">Re-depósito</th>
                        <th className="p-4">Saque</th>
                        <th className="p-4">Baú</th>
                        <th className="p-4">Lucro</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Prints</th>
                        <th className="p-4">Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCycles.map((item) => {
                        const lucro = Number(item.saque || 0) + Number(item.bau || 0) - Number(item.deposito || 0) - Number(item.redeposito || 0);
                        return (
                          <tr key={item.id} className="border-t border-white/10 hover:bg-white/[0.03]">
                            <td className="p-4 font-bold text-emerald-300">#{String(item.id).padStart(3, "0")}</td>
                            <td className="p-4 text-zinc-300">{item.data}</td>
                            <td className="p-4">{money(item.deposito)}</td>
                            <td className="p-4">{money(item.redeposito)}</td>
                            <td className="p-4">{money(item.saque)}</td>
                            <td className="p-4 text-yellow-300">{money(item.bau)}</td>
                            <td className={`p-4 font-bold ${lucro >= 0 ? "text-emerald-300" : "text-red-300"}`}>{money(lucro)}</td>
                            <td className="p-4">
                              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">{item.status}</span>
                            </td>
                            <td className="p-4">{item.prints?.length || 0}</td>
                            <td className="p-4">
                              <button onClick={() => deleteCycle(item.id)} className="rounded-xl border border-red-400/20 bg-red-400/10 p-2 text-red-300 hover:bg-red-400/20">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
