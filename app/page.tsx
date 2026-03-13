export default function Home() {
  const env = process.env.NEXT_PUBLIC_APP_ENV ?? "development";

  const isTest = env === "test";
  const badgeColor = isTest
    ? "bg-yellow-100 text-yellow-800"
    : "bg-green-100 text-green-800";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-white dark:bg-black px-4">
      <h1 className="text-6xl font-bold tracking-tight text-black dark:text-white">
        Hello World
      </h1>

      <span className={`rounded-full px-4 py-1 text-sm font-semibold ${badgeColor}`}>
        {env.toUpperCase()}
      </span>

      <p className="max-w-md text-center text-zinc-500 dark:text-zinc-400">
        This is a simple Next.js app deployed on Vercel. Push to any branch to
        trigger a test deployment, or merge to <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800 dark:text-zinc-200">main</code> to go live.
      </p>

      <div className="grid grid-cols-2 gap-4 text-center text-sm">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-6 py-4">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">Framework</p>
          <p className="text-zinc-500">Next.js 16</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-6 py-4">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">Platform</p>
          <p className="text-zinc-500">Vercel</p>
        </div>
      </div>
    </div>
  );
}
