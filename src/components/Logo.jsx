// MiUnlock mark: an open padlock
export default function Logo({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#e07434" />
      <path d="M14 19v-6a6 6 0 0 1 12 0v1.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="10" y="18" width="20" height="15" rx="3.5" fill="#fff" />
      <circle cx="20" cy="24" r="2.4" fill="#e07434" />
      <rect x="18.8" y="24.5" width="2.4" height="4.8" rx="1.2" fill="#e07434" />
    </svg>
  );
}
