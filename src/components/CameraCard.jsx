import {
  IconCamV4, IconCamPan, IconFloodlight, IconDoorbell, IconBatteryCam,
} from './icons/ProductIcons';
import QtyStepper from './QtyStepper';

const ICONS = {
  camV4: IconCamV4,
  camPan: IconCamPan,
  floodlight: IconFloodlight,
  doorbell: IconDoorbell,
  batteryCam: IconBatteryCam,
};

const SWATCH_HEX = {
  White: '#F4F2EC',
  Grey: '#9B98A6',
  Black: '#232130',
};

export default function CameraCard({ camera, qty, color, onQtyChange, onColorChange }) {
  const Icon = ICONS[camera.icon];
  const selected = qty > 0;

  return (
    <div
      className={`relative flex flex-col rounded-2xl border-[1.5px] bg-white p-4 pb-[18px] transition-shadow ${
        selected ? 'border-accent shadow-[0_0_0_3px_var(--color-accent-soft)]' : 'border-panel-border'
      }`}
    >
      {camera.savePct > 0 && (
        <span className="absolute left-3 top-3 rounded-full bg-accent px-[9px] py-1 text-[11px] font-bold tracking-wide text-white">
          Save {camera.savePct}%
        </span>
      )}

      <div className="mb-1 flex aspect-[1.3/1] w-full items-center justify-center px-[30%] py-2.5">
        <Icon />
      </div>

      <h3 className="mb-1 mt-1 font-display text-[15px] font-bold text-ink">{camera.name}</h3>

      <p className="mb-3 min-h-[52px] text-[12.5px] leading-relaxed text-ink-soft">
        {camera.tagline}{' '}
        <a href="#learn-more" className="whitespace-nowrap font-semibold text-accent no-underline hover:underline">
          Learn more
        </a>
      </p>

      {camera.colors.length > 0 && (
        <div className="mb-3.5 flex gap-2" role="radiogroup" aria-label={`${camera.name} color`}>
          {camera.colors.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              className={`h-5 w-5 rounded-full border-[1.5px] border-white p-0 outline outline-[1.5px] ${
                color === c ? 'outline-2 outline-offset-1 outline-accent' : 'outline-[#DAD6EC]'
              }`}
              style={{ backgroundColor: SWATCH_HEX[c] }}
              onClick={() => onColorChange(c)}
              title={c}
              aria-label={c}
            />
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <QtyStepper qty={qty} onChange={onQtyChange} label={camera.name} />
        <div className="flex items-baseline gap-1.5 tabular-nums">
          {camera.listPrice && (
            <span className="text-[12.5px] text-sale line-through">${camera.listPrice.toFixed(2)}</span>
          )}
          <span className="text-[15px] font-extrabold text-ink">${camera.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
