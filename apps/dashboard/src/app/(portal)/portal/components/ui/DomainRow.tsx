
import { Globe } from "lucide-react";

export function DomainRow({
  domain,
  status,
  warning = false,
}: {
  domain: string;
  status: string;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">

      <Globe size={14} className="text-slate-600" />

      <span className="min-w-0 flex-1 truncate text-xs">
        {domain}
      </span>

      <span
        className={`text-[10px] ${
          warning
            ? "text-amber-400"
            : "text-[#00c100]"
        }`}
      >
        {status}
      </span>

    </div>
  );
}
