export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-center text-slate-50">
      <section className="max-w-2xl">
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-cyan-300 uppercase">
          Prospecting intelligence
        </p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
          Aureli Signals
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
          Detect buying signals. Prioritize the right accounts.
        </p>
        <button
          className="mt-10 rounded-full bg-cyan-300 px-6 py-3 font-medium text-slate-950 transition-colors hover:bg-cyan-200"
          type="button"
        >
          View Signals
        </button>
      </section>
    </main>
  );
}
