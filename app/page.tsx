'use client';

import { useState, useEffect } from 'react';
import { clusterSummary, nodes, pods, alerts } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import NodeTable from '@/lib/components/NodeTable';
import PodList from '@/lib/components/PodList';

type Tab = 'nodes' | 'pods';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('nodes');
  const [lastUpdated, setLastUpdated] = useState<string>(clusterSummary.lastUpdated);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date().toISOString());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const hasPressure = clusterSummary.diskPressure || clusterSummary.memoryPressure;
  const healthyPods = pods.filter(p => p.status === 'Running').length;
  const failedPods = pods.filter(p => p.status === 'Failed').length;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight">K8s Resource Tracker</h1>
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${hasPressure ? 'bg-rose-900/50 text-rose-300' : 'bg-emerald-900/50 text-emerald-300'}`}>
            <span className={`w-2 h-2 rounded-full ${hasPressure ? 'bg-rose-400' : 'bg-emerald-400'}`} />
            {hasPressure ? 'Pressure' : 'Healthy'}
          </span>
        </div>
        <div className="text-xs text-slate-500">
          Last updated:{' '}
          <time dateTime={lastUpdated} className="text-slate-300">
            {new Date(lastUpdated).toLocaleTimeString()}
          </time>
        </div>
      </header>

      {/* Alerts banner */}
      {alerts.length > 0 && (
        <div className="px-6 py-2 bg-slate-800/70 border-b border-slate-700">
          <div className="flex flex-col gap-1">
            {alerts.map((alert, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className={`w-2 h-2 rounded-full ${alert.severity === 'critical' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                <span className={alert.severity === 'critical' ? 'text-rose-300' : 'text-amber-300'}>
                  {alert.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stat cards grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-6">
        <StatCard
          label="Avg CPU"
          value={`${clusterSummary.avgCpuPercent}%`}
          trend={clusterSummary.avgCpuPercent > 70 ? 'up' : 'down'}
          status={clusterSummary.avgCpuPercent > 80 ? 'warning' : 'healthy'}
        />
        <StatCard
          label="Avg Memory"
          value={`${clusterSummary.avgMemoryPercent}%`}
          trend={clusterSummary.avgMemoryPercent > 70 ? 'up' : 'down'}
          status={clusterSummary.memoryPressure ? 'warning' : 'healthy'}
        />
        <StatCard
          label="Pods Running"
          value={`${healthyPods}/${clusterSummary.totalPods}`}
          trend={failedPods > 0 ? 'down' : 'neutral'}
          status={failedPods > 0 ? 'warning' : 'healthy'}
        />
        <StatCard
          label="Nodes Healthy"
          value={`${nodes.filter(n => n.status === 'Ready').length}/${clusterSummary.totalNodes}`}
          trend={clusterSummary.diskPressure ? 'down' : 'neutral'}
          status={clusterSummary.diskPressure ? 'critical' : 'healthy'}
        />
      </section>

      {/* Tabs for secondary sections */}
      <div className="px-6">
        <div className="flex gap-4 border-b border-slate-700">
          <button
            className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'nodes' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-white'}`}
            onClick={() => setActiveTab('nodes')}
          >
            Nodes
          </button>
          <button
            className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'pods' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-white'}`}
            onClick={() => setActiveTab('pods')}
          >
            Pods
          </button>
        </div>

        <div className="py-4">
          {activeTab === 'nodes' ? (
            <NodeTable nodes={nodes} />
          ) : (
            <PodList pods={pods} />
          )}
        </div>
      </div>
    </div>
  );
}
// trying
