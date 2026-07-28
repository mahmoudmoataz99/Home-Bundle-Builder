import { Minus, Plus } from 'lucide-react';

export default function QtyStepper({ qty, onChange, min = 0, max = 9, label }) {
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-[10px] border-[1.5px] border-panel-border bg-white p-[3px]"
      role="group"
      aria-label={label ? `${label} quantity` : 'quantity'}
    >
      <button
        type="button"
        className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] text-ink transition-colors hover:enabled:bg-accent-soft hover:enabled:text-accent-strong disabled:text-ink-faint disabled:cursor-not-allowed"
        onClick={() => onChange(Math.max(min, qty - 1))}
        disabled={qty <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={14} strokeWidth={2.5} />
      </button>
      <span className="min-w-[22px] text-center text-[13.5px] font-bold tabular-nums">{qty}</span>
      <button
        type="button"
        className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] text-ink transition-colors hover:enabled:bg-accent-soft hover:enabled:text-accent-strong disabled:text-ink-faint disabled:cursor-not-allowed"
        onClick={() => onChange(Math.min(max, qty + 1))}
        disabled={qty >= max}
        aria-label="Increase quantity"
      >
        <Plus size={14} strokeWidth={2.5} />
      </button>
    </div>
  );
}
