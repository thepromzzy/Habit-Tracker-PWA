import Link from "next/link";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 to-blue-50 p-4">
      <section className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xl backdrop-blur-sm sm:p-6">
        <header className="space-y-1 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Habit Tracker</p>
          <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
          <p className="text-sm text-slate-600">Start tracking habits in under a minute.</p>
        </header>
        <SignupForm />
        <p className="text-center text-sm text-slate-700">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-700 underline underline-offset-2">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}
