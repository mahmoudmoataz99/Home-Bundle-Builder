import { useMemo, useState } from 'react';
import CameraCard from './components/CameraCard';
import StepAccordion from './components/StepAccordion';
import SimpleProductRow from './components/SimpleProductRow';
import ReviewPanel from './components/ReviewPanel';
import {
  CAMERAS, SENSORS, ACCESSORIES, PLAN, SHIPPING, STEPS,
} from './data/systemData';

const initialQty = (list) => Object.fromEntries(list.map((i) => [i.id, i.qty]));
const initialColor = (list) => Object.fromEntries(
  list.filter((c) => c.colors.length).map((c) => [c.id, c.colors[0]]),
);

export default function App() {
  const [openStep, setOpenStep] = useState('cameras');
  const [cameraQty, setCameraQty] = useState(() => initialQty(CAMERAS));
  const [cameraColor, setCameraColor] = useState(() => initialColor(CAMERAS));
  const [sensorQty, setSensorQty] = useState(() => initialQty(SENSORS));
  const [accessoryQty, setAccessoryQty] = useState(() => initialQty(ACCESSORIES));
  const [planSelected, setPlanSelected] = useState(true);

  const setQty = (setter) => (id, qty) => setter((prev) => ({ ...prev, [id]: qty }));

  const selectedCameraCount = Object.values(cameraQty).filter((q) => q > 0).length;
  const selectedSensorCount = Object.values(sensorQty).filter((q) => q > 0).length;
  const selectedAccessoryCount = Object.values(accessoryQty).filter((q) => q > 0).length;

  const totals = useMemo(() => {
    const lineTotal = (list, qtyMap) => list.reduce((acc, item) => {
      const q = qtyMap[item.id] || 0;
      const listVal = (item.listPrice ?? item.price) * q;
      const sale = item.price * q;
      return { list: acc.list + listVal, sale: acc.sale + sale };
    }, { list: 0, sale: 0 });

    const cams = lineTotal(CAMERAS, cameraQty);
    const sens = lineTotal(SENSORS, sensorQty);
    const accs = lineTotal(ACCESSORIES, accessoryQty);

    const listTotal = cams.list + sens.list + accs.list;
    const saleTotal = cams.sale + sens.sale + accs.sale;

    return {
      listTotal,
      saleTotal,
      savings: Math.max(0, listTotal - saleTotal),
      financing: saleTotal > 0 ? saleTotal / 12 : 0,
    };
  }, [cameraQty, sensorQty, accessoryQty]);

  const toggleStep = (key) => setOpenStep((cur) => (cur === key ? null : key));

  const nextBtn = 'mx-auto mt-1 block cursor-pointer rounded-full border-none bg-accent px-[26px] py-3 text-sm font-bold text-white transition-colors hover:bg-accent-strong';

  return (
    <div className="flex min-h-screen justify-center bg-bg px-5 pb-[60px] pt-9">
      <div className="w-full max-w-[1180px]">
        <header className="mb-6">
          <h1 className="text-center text-[28px] font-extrabold text-ink">Let&rsquo;s get started!</h1>
        </header>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[1fr_380px]">
          <main className="min-w-0 order-1">
            <StepAccordion
              stepNumber={1}
              totalSteps={4}
              label={STEPS[0].label}
              icon={STEPS[0].icon}
              selectedCount={selectedCameraCount}
              isOpen={openStep === 'cameras'}
              onToggle={() => toggleStep('cameras')}
            >
              <div className="mb-[18px] grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {CAMERAS.map((camera) => (
                  <CameraCard
                    key={camera.id}
                    camera={camera}
                    qty={cameraQty[camera.id]}
                    color={cameraColor[camera.id]}
                    onQtyChange={(q) => setQty(setCameraQty)(camera.id, q)}
                    onColorChange={(c) => setCameraColor((prev) => ({ ...prev, [camera.id]: c }))}
                  />
                ))}
              </div>
              <button type="button" className={nextBtn} onClick={() => setOpenStep('plan')}>
                Next: Choose your plan
              </button>
            </StepAccordion>

            <StepAccordion
              stepNumber={2}
              totalSteps={4}
              label={STEPS[1].label}
              icon={STEPS[1].icon}
              selectedCount={planSelected ? 1 : 0}
              isOpen={openStep === 'plan'}
              onToggle={() => toggleStep('plan')}
            >
              <button
                type="button"
                className={`mb-4 flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border-[1.5px] bg-white p-5 text-left transition-shadow ${
                  planSelected ? 'border-accent shadow-[0_0_0_3px_var(--color-accent-soft)]' : 'border-panel-border'
                }`}
                onClick={() => setPlanSelected((v) => !v)}
              >
                <div>
                  <p className="mb-1 font-display text-base font-extrabold text-ink">{PLAN.name}</p>
                  <p className="max-w-[46ch] text-[13px] text-ink-soft">
                    Cloud recording &amp; smart alerts for every camera on your account.
                  </p>
                </div>
                <div className="flex shrink-0 items-baseline gap-2">
                  <span className="text-[13px] text-sale line-through">${PLAN.listPrice.toFixed(2)}{PLAN.unit}</span>
                  <span className="text-[17px] font-extrabold text-ink">${PLAN.price.toFixed(2)}{PLAN.unit}</span>
                </div>
              </button>
              <button type="button" className={nextBtn} onClick={() => setOpenStep('sensors')}>
                Next: Choose your sensors
              </button>
            </StepAccordion>

            <StepAccordion
              stepNumber={3}
              totalSteps={4}
              label={STEPS[2].label}
              icon={STEPS[2].icon}
              selectedCount={selectedSensorCount}
              isOpen={openStep === 'sensors'}
              onToggle={() => toggleStep('sensors')}
            >
              <div className="mb-1.5">
                {SENSORS.map((s) => (
                  <SimpleProductRow
                    key={s.id}
                    item={s}
                    qty={sensorQty[s.id]}
                    onQtyChange={(q) => setQty(setSensorQty)(s.id, q)}
                  />
                ))}
              </div>
              <button type="button" className={nextBtn} onClick={() => setOpenStep('extra')}>
                Next: Add extra protection
              </button>
            </StepAccordion>

            <StepAccordion
              stepNumber={4}
              totalSteps={4}
              label={STEPS[3].label}
              icon={STEPS[3].icon}
              selectedCount={selectedAccessoryCount}
              isOpen={openStep === 'extra'}
              onToggle={() => toggleStep('extra')}
            >
              <div className="mb-1.5">
                {ACCESSORIES.map((a) => (
                  <SimpleProductRow
                    key={a.id}
                    item={a}
                    qty={accessoryQty[a.id]}
                    onQtyChange={(q) => setQty(setAccessoryQty)(a.id, q)}
                  />
                ))}
              </div>
            </StepAccordion>
          </main>

          <div className="order-2 md:order-2">
            <ReviewPanel
              cameras={CAMERAS}
              cameraQty={cameraQty}
              onCameraQtyChange={(id, q) => setQty(setCameraQty)(id, q)}
              sensors={SENSORS}
              sensorQty={sensorQty}
              onSensorQtyChange={(id, q) => setQty(setSensorQty)(id, q)}
              accessories={ACCESSORIES}
              accessoryQty={accessoryQty}
              onAccessoryQtyChange={(id, q) => setQty(setAccessoryQty)(id, q)}
              plan={PLAN}
              shipping={SHIPPING}
              totals={totals}
              onCheckout={() => window.alert('Checkout — wire this up to your real order flow.')}
              onSaveForLater={() => window.alert('System saved for later.')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
