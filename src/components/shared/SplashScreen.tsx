export function SplashScreen() {
  return (
    <main
      data-testid="splash-screen"
      className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 to-blue-50 p-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white/90 px-8 py-10 text-center shadow-lg backdrop-blur-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">PWA</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Habit Tracker</h1>
        <p className="mt-2 text-sm text-slate-600">Loading your progress...</p>
      </div>
    </main>
  );
}
