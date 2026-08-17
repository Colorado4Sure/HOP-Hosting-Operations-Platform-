import { ChevronDown } from "lucide-react";
import Link from "next/link";

function NavItem({
  href,
  icon,
  label,
  active = false,
  expandable = false,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  expandable?: boolean;
}) {
  return (
    <Link
      href={href || "#"}
      className={`
        group flex w-full items-center gap-3 rounded-lg px-3 py-2.5
        text-sm transition
        ${
          active
            ? "bg-violet-500/15 text-white shadow-inner"
            : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
        }
      `}
    >
      <span
        className={
          active
            ? "text-violet-400"
            : "text-slate-500 group-hover:text-slate-300"
        }
      >
        {icon}
      </span>

      <span>{label}</span>

      {expandable && (
        <ChevronDown
          size={14}
          className="ml-auto text-slate-600"
        />
      )}
    </Link>
  );
}

export default NavItem;