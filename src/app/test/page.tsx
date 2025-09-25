export default function TestPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full text-center space-y-4">
        <h1 className="text-3xl font-semibold">Test Page</h1>
        <p className="text-muted-foreground">
          This is a simple test page to verify routing and navigation.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-black/[.08] dark:border-white/[.145] transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm h-10 px-4"
        >
          ← Back to Home
        </a>
      </div>
    </main>
  );
}