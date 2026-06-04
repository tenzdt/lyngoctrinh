/** Stroke text "Digital Marketer" — giới hạn vùng trái */
export default function MarketerStrokeBackground() {
  return (
    <div
      className="absolute bottom-[10%] left-4 sm:left-6 md:left-10 lg:left-14 pointer-events-none select-none hidden md:block text-left w-max max-w-[min(100%,920px)] pr-10 overflow-visible"
      aria-hidden="true"
    >
      <div
        className="text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.8] tracking-tighter text-transparent whitespace-nowrap"
        style={{ WebkitTextStroke: '1.5px var(--color-stroke-display)' }}
      >
        Digital Marketer
      </div>
      <div
        className="text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.8] tracking-tighter text-transparent scale-y-[-1] opacity-[0.48] mt-[-5px] whitespace-nowrap"
        style={{
          WebkitTextStroke: '1.5px var(--color-stroke-display-reflect)',
          maskImage: 'linear-gradient(to bottom, transparent 8%, black 88%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 8%, black 88%)',
        }}
      >
        Digital Marketer
      </div>
    </div>
  );
}
