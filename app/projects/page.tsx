export const metadata = { title: "Projects" };

type Mission = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
};

const missions: Mission[] = [
  {
    id: "01",
    title: "Hazard-Aware Terrain Mapping",
    summary:
      "Image + DEM fusion to classify terrain safety and guide risk-aware planning.",
    tags: ["ROS 2", "Gazebo", "PyTorch", "DEM"],
    href: "/projects/hazard-aware-terrain-mapping",
  },
  // Add more missions here later…
];

function MissionCard({ m }: { m: Mission }) {
  return (
    <div className="rounded border border-zinc-700/60 bg-black/40 p-4 transition-transform hover:scale-[1.01] hover:shadow-[0_0_16px_rgba(255,255,255,0.08)]">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          <span className="text-zinc-400 mr-2">Mission {m.id} —</span>
          {m.title}
        </h2>
        <a
          className="rounded border border-zinc-500/60 px-3 py-1 text-sm hover:bg-zinc-100 hover:text-black"
          href={m.href}
        >
          LAUNCH
        </a>
      </div>
      <p className="mt-2 text-sm text-zinc-300">{m.summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {m.tags.map((t) => (
          <span
            key={t}
            className="rounded border border-zinc-600/60 bg-black/30 px-2 py-0.5 text-[11px] text-zinc-300"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl p-6 text-zinc-100">
      <div className="mb-4 font-mono text-[11px] text-emerald-400 tracking-wide">
        SELECT MISSION (↑/↓ to navigate · Enter to launch)
      </div>

      <h1 className="mb-6 text-2xl font-bold">Projects</h1>

      <div className="space-y-4">
        {missions.map((m) => (
          <MissionCard key={m.id} m={m} />
        ))}
      </div>
    </main>
  );
}
