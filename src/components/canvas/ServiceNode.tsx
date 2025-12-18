import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Badge } from '@/components/ui/badge';
import { Cpu, Database, HardDrive, MapPin, Settings } from 'lucide-react';
import type { NodeData, NodeStatus } from '@/types';

const ServiceNode = ({ data, selected }: NodeProps) => {
  const nodeData = data as unknown as NodeData;
  const [activeMetric, setActiveMetric] = useState<'cpu' | 'memory' | 'disk' | 'region'>('cpu');
  const getStatusColor = (status: NodeStatus) => {
    switch (status) {
      case 'Healthy':
        return 'border-green-500';
      case 'Degraded':
        return 'border-yellow-500';
      case 'Down':
        return 'border-red-500';
      default:
        return 'border-gray-500';
    }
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

  const getCpuGradient = (cpuUsage: number) => {
    if (cpuUsage < 30) {
      return 'linear-gradient(to right, #3b82f6 0%, #10b981 100%)';
    } else if (cpuUsage < 70) {
      return 'linear-gradient(to right, #3b82f6 0%, #10b981 50%, #f59e0b 100%)';
    } else {
      return 'linear-gradient(to right, #3b82f6 0%, #10b981 30%, #f59e0b 60%, #ef4444 100%)';
    }
  };

  const getMetricValue = () => {
    switch (activeMetric) {
      case 'cpu':
        return nodeData.cpuUsage;
      case 'memory':
        return parseFloat(nodeData.memoryUsage) || 0;
      case 'disk':
        return parseFloat(nodeData.diskUsage) || 0;
      case 'region':
        return nodeData.regionCount;
      default:
        return 0;
    }
  };

  const getMetricMax = () => {
    switch (activeMetric) {
      case 'cpu':
        return 100;
      case 'memory':
        return 10;
      case 'disk':
        return 1000;
      case 'region':
        return 10;
      default:
        return 100;
    }
  };

  const getMetricLabel = () => {
    switch (activeMetric) {
      case 'cpu':
        return `${nodeData.cpuUsage.toFixed(2)}%`;
      case 'memory':
        return nodeData.memoryUsage;
      case 'disk':
        return nodeData.diskUsage;
      case 'region':
        return `${nodeData.regionCount} region${nodeData.regionCount > 1 ? 's' : ''}`;
      default:
        return '';
    }
  };

  const metricPercentage = (getMetricValue() / getMetricMax()) * 100;

  return (
    <div
      className={`bg-gradient-to-br from-neutral-900 to-black border-2 ${
        selected ? 'border-blue-500 shadow-2xl' : getStatusColor(nodeData.status) + ' shadow-xl'
      } rounded-2xl min-w-[240px] sm:min-w-[300px] backdrop-blur-sm transition-all duration-200`}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-blue-500 !rounded-full !border-2 !border-neutral-800" />
      
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-800/50 rounded-lg flex items-center justify-center border border-neutral-700/50">
              <Database className="h-5 w-5 text-blue-400" />
            </div>
            <h3 className="text-slate-100 font-semibold text-lg tracking-tight">{nodeData.label}</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 text-sm font-mono font-medium">$0.03/HR</span>
            <Settings className="h-4 w-4 text-slate-400 cursor-pointer hover:text-blue-400 transition-colors" />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div 
            className={`text-center cursor-pointer hover:bg-neutral-800/50 rounded-lg p-2 transition-all ${
              activeMetric === 'cpu' ? 'bg-neutral-800/70 ring-2 ring-blue-500/50 shadow-lg' : ''
            }`}
            onClick={() => setActiveMetric('cpu')}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <Cpu className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-400 text-xs font-medium">CPU</span>
            </div>
            <p className="text-slate-100 text-sm font-semibold">{nodeData.cpuUsage.toFixed(2)}</p>
          </div>
          <div 
            className={`text-center cursor-pointer hover:bg-neutral-800/50 rounded-lg p-2 transition-all ${
              activeMetric === 'memory' ? 'bg-neutral-800/70 ring-2 ring-blue-500/50 shadow-lg' : ''
            }`}
            onClick={() => setActiveMetric('memory')}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <Database className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-400 text-xs font-medium">Memory</span>
            </div>
            <p className="text-slate-100 text-sm font-semibold">{nodeData.memoryUsage}</p>
          </div>
          <div 
            className={`text-center cursor-pointer hover:bg-neutral-800/50 rounded-lg p-2 transition-all ${
              activeMetric === 'disk' ? 'bg-neutral-800/70 ring-2 ring-blue-500/50 shadow-lg' : ''
            }`}
            onClick={() => setActiveMetric('disk')}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <HardDrive className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-400 text-xs font-medium">Disk</span>
            </div>
            <p className="text-slate-100 text-sm font-semibold">{nodeData.diskUsage}</p>
          </div>
          <div 
            className={`text-center cursor-pointer hover:bg-neutral-800/50 rounded-lg p-2 transition-all ${
              activeMetric === 'region' ? 'bg-neutral-800/70 ring-2 ring-blue-500/50 shadow-lg' : ''
            }`}
            onClick={() => setActiveMetric('region')}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-400 text-xs font-medium">Region</span>
            </div>
            <p className="text-slate-100 text-sm font-semibold">{nodeData.regionCount}</p>
          </div>
        </div>

        {/* Dynamic Usage Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-xs font-medium capitalize">{activeMetric} Usage</span>
            <span className="text-slate-100 text-sm font-semibold">
              {getMetricLabel()}
            </span>
          </div>
          <div className="h-2.5 w-full bg-neutral-800/50 rounded-full overflow-hidden relative border border-neutral-700/30">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${metricPercentage}%`,
                background: getCpuGradient(metricPercentage),
              }}
            />
            <div
              className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-black shadow-lg transition-all duration-500 ease-out"
              style={{ left: `calc(${metricPercentage}% - 6px)` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-neutral-800/50">
          <Badge variant={getStatusVariant(nodeData.status)} className="text-xs font-medium">
            {nodeData.status}
          </Badge>
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="h-4 opacity-60 hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-blue-500 !rounded-full !border-2 !border-neutral-800" />
    </div>
  );
};

export default memo(ServiceNode);
