import ETLFlowAnimated from "../components/ETLFlowAnimated";

export default function Workflow() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg md:text-2xl font-semibold tracking-tight text-white">
            ✈️ ETL Workflow
          </h1>

          <nav className="hidden md:flex items-center gap-8 text-slate-300 text-sm font-medium">
            <a href="/" className="hover:text-sky-400 transition-colors">Home</a>
            <a href="/workflow" className="hover:text-sky-400 transition-colors">Workflow</a>
            <a href="/dashboard" className="hover:text-sky-400 transition-colors">Dashboard</a>
          </nav>
        </div>
      </header>

      {/* WORKFLOW ANIMATION */}
      <section className="py-10">
        <ETLFlowAnimated />
      </section>
    </div>
  );
}
