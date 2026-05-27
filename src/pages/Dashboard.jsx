export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <h1 className="mb-6 text-4xl font-black">
        Dashboard
      </h1>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-zinc-400">Saldo</p>
          <h2 className="text-2xl font-bold">R$ 4.250</h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-zinc-400">Lucro</p>
          <h2 className="text-2xl font-bold text-emerald-400">
            R$ 1.840
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-zinc-400">Baú</p>
          <h2 className="text-2xl font-bold text-yellow-400">
            R$ 850
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-zinc-400">Ciclos</p>
          <h2 className="text-2xl font-bold">28</h2>
        </div>
      </div>
    </div>
  );
}