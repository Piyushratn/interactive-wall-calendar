import WallCalendar from "@/components/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <WallCalendar />
      </div>
    </main>
  );
}