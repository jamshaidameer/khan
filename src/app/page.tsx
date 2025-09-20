// app/page.tsx
export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          Build Amazing Apps with <span className="text-blue-600">Next.js 15</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Lightning fast, flexible, and developer-friendly.  
          Start your journey with the latest features of Next.js.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
            🚀 Get Started
          </button>
          <button className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
            📖 Documentation
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800">⚡ Fast Refresh</h3>
          <p className="mt-2 text-gray-600">Instant updates while you code without losing state.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800">🎨 Tailwind Ready</h3>
          <p className="mt-2 text-gray-600">Style your app quickly with modern utility classes.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800">🌍 App Router</h3>
          <p className="mt-2 text-gray-600">Simplified routing with layouts and server components.</p>
        </div>
      </section>
    </main>
  );
}
