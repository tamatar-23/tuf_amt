import { WallCalendar } from "@/components/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4 sm:p-8 font-[family-name:var(--font-geist-sans)] selection:bg-[var(--vscode-accent)] selection:text-white">
      <div className="w-full max-w-6xl flex flex-col items-center">
        <h1 className="text-4xl font-light text-[var(--vscode-text)] mb-8 tracking-tight">Wall Calendar</h1>
        <WallCalendar />
      </div>
    </main>
  );
}
