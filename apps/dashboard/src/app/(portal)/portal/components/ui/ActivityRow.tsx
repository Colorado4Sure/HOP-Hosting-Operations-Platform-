
import activities from "../data/activities";
export function ActivityRow({
  activity,
}: {
  activity: (typeof activities)[number];
}) {
  return (
    <div className="flex gap-3">

      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />

      <div className="min-w-0 flex-1">

        <div className="flex justify-between gap-2">

          <p className="truncate text-xs font-medium">
            {activity.title}
          </p>

          <span className="shrink-0 text-[10px] text-slate-600">
            {activity.time}
          </span>

        </div>

        <p className="mt-1 truncate text-[10px] text-slate-600">
          {activity.description}
        </p>

      </div>

    </div>
  );
}