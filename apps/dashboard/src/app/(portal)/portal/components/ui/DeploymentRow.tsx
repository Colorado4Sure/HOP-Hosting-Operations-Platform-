import deployments from "../data/deployments";
import { CheckCircle2, XCircle } from "lucide-react";


export function DeploymentRow({
  deployment,
}: {
  deployment: (typeof deployments)[number];
}) {
  const success = deployment.status === "Success";

  return (
    <div className="flex flex-col gap-2 border-b border-white/[0.04] py-3 last:border-0 sm:flex-row sm:items-center sm:gap-3">

      <div className="flex items-center gap-3 sm:flex-1">
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
            success
              ? "bg-emerald-500/10 text-[#00c100]"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {success ? (
            <CheckCircle2 size={14} />
          ) : (
            <XCircle size={14} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium">
            {deployment.name}
          </p>

          <p className="text-[10px] text-slate-600">
            {deployment.server}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span
          className={`rounded-full px-2 py-1 text-[9px] ${
            success
              ? "bg-emerald-500/10 text-[#00c100]"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {deployment.status}
        </span>

        <span className="text-[10px] text-slate-600">
          {deployment.time}
        </span>
      </div>

    </div>
  );
}
