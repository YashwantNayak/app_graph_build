import { AppsList } from './AppsList';
import { NodeInspector } from './NodeInspector';
import { useAppStore } from '@/store/appStore';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const RightPanel = () => {
  const { selectedNodeId, isMobilePanelOpen, setIsMobilePanelOpen } = useAppStore();

  return (
    <>
      {/* Desktop version */}
      <div className="hidden md:flex w-96 bg-black border-l border-neutral-800/60 flex-col h-full shadow-2xl">
        <div className={selectedNodeId ? "h-1/2 overflow-hidden border-b border-neutral-800/60" : "flex-1 overflow-hidden"}>
          <AppsList />
        </div>
        {selectedNodeId && (
          <div className="h-1/2 overflow-hidden">
            <NodeInspector />
          </div>
        )}
      </div>

      {/* Mobile drawer */}
      {isMobilePanelOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobilePanelOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 sm:w-96 max-w-[90vw] bg-black border-l border-neutral-800/60 flex flex-col animate-in slide-in-from-right shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-neutral-800/60 flex-shrink-0">
              <h2 className="text-slate-100 font-semibold">Panel</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobilePanelOpen(false)}
                className="text-slate-400 hover:text-white hover:bg-slate-800/50"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className={selectedNodeId ? "h-1/2 overflow-hidden border-b border-neutral-800/60" : "flex-1 overflow-hidden"}>
              <AppsList />
            </div>
            {selectedNodeId && (
              <div className="h-1/2 overflow-hidden">
                <NodeInspector />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
