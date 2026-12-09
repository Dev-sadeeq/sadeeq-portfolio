
export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative grid min-h-95 w-full place-items-center overflow-hidden md:min-h-130"
    >
      <div className="absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,138,69,0.15)_0%,transparent_70%)]" />

      <div className="relative h-80 w-57.5 rotate-[-35deg] rounded-[50%] border-22px border-[#343434] shadow-[0_0_40px_rgba(255,138,69,0.15)] md:h-[420px] md:w-[300px]">
        <div className="absolute inset-0 rounded-[50%] border-[3px] border-white/10" />

        <div className="absolute -inset-5.5 rounded-[50%] border border-accent/70 shadow-[0_0_20px_rgba(255,138,69,0.35)]" />
      </div>

      <div className="absolute bottom-10 right-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(255,138,69,0.2)_0%,transparent_70%)]" />
    </div>
  );
}
