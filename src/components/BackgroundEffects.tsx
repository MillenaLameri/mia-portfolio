export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="retro-background-stripes absolute inset-0" />
      <div className="retro-background-noise absolute inset-0" />

      <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-neon/15 blur-[130px]" />

      <div className="absolute -right-44 bottom-12 h-[32rem] w-[32rem] rounded-full bg-neon-dark/10 blur-[150px]" />
    </div>
  );
}