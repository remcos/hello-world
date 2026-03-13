export default function Home() {
  const env = process.env.NEXT_PUBLIC_APP_ENV ?? "development";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-black">
      <h1 className="text-5xl font-bold text-black dark:text-white">Hello World</h1>
      <p className="mt-4 text-lg text-zinc-500">
        Environment: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{env}</span>
      </p>
    </div>
  );
}
