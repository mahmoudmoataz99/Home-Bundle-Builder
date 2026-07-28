import { ChevronDown, Camera, ShieldCheck, Radio, Grid3x3 } from 'lucide-react';

const STEP_ICONS = {
  camera: Camera,
  shield: ShieldCheck,
  sensor: Radio,
  grid: Grid3x3,
};

export default function StepAccordion({
  stepNumber, totalSteps, label, icon, selectedCount, isOpen, onToggle, children,
}) {
  const Icon = STEP_ICONS[icon] || Camera;

  return (
    <section className="mb-3.5 overflow-hidden rounded-2xl border-[1.5px] border-panel-border bg-panel">
      <button
        type="button"
        className="grid w-full cursor-pointer grid-cols-[1fr_auto] grid-rows-[auto_auto] items-center gap-x-3 gap-y-0.5 border-none bg-none p-5 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="col-start-1 text-[10.5px] font-bold tracking-[0.08em] text-ink-faint">
          STEP {stepNumber} OF {totalSteps}
        </span>
        <span className="col-start-1 flex items-center gap-2.5">
          <Icon size={18} strokeWidth={2} className="shrink-0 text-accent" />
          <span className="font-display text-[17px] font-extrabold text-ink">{label}</span>
        </span>
        <span className="col-start-2 row-span-2 flex items-center gap-2.5 self-center">
          {selectedCount != null && (
            <span className="whitespace-nowrap text-[13px] font-bold text-accent">{selectedCount} selected</span>
          )}
          <ChevronDown
            size={18}
            className={`text-ink-faint transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
      {isOpen && (
        <div className="border-t border-panel-border px-5 pb-[22px] pt-[18px]">{children}</div>
      )}
    </section>
  );
}
