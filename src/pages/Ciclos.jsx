export default function Ciclos() {
  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <h1 className="mb-6 text-4xl font-black">
        Operações em Ciclos
      </h1>

      <div className="rounded-2xl bg-zinc-900 p-5 overflow-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-zinc-400">
              <th>ID</th>
              <th>Depósito</th>
              <th>Saque</th>
              <th>Baú</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#001</td>
              <td>R$ 100</td>
              <td>R$ 350</td>
              <td>R$ 80</td>
              <td>Finalizado</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}