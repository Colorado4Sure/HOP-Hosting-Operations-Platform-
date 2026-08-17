import { QuickAction } from '../QuickAction';
import { Plus, Rocket, Database, UploadCloud, Globe, LifeBuoy } from 'lucide-react';

export const QuickActions = () => {
  return (
    <section className="rounded-md border border-white/[0.07] bg-[#091321] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Quick Actions</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <QuickAction
          icon={<Plus size={19} />}
          title="Launch Server"
          description="Create a new server"
        />

        <QuickAction
          icon={<Rocket size={19} />}
          title="Deploy Application"
          description="Deploy to existing server"
        />

        <QuickAction
          icon={<Database size={19} />}
          title="Create Database"
          description="Add a new database"
        />

        <QuickAction
          icon={<UploadCloud size={19} />}
          title="Backup Now"
          description="Run server backup"
        />

        <QuickAction icon={<Globe size={19} />} title="Add Domain" description="Connect a domain" />

        <QuickAction
          icon={<LifeBuoy size={19} />}
          title="Open Support"
          description="Get help from our team"
        />
      </div>
    </section>
  );
};
