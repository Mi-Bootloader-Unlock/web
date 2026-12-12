import { FaBolt } from "react-icons/fa";

// MiUnlock mark: white bolt on orange
export default function Logo({ className = "w-9 h-9" }) {
  return (
    <span
      className={`${className} flex items-center justify-center rounded-xl bg-[#c27a50]`}
      aria-hidden="true"
    >
      <FaBolt className="text-lg text-[#fff]" />
    </span>
  );
}
