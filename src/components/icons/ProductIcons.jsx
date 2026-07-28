// Stylized, geometric stand-ins for real product photography.
// Swap the <img>/icon usage in ProductData for real Wyze product photos
// whenever you have image assets available — see README.

export function IconCamV4({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <circle cx="60" cy="64" r="40" fill={tone} />
      <circle cx="60" cy="64" r="30" fill="#3E3A56" />
      <circle cx="60" cy="64" r="18" fill="#181622" />
      <circle cx="52" cy="56" r="5" fill="#6C7CFF" opacity="0.8" />
      <rect x="46" y="18" width="28" height="14" rx="7" fill={tone} />
      <circle cx="60" cy="64" r="40" fill="none" stroke="#00000014" strokeWidth="2" />
    </svg>
  );
}

export function IconCamPan({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="38" y="82" width="44" height="16" rx="8" fill={tone} />
      <rect x="52" y="60" width="16" height="26" rx="6" fill="#3E3A56" />
      <circle cx="60" cy="46" r="34" fill={tone} />
      <circle cx="60" cy="46" r="24" fill="#3E3A56" />
      <circle cx="60" cy="46" r="14" fill="#181622" />
      <circle cx="53" cy="39" r="4" fill="#6C7CFF" opacity="0.8" />
    </svg>
  );
}

export function IconFloodlight({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="50" y="70" width="20" height="34" rx="6" fill={tone} />
      <rect x="20" y="46" width="80" height="22" rx="11" fill={tone} />
      <circle cx="38" cy="57" r="8" fill="#FFE9A8" />
      <circle cx="82" cy="57" r="8" fill="#FFE9A8" />
      <rect x="46" y="30" width="28" height="18" rx="9" fill="#3E3A56" />
      <circle cx="60" cy="39" r="6" fill="#181622" />
    </svg>
  );
}

export function IconDoorbell({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="38" y="16" width="44" height="88" rx="14" fill={tone} />
      <circle cx="60" cy="46" r="13" fill="#3E3A56" />
      <circle cx="60" cy="46" r="7" fill="#181622" />
      <rect x="48" y="70" width="24" height="24" rx="12" fill="#3E3A56" />
      <circle cx="60" cy="82" r="5" fill="#6C7CFF" opacity="0.8" />
    </svg>
  );
}

export function IconBatteryCam({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="30" y="46" width="60" height="34" rx="17" fill={tone} />
      <circle cx="66" cy="63" r="15" fill="#3E3A56" />
      <circle cx="66" cy="63" r="8" fill="#181622" />
      <circle cx="60" cy="58" r="3" fill="#6C7CFF" opacity="0.8" />
      <rect x="30" y="46" width="20" height="34" rx="10" fill="#1F1C2E" />
    </svg>
  );
}

export function IconMotionSensor({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="34" y="34" width="52" height="52" rx="14" fill="#FFFFFF" stroke={tone} strokeWidth="4" />
      <circle cx="60" cy="60" r="10" fill={tone} />
      <circle cx="60" cy="60" r="4" fill="#6C7CFF" />
    </svg>
  );
}

export function IconHub({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <rect x="28" y="42" width="64" height="36" rx="10" fill={tone} />
      <circle cx="46" cy="60" r="6" fill="#6C7CFF" />
      <rect x="60" y="55" width="22" height="4" rx="2" fill="#77728F" />
      <rect x="60" y="63" width="16" height="4" rx="2" fill="#77728F" />
    </svg>
  );
}

export function IconSDCard({ tone = '#2B2740' }) {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <path d="M40 30h34l10 10v50a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill={tone} />
      <rect x="44" y="38" width="6" height="16" fill="#FFFFFF" opacity="0.85" />
      <rect x="54" y="38" width="6" height="16" fill="#FFFFFF" opacity="0.85" />
      <rect x="64" y="38" width="6" height="16" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}
