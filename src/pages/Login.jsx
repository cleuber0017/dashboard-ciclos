export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
        <h1 className="mb-6 text-3xl font-black text-white">
          Dashboard Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded-xl border border-zinc-700 bg-zinc-900 p-3"
        />

        <input
          type="password"
          placeholder="Senha"
          className="mb-4 w-full rounded-xl border border-zinc-700 bg-zinc-900 p-3"
        />

        <button className="w-full rounded-xl bg-emerald-400 p-3 font-bold text-black">
          Entrar
        </button>
      </div>
    </div>
  );
}