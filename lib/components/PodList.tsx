'use client';

import { useState, useMemo } from 'react';
import { Pod, namespaces } from '@/lib/data';

interface PodListProps {
  pods: Pod[];
}

export default function PodList({ pods }: PodListProps) {
  const [filterNamespace, setFilterNamespace] = useState('all');

  const filtered = useMemo(() => {
    if (filterNamespace === 'all') return pods;
    return pods.filter(p => p.namespace === filterNamespace);
  }, [pods, filterNamespace]);

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Running: 'bg-emerald-900/50 text-emerald-300',
      Pending: 'bg-amber-900/50 text-amber-300',
      Failed: 'bg-rose-900/50 text-rose-300',
    };
    return colors[status] || 'bg-slate-700 text-slate-300';
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <label className="text-xs text-slate-400 uppercase tracking-wider">Namespace:</label>
        <select
          className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          value={filterNamespace}
          onChange={(e) => setFilterNamespace(e.target.value)}
        >
          <option value="all">All</option>
          {namespaces.map(ns => (
            <option key={ns} value={ns}>{ns}</option>
          ))}
        </select>
        <span className="text-xs text-slate-500 ml-auto">{filtered.length} pod{filtered.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-700">
          <thead className="bg-slate-800/50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Namespace</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Node</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">CPU (m)</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Mem (Mi)</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Restarts</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Age</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {filtered.map((pod) => (
              <tr key={pod.name} className="hover:bg-slate-700/30 transition-colors">
                <td className="px-3 py-3 whitespace-nowrap text-sm font-medium text-white">{pod.name}</td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.namespace}</td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.node}</td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.cpuUsage}</td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.memoryUsage}</td>
                <td className="px-3 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(pod.status)}`}>
                    {pod.status}
                  </span>
                </td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.restarts}</td>
                <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{pod.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
