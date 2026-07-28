import {
  IconMotionSensor, IconHub, IconSDCard,
} from './icons/ProductIcons';
import QtyStepper from './QtyStepper';

const ICONS = { motionSensor: IconMotionSensor, hub: IconHub, sdCard: IconSDCard };

export default function SimpleProductRow({ item, qty, onQtyChange }) {
  const Icon = ICONS[item.icon];
  return (
    <div className="grid grid-cols-[48px_1fr_auto_auto] items-center gap-3.5 border-b border-panel-border px-1 py-3 last:border-b-0">
      <div className="h-12 w-12 rounded-[10px] bg-accent-soft p-2">
        <Icon />
      </div>
      <div className="flex items-center gap-2 text-sm font-bold">
        {item.name}
        {item.required && (
          <span className="rounded-full border border-panel-border px-[7px] py-px text-[10px] font-bold uppercase text-ink-faint">
            Required
          </span>
        )}
      </div>
      <QtyStepper qty={qty} onChange={onQtyChange} min={item.required ? 1 : 0} label={item.name} />
      <div className="flex min-w-[90px] items-baseline justify-end gap-2">
        {item.listPrice > item.price && (
          <span className="text-[12.5px] text-sale line-through">${item.listPrice.toFixed(2)}</span>
        )}
        <span className={item.price === 0 ? 'text-sm font-extrabold text-free' : 'text-[15px] font-extrabold text-ink'}>
          {item.price === 0 ? 'FREE' : `$${item.price.toFixed(2)}`}
        </span>
      </div>
    </div>
  );
}
