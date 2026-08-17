
export function SectionHeader({
  title,
  action,
}: {
  title: string;
  action: string;
}) {
  return (
    <div className="flex items-center justify-between">

      <h3 className="text-sm font-semibold">
        {title}
      </h3>

      <button className="text-xs text-violet-400 transition hover:text-violet-300">
        {action} →
      </button>

    </div>
  );
}
