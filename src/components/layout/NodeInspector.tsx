import { useAppStore } from '@/store/appStore';
import { useGraph } from '@/hooks/useApi';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Settings, Cpu, HardDrive, Database, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useReactFlow } from '@xyflow/react';
import type { NodeStatus } from '@/types';

export const NodeInspector = () => {
  const { selectedAppId, selectedNodeId, activeInspectorTab, setActiveInspectorTab } =
    useAppStore();
  const { data: graphData } = useGraph(selectedAppId);
  const reactFlow = useReactFlow();

  const selectedNode = graphData?.nodes.find((node) => node.id === selectedNodeId);

  const [nodeName, setNodeName] = useState('');
  const [nodeDescription, setNodeDescription] = useState('');
  const [cpuValue, setCpuValue] = useState(0);
  const [memoryValue, setMemoryValue] = useState('');
  const [diskValue, setDiskValue] = useState('');
  const [regionValue, setRegionValue] = useState(1);

  useEffect(() => {
    if (selectedNode) {
      setNodeName(selectedNode.data.label);
      setNodeDescription(selectedNode.data.description || '');
      setCpuValue(selectedNode.data.cpuUsage);
      setMemoryValue(selectedNode.data.memoryUsage);
      setDiskValue(selectedNode.data.diskUsage);
      setRegionValue(selectedNode.data.regionCount);
    }
  }, [selectedNode]);

  if (!selectedNodeId || !selectedNode) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500">
        <p>Select a node to inspect</p>
      </div>
    );
  }

  const handleNameChange = (value: string) => {
    setNodeName(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, label: value } }
          : node
      )
    );
  };

  const handleDescriptionChange = (value: string) => {
    setNodeDescription(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, description: value } }
          : node
      )
    );
  };

  const handleCpuChange = (value: number) => {
    setCpuValue(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, cpuUsage: value } }
          : node
      )
    );
  };

  const handleMemoryChange = (value: string) => {
    setMemoryValue(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, memoryUsage: value } }
          : node
      )
    );
  };

  const handleDiskChange = (value: string) => {
    setDiskValue(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, diskUsage: value } }
          : node
      )
    );
  };

  const handleRegionChange = (value: number) => {
    setRegionValue(value);
    reactFlow.setNodes((nodes) =>
      nodes.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, regionCount: value } }
          : node
      )
    );
  };

  const getStatusVariant = (status: NodeStatus) => {
    switch (status) {
      case 'Healthy':
        return 'success';
      case 'Degraded':
        return 'warning';
      case 'Down':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-neutral-800/60 flex-shrink-0">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-slate-100 font-semibold text-lg tracking-tight">Service Node</h3>
          <Badge variant={getStatusVariant(selectedNode.data.status)}>
            {selectedNode.data.status}
          </Badge>
        </div>
      </div>

      <Tabs
        value={activeInspectorTab}
        onValueChange={setActiveInspectorTab}
        className="flex-1 flex flex-col overflow-hidden"
      >
        <TabsList className="w-full justify-start rounded-none bg-black border-b border-neutral-800/60 h-auto p-0 flex-shrink-0">
          <TabsTrigger
            value="config"
            className="rounded-none data-[state=active]:bg-neutral-900/60 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 transition-all"
          >
            Config
          </TabsTrigger>
          <TabsTrigger
            value="runtime"
            className="rounded-none data-[state=active]:bg-neutral-900/60 data-[state=active]:border-b-2 data-[state=active]:border-blue-500 transition-all"
          >
            Runtime
          </TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="flex-1 overflow-y-auto p-5 space-y-5 m-0">
          <div className="space-y-2">
            <Label htmlFor="node-name" className="text-slate-300 font-medium">
              Node Name
            </Label>
            <Input
              id="node-name"
              value={nodeName}
              onChange={(e) => handleNameChange(e.target.value)}
              className="bg-neutral-900/60 border-neutral-700/60 text-slate-100 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="node-description" className="text-slate-300 font-medium">
              Description
            </Label>
            <Textarea
              id="node-description"
              value={nodeDescription}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              className="bg-neutral-900/60 border-neutral-700/60 text-slate-100 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="cpu-slider" className="text-slate-300 font-medium">
                CPU Usage (%)
              </Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={cpuValue}
                onChange={(e) => handleCpuChange(Number(e.target.value))}
                className="w-20 h-8 bg-neutral-900/60 border-neutral-700/60 text-slate-100 text-center focus:border-blue-500/50 transition-all"
              />
            </div>
            <Slider
              id="cpu-slider"
              min={0}
              max={100}
              step={1}
              value={[cpuValue]}
              onValueChange={(values) => handleCpuChange(values[0])}
              className="w-full"
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="memory-slider" className="text-slate-300 font-medium">
                  Memory Usage (GB)
                </Label>
                <Input
                  type="number"
                  min={0}
                  max={10}
                  step={0.01}
                  value={parseFloat(memoryValue) || 0}
                  onChange={(e) => handleMemoryChange(`${e.target.value} GB`)}
                  className="w-20 h-8 bg-neutral-900/60 border-neutral-700/60 text-slate-100 text-center focus:border-blue-500/50 transition-all"
                />
              </div>
              <Slider
                id="memory-slider"
                min={0}
                max={10}
                step={0.01}
                value={[parseFloat(memoryValue) || 0]}
                onValueChange={(values) => handleMemoryChange(`${values[0].toFixed(2)} GB`)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="disk-slider" className="text-slate-300 font-medium">
                  Disk Usage (GB)
                </Label>
                <Input
                  type="number"
                  min={0}
                  max={1000}
                  step={0.1}
                  value={parseFloat(diskValue) || 0}
                  onChange={(e) => handleDiskChange(`${e.target.value} GB`)}
                  className="w-20 h-8 bg-neutral-900/60 border-neutral-700/60 text-slate-100 text-center focus:border-blue-500/50 transition-all"
                />
              </div>
              <Slider
                id="disk-slider"
                min={0}
                max={1000}
                step={1}
                value={[parseFloat(diskValue) || 0]}
                onValueChange={(values) => handleDiskChange(`${values[0].toFixed(2)} GB`)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="region-slider" className="text-slate-300 font-medium">
                  Region Count
                </Label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={regionValue}
                  onChange={(e) => handleRegionChange(Number(e.target.value))}
                  className="w-20 h-8 bg-neutral-900/60 border-neutral-700/60 text-slate-100 text-center focus:border-blue-500/50 transition-all"
                />
              </div>
              <Slider
                id="region-slider"
                min={1}
                max={10}
                step={1}
                value={[regionValue]}
                onValueChange={(values) => handleRegionChange(values[0])}
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60 hover:border-neutral-700/60 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="h-4 w-4 text-slate-400" />
                <span className="text-slate-400 text-xs font-medium">CPU</span>
              </div>
              <p className="text-slate-100 font-semibold">{cpuValue.toFixed(2)}</p>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60 hover:border-neutral-700/60 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <Database className="h-4 w-4 text-slate-400" />
                <span className="text-slate-400 text-xs font-medium">Memory</span>
              </div>
              <p className="text-slate-100 font-semibold">{memoryValue}</p>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60 hover:border-neutral-700/60 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <HardDrive className="h-4 w-4 text-slate-400" />
                <span className="text-slate-400 text-xs font-medium">Disk</span>
              </div>
              <p className="text-slate-100 font-semibold">{diskValue}</p>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60 hover:border-neutral-700/60 transition-all">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-slate-400 text-xs font-medium">Region</span>
              </div>
              <p className="text-slate-100 font-semibold">{regionValue}</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="runtime" className="flex-1 overflow-y-auto p-5 space-y-4 m-0">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-slate-400" />
              <h4 className="text-slate-100 font-medium">Runtime Configuration</h4>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60">
              <p className="text-slate-400 text-sm mb-2">Status</p>
              <Badge variant={getStatusVariant(selectedNode.data.status)}>
                {selectedNode.data.status}
              </Badge>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60">
              <p className="text-slate-400 text-sm mb-2">Node ID</p>
              <p className="text-slate-100 font-mono text-sm">{selectedNode.id}</p>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60">
              <p className="text-slate-400 text-sm mb-2">Node Type</p>
              <p className="text-slate-100 text-sm">{selectedNode.type}</p>
            </div>
            <div className="bg-neutral-900/60 rounded-lg p-3 border border-neutral-800/60">
              <p className="text-slate-400 text-sm mb-2">Position</p>
              <p className="text-slate-100 text-sm">
                x: {selectedNode.position.x.toFixed(0)}, y: {selectedNode.position.y.toFixed(0)}
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
