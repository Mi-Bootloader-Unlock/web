import { FaBolt } from "react-icons/fa";

// MiUnlock mark: white bolt on orange
export default function Logo({ className = "w-9 h-9" }) {
  return (
    <span
      className={`${className} shrink-0 flex items-center justify-center rounded-xl bg-mi-orange`}
      aria-hidden="true"
    >
      <FaBolt className="h-1/2 w-1/2 text-[#04140b]" />
    </span>
  );
}
