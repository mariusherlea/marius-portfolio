import SkyScene from "@/components/SkyScene";

export default function WeatherDashboard() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="container mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-sky-400 mb-3">
                Netherlands · Gelderland
              </p>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Lienden Weather
              </h1>

              <p className="text-slate-400 mt-3">
                Live weather and astronomical conditions.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live weather
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-2 sm:p-4 shadow-2xl">
            <SkyScene />
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            Weather data provided by Open-Meteo · Astronomical calculations by SunCalc
          </p>
        </div>
      </section>
    </main>
  );
}
