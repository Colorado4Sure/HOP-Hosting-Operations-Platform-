import { MoreVertical, Server } from "lucide-react";
import servers from "../data/server";

export function ServerRow({
  server,
}: {
  server: (typeof servers)[number];
}) {
  const online = server.status === "Online";

  return (
    <div className="group flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-[#0b1726]/80 p-3.5 transition hover:border-white/[0.1] hover:bg-white/[0.025] sm:flex-row sm:items-center sm:gap-4 sm:px-4">

      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className={`h-2 w-2 rounded-full ${
            online ? "bg-[#00c100]" : "bg-amber-400"
          }`}
        />

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-400">
          <Server size={19} />
        </div>

        <div className="min-w-0 flex-1 sm:min-w-[150px]">
          <p className="text-sm font-medium">
            {server.name}
          </p>

          <p className="mt-0.5 text-[11px] text-slate-600">
            {server.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 sm:contents">
        <div className="hidden text-xs text-slate-500 md:block">
          {server.cpu}
        </div>

        <div className="hidden text-xs text-slate-500 lg:block">
          {server.ram}
        </div>

        <div className="hidden text-xs text-slate-500 xl:block">
          {server.disk}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <span className="w-8 text-right text-sm font-medium text-slate-200">
            {server.usage}%
          </span>

          <span className="w-7 text-[10px] text-slate-400">
            CPU
          </span>

          <svg
            viewBox="0 0 72 24"
            className="h-6 w-24"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1 15 C6 15 7 13 11 14 C15 15 16 12 20 14 C24 16 25 18 29 16 C33 14 34 8 38 9 C42 10 43 17 47 16 C51 15 52 10 56 12 C60 14 61 18 64 16 C67 14 69 8 72 7"
              stroke="#2498F3"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="hidden w-24 items-center gap-2 md:flex xl:hidden">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
            <div
              className="h-full rounded-full bg-violet-500"
              style={{ width: `${server.usage}%` }}
            />
          </div>

          <span className="text-[10px] text-slate-500">
            {server.usage}%
          </span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3 sm:ml-0">
        <span
          className={`text-xs ${
            online ? "text-[#00c100]" : "text-amber-400"
          }`}
        >
          {server.status}
        </span>

        <button className="text-slate-600 transition hover:text-white">
          <MoreVertical size={16} />
        </button>
      </div>

    </div>
  );
}