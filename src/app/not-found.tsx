import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";

export default async function NotFound() {
  const { dict } = await getCurrentDictionary();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 px-6 py-24 text-zinc-900 dark:text-zinc-50 font-sans">
      <div className="max-w-lg w-full text-center space-y-6 p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xl">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-500/30 mx-auto">
          <span className="text-3xl font-extrabold font-mono text-cyan-600 dark:text-cyan-400">
            404
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {dict.error.notFound}
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {dict.error.notFoundDescription}
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-md transition-all"
          >
            <i className="fas fa-home text-xs" aria-hidden="true" />
            <span>{dict.error.goHome}</span>
          </Link>
          <Link
            href="/cv"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <i className="fas fa-file-lines text-xs" aria-hidden="true" />
            <span>{dict.nav.cv || "CV"}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
