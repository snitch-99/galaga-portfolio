import { TypeLine } from "@/components/TypeLine";

export const metadata = { title: "Experience" };

function Entry({
  org,
  role,
  dates,
  location,
  bullets,
}: {
  org: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
}) {
  return (
    <section className="mb-8 rounded border border-zinc-700/60 bg-black/30 p-4">
      <h2 className="text-lg font-semibold">{org}</h2>
      <p className="text-sm text-zinc-300">
        {role} • {location} • {dates}
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-zinc-200">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </section>
  );
}

export default function ExperiencePage() {
  const bootText = "INIT SYSTEM… OK ▸ LOADING EXPERIENCE… OK";

  return (
    <main className="mx-auto max-w-3xl p-6 text-zinc-100">
      <TypeLine text={bootText} />

      <h1 className="mt-6 mb-6 text-2xl font-bold drop-shadow-[0_0_6px_rgba(255,255,255,0.25)]">
        Experience
      </h1>

      <Entry
        org="Dreams Lab, Arizona State University"
        role="Graduate Research Volunteer"
        location="Tempe, AZ"
        dates="May 2025 – Present"
        bullets={[
          "Built multi-robot autonomy stack in ROS 2; ran batch Gazebo experiments for planner/sampling evaluation.",
          "Designed & tuned low-level rover controllers (velocity/yaw; PID/impedance concepts), calibrated odom/IMU.",
          "Developed GPR modeling baselines and integrated predictions into planner for adaptive sampling.",
          "Set up sim-to-real steps: PX4 SITL, MAVROS, teleop, data capture; collaborating on hazard-aware exploration manuscript.",
        ]}
      />

      <Entry
        org="Celliber Technologies (an Octasic Company)"
        role="Embedded Software Developer"
        location="Bengaluru, India"
        dates="Jan 2022 – Jul 2024"
        bullets={[
          "Implemented real-time DSP firmware for UMTS frame sync (~95% accuracy) with robust error handling.",
          "Built RF characterization/calibration pipelines (sweeps, gain/phase), cutting manual tuning by ~80%.",
          "Optimized C/C++ signal-processing (AVX/AVX2, multithreading) to improve throughput ~25%; tooling for deterministic playback/logging.",
        ]}
      />

      <Entry
        org="Celliber Technologies (an Octasic Company)"
        role="Embedded Software Intern"
        location="Bengaluru, India"
        dates="Jan 2021 – Jan 2022"
        bullets={[
          "Developed a C-based HIL testbench for reproducible RF capture replay with precise timing.",
          "Automated KPI extraction in Python (NumPy/Pandas), reducing analysis/reporting time by ~50%.",
        ]}
      />
    </main>
  );
}
