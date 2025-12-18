import { useApps } from '@/hooks/useApi';
import { useAppStore } from '@/store/appStore';
import { Search, Plus, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export const AppsList = () => {
  const { data: apps, isLoading, error } = useApps();
  const { selectedAppId, setSelectedAppId, setSelectedNodeId } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = apps?.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAppSelect = (appId: string) => {
    setSelectedAppId(appId);
    setSelectedNodeId(null); // Clear node selection when app changes
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-400 text-sm">
        Failed to load apps. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800/60">
        <h2 className="text-neutral-100 font-semibold mb-3">Applications</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-12 bg-neutral-900/60 border-neutral-700/60 text-neutral-100 placeholder:text-neutral-500 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
          />
          <Button
            size="icon"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 bg-blue-600 hover:bg-blue-700 shadow-lg transition-all"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredApps?.map((app) => (
          <button
            key={app.id}
            onClick={() => handleAppSelect(app.id)}
            className={`w-full p-3 flex items-center gap-3 hover:bg-neutral-900/50 transition-colors ${
              selectedAppId === app.id ? 'bg-neutral-900/70 border-l-2 border-blue-500' : ''
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-lg ${
                app.language === 'Go'
                  ? 'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20'
                  : app.language === 'Java'
                  ? 'bg-red-500/10 text-red-400 ring-1 ring-red-500/20'
                  : app.language === 'Python'
                  ? 'bg-yellow-500/10 text-yellow-400 ring-1 ring-yellow-500/20'
                  : app.language === 'Ruby'
                  ? 'bg-pink-500/10 text-pink-400 ring-1 ring-pink-500/20'
                  : 'bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20'
              }`}
            >
              {app.icon}
            </div>
            <div className="flex-1 text-left">
              <p className="text-neutral-100 text-sm font-medium">{app.name}</p>
            </div>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-neutral-600"
            >
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};
