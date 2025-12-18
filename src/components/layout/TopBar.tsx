import { Button } from '@/components/ui/button';
import { Share, Moon, Star, Menu, Plus, Trash2 } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useReactFlow } from '@xyflow/react';

export const TopBar = () => {
  const { setIsMobilePanelOpen, selectedNodeId, setSelectedNodeId, selectedAppId } = useAppStore();
  const reactFlow = useReactFlow();

  const handleFitView = () => {
    reactFlow.fitView({ padding: 0.2, duration: 300 });
  };

  const handleAddNode = () => {
    if (!selectedAppId) {
      alert('Please select an app first');
      return;
    }

    const newNodeId = `node-${Date.now()}`;
    const newNode = {
      id: newNodeId,
      type: 'serviceNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: 'New Service',
        status: 'Healthy' as const,
        description: 'New service node',
        cpuUsage: 0,
        memoryUsage: '0.00 GB',
        diskUsage: '0.00 GB',
        regionCount: 1,
      },
    };

    reactFlow.addNodes(newNode);
    // Use setTimeout to ensure node is added before selecting
    setTimeout(() => {
      setSelectedNodeId(newNodeId);
    }, 0);
  };

  const handleDeleteNode = () => {
    if (selectedNodeId) {
      reactFlow.deleteElements({ nodes: [{ id: selectedNodeId }] });
      setSelectedNodeId(null);
    }
  };

  return (
    <div className="h-16 bg-black border-b border-neutral-800/60 flex items-center justify-between px-3 sm:px-6 shadow-lg">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
          <div className="w-6 h-6 bg-black rounded-sm transform rotate-45"></div>
        </div>
        <span className="text-slate-100 text-base font-semibold tracking-tight truncate max-w-[140px] sm:max-w-none">supertokens-golang</span>
        <button className="text-slate-400 hover:text-slate-200 transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 8L8 12L12 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="flex items-center gap-1 sm:gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-300 hover:text-white hover:bg-slate-800/50 gap-2 transition-all"
          onClick={handleAddNode}
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Node</span>
        </Button>
        
        {selectedNodeId && (
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-300 hover:text-red-400 hover:bg-slate-800/50 gap-2 transition-all"
            onClick={handleDeleteNode}
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          className="hidden sm:inline-flex text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all"
          onClick={handleFitView}
        >
          Fit View
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-300 hover:text-white hover:bg-slate-800/50 md:hidden transition-all"
          onClick={() => setIsMobilePanelOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:inline-flex text-slate-300 hover:text-blue-400 hover:bg-slate-800/50 transition-all"
        >
          <Share className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:inline-flex text-slate-300 hover:text-blue-400 hover:bg-slate-800/50 transition-all"
        >
          <Moon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:inline-flex text-slate-300 hover:text-yellow-400 hover:bg-slate-800/50 transition-all"
        >
          <Star className="h-4 w-4" />
        </Button>
        <div className="hidden sm:flex w-9 h-9 rounded-full bg-neutral-800 items-center justify-center shadow-lg ring-1 ring-neutral-700/60">
          <span className="text-white text-sm font-medium">👤</span>
        </div>
      </div>
    </div>
  );
};
