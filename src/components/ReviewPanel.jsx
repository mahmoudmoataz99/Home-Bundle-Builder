import { Truck } from 'lucide-react';
import {
  IconCamV4, IconCamPan, IconFloodlight, IconDoorbell, IconBatteryCam,
  IconMotionSensor, IconHub, IconSDCard,
} from './icons/ProductIcons';
import QtyStepper from './QtyStepper';
import GuaranteeBadge from './GuaranteeBadge';

const ICONS = {
  camV4: IconCamV4,
  camPan: IconCamPan,
  floodlight: IconFloodlight,
  doorbell: IconDoorbell,
  batteryCam: IconBatteryCam,
  motionSensor: IconMotionSensor,
  hub: IconHub,
  sdCard: IconSDCard,
};

function LineItem({ item, qty, onQtyChange }) {
  const Icon = ICONS[item.icon];
  const lineList = (item.listPrice ?? item.price) * qty;
  const lineSale = item.price * qty;
  const isFree = item.price === 0 && item.listPrice;

  return (
    <div className="grid grid-cols-[30px_1fr_auto_auto] items-center gap-2.5 py-[7px]">
      <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-accent-soft">
        <Icon />
      </div>
      <div className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
        {item.name}
        {item.required && (
          <span className="rounded-full border border-panel-border px-[7px] py-px text-[10px] font-bold uppercase tracking-wide text-ink-faint">
            Required
          </span>
        )}
      </div>
      {onQtyChange ? (
        <QtyStepper qty={qty} onChange={onQtyChange} min={item.required ? 1 : 0} label={item.name} />
      ) : <span />}
      <div className="flex min-w-[62px] flex-col items-end gap-px tabular-nums">
        {isFree ? (
          <>
            <span className="text-[11.5px] text-ink-faint line-through">${lineList.toFixed(2)}</span>
            <span className="text-[13px] font-extrabold text-free">FREE</span>
          </>
        ) : lineList > lineSale ? (
          <>
            <span className="text-[11.5px] text-ink-faint line-through">${lineList.toFixed(2)}</span>
            <span className="text-[13.5px] font-bold text-ink">${lineSale.toFixed(2)}</span>
          </>
        ) : (
          <span className="text-[13.5px] font-bold text-ink">${lineSale.toFixed(2)}</span>
        )}
      </div>
    </div>
  );
}

export default function ReviewPanel({
  cameras, cameraQty, onCameraQtyChange,
  sensors, sensorQty, onSensorQtyChange,
  accessories, accessoryQty, onAccessoryQtyChange,
  plan, shipping, totals, onCheckout, onSaveForLater,
}) {
  const selectedCameras = cameras.filter((c) => cameraQty[c.id] > 0);
  const selectedSensors = sensors.filter((s) => sensorQty[s.id] > 0);
  const selectedAccessories = accessories.filter((a) => accessoryQty[a.id] > 0);

  return (
    <aside className="rounded-[20px] border-[1.5px] border-panel-border bg-panel p-6 pt-[26px] md:sticky md:top-6">
      <h2 className="mb-2 font-display text-xl font-extrabold text-ink">Your security system</h2>
      <p className="mb-5 text-[13px] leading-relaxed text-ink-soft">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {selectedCameras.length > 0 && (
        <div className="mb-1.5">
          <h3 className="mb-2 mt-4 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-ink-faint">Cameras</h3>
          {selectedCameras.map((c) => (
            <LineItem key={c.id} item={c} qty={cameraQty[c.id]} onQtyChange={(q) => onCameraQtyChange(c.id, q)} />
          ))}
        </div>
      )}

      {selectedSensors.length > 0 && (
        <div className="mb-1.5">
          <h3 className="mb-2 mt-4 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-ink-faint">Sensors</h3>
          {selectedSensors.map((s) => (
            <LineItem key={s.id} item={s} qty={sensorQty[s.id]} onQtyChange={(q) => onSensorQtyChange(s.id, q)} />
          ))}
        </div>
      )}

      {selectedAccessories.length > 0 && (
        <div className="mb-1.5">
          <h3 className="mb-2 mt-4 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-ink-faint">Accessories</h3>
          {selectedAccessories.map((a) => (
            <LineItem key={a.id} item={a} qty={accessoryQty[a.id]} onQtyChange={(q) => onAccessoryQtyChange(a.id, q)} />
          ))}
        </div>
      )}

      <div className="mb-1.5">
        <h3 className="mb-2 mt-4 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-ink-faint">Plan</h3>
        <div className="mt-2 grid grid-cols-[30px_1fr_auto_auto] items-center gap-2.5 border-t border-dashed border-panel-border pt-3">
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-accent-soft text-accent">
            <span className="block h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <div className="text-[13.5px] font-semibold text-ink">{plan.name}</div>
          <span />
          <div className="flex min-w-[62px] flex-col items-end gap-px tabular-nums">
            <span className="text-[11.5px] text-ink-faint line-through">${plan.listPrice.toFixed(2)}{plan.unit}</span>
            <span className="text-[13.5px] font-bold text-ink">${plan.price.toFixed(2)}{plan.unit}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[30px_1fr_auto_auto] items-center gap-2.5 border-t border-dashed border-panel-border pt-3">
        <div className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Truck size={18} />
        </div>
        <div className="text-[13.5px] font-semibold text-ink">{shipping.name}</div>
        <span />
        <div className="flex min-w-15.5 flex-col items-end gap-px tabular-nums">
          <span className="text-[11.5px] text-ink-faint line-through">${shipping.listPrice.toFixed(2)}</span>
          <span className="text-[13px] font-extrabold text-free">FREE</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-panel-border pt-3.5">
        <GuaranteeBadge />
        <div className="flex flex-col">
          <span className="text-xs text-center font-semibold text-accent-soft bg-accent-strong p-2 rounded-lg">as low as ${totals.financing.toFixed(2)}/mo</span>
          <div className="flex items-baseline gap-2">
            {totals.savings > 0 && (
              <span className="text-sm text-ink-faint line-through">${totals.listTotal.toFixed(2)}</span>
            )}
            <span className="text-[22px] font-extrabold text-ink">${totals.saleTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {totals.savings > 0 && (
        <p className="mt-3 text-center text-[12.5px] font-bold text-free">
          Congrats! You&rsquo;re saving ${totals.savings.toFixed(2)} on your security bundle!
        </p>
      )}

      <button
        type="button"
        className="mt-4 w-full cursor-pointer rounded-xl border-none bg-accent p-[15px] text-[15.5px] font-extrabold text-white transition-colors hover:bg-accent-strong"
        onClick={onCheckout}
      >
        Checkout
      </button>
      <button
        type="button"
        className="mt-3 block w-full cursor-pointer border-none bg-transparent text-center text-[12.5px] font-semibold text-ink-soft underline"
        onClick={onSaveForLater}
      >
        Save my system for later
      </button>
    </aside>
  );
}
