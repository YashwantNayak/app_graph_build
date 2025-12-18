import { Github, Database, Folder, Box, Network } from 'lucide-react';

export const LeftRail = () => {
  const navItems = [
    { icon: Github, label: 'GitHub' },
    { icon: Database, label: 'Database' },
    { icon: Folder, label: 'Files' },
    { icon: Box, label: 'Containers' },
    { icon: Network, label: 'Network' },
  ];

  return (
    <div className="flex w-14 sm:w-20 bg-black border-r border-neutral-800/60 flex-col items-center py-4 sm:py-6 gap-2 sm:gap-3 shadow-xl">
      {navItems.map((item, index) => (
        <button
          key={index}
          className="group w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-neutral-900/60 hover:bg-neutral-800 hover:shadow-lg flex items-center justify-center text-neutral-500 hover:text-blue-400 transition-all duration-200 border border-neutral-800/60 hover:border-neutral-700/80"
          title={item.label}
        >
          <item.icon className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
        </button>
      ))}
    </div>
  );
};
