export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Profile</h1>
        <p className="mt-3 text-slate-600">
          This is a static protected route to demonstrate middleware reuse.
        </p>
        <a href="/dashboard" className="mt-6 inline-block text-sm font-medium text-blue-700 hover:text-blue-900">
          Back to dashboard
        </a>
      </div>
    </main>
  );
}
