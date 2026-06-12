export default function NoiseOverlay() {
  return (
    <div
      className="noise-overlay fixed inset-0 z-40 pointer-events-none"
      style={{ opacity: 0.025, mixBlendMode: "multiply" as const }}
    />
  );
}
