import { AlertTriangle, CheckCircle2, ArrowUpRight } from "lucide-react";

export function AlertItem({
  type,
  title,
  description,
}: {
  type: "warning" | "success";
  title: string;
  description: string;
}) {
  const warning = type === "warning";

  return (
    <button className="flex w-full items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.015] p-3 text-left transition hover:bg-white/[0.04]">

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          warning
            ? "bg-amber-500/10 text-amber-400"
            : "bg-[#00c100]/10 text-[#00c100]"
        }`}
      >
        {warning ? (
          <AlertTriangle size={17} />
        ) : (
          <CheckCircle2 size={17} />
        )}
      </div>

      <div className="min-w-0 flex-1">

        <p className="truncate text-xs font-medium">
          {title}
        </p>

        <p className="mt-1 truncate text-[10px] text-slate-600">
          {description}
        </p>

      </div>

      <ArrowUpRight
        size={14}
        className="text-slate-700"
      />

    </button>
  );
}