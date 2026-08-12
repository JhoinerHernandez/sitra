export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 justify-center mb-6">
          <span className="font-mono text-accent-400">▣</span>
          <span className="text-white font-semibold tracking-tight text-lg">SITRA</span>
        </div>
        <div className="bg-white rounded-card shadow-xl p-8">{children}</div>
      </div>
    </div>
  );
}
