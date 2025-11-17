export const metadata = { title: "Hazard-Aware Terrain Mapping" };

export default function ProjectPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Hazard-Aware Terrain Mapping</h1>
      <p><strong>Summary.</strong> Image + DEM fusion to label terrain safety for autonomous navigation.</p>
      <h2 className="text-xl font-semibold">Approach</h2>
      <ul className="list-disc pl-6">
        <li>Fuse image + elevation into a classifier</li>
        <li>Output a hazard probability map for planning</li>
      </ul>
      <h2 className="text-xl font-semibold">Results</h2>
      <ul className="list-disc pl-6">
        <li>Safer routes selected in sim; planner prefers low-risk corridors</li>
      </ul>
      <p><em>Stack:</em> ROS 2, Gazebo, Python, PyTorch</p>
    </main>
  );
}
