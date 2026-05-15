'use client';

import { useState, useMemo } from 'react';
import { Node } from '@/lib/data';

interface NodeTableProps {
  nodes: Node[];
}

type SortKey = 'name' | 'cpuUsage' | 'memoryUsage' | 'podsCount' | 'diskUsage';

export default function NodeTable({ nodes }: NodeTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = useMemo(() => {
    const arr = [...nodes];
    arr.sort((a, b) => {
      let cmp: number;
      switch (sortKey) {
        case 'name': cmp = a.name.localeCompare(b.name); break;
        case 'cpuUsage': cmp = a.cpuUsage - b.cpuUsage; break;
        case 'memoryUsage': cmp = a.memoryUsage - b.memoryUsage; break;
        case 'podsCount': cmp = a.podsCount - b.podsCount; break;
        case 'diskUsage': cmp = a.diskUsage - b.diskUsage; break;
        default: cmp = 0;
      }
      return sortAsc ? cmp : -cmp;
    });
    return arr;
  }, [nodes, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const headerClass = (key: SortKey) =>
    `cursor-pointer px-3 py-2 text-left text-xs font-medium uppercase tracking-wider ${sortKey === key ? 'text-cyan-400' : 'text-slate-400'} hover:text-white transition-colors`;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-700">
        <thead className="bg-slate-800/50">
          <tr>
            <th className={headerClass('name')} onClick={() => toggleSort('name')}>Node</th>
            <th className={headerClass('cpuUsage')} onClick={() => toggleSort('cpuUsage')}>CPU%</th>
            <th className={headerClass('memoryUsage')} onClick={() => toggleSort('memoryUsage')}>Mem%</th>
            <th className={headerClass('diskUsage')} onClick={() => toggleSort('diskUsage')}>Disk%</th>
            <th className={headerClass('podsCount')} onClick={() => toggleSort('podsCount')}>Pods</th>
            <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {sorted.map((node) => (
            <tr key={node.name} className="hover:bg-slate-700/30 transition-colors">
              <td className="px-3 py-3 whitespace-nowrap text-sm font-medium text-white">{node.name}</td>
              <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{node.cpuUsage}%</td>
              <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{node.memoryUsage}%</td>
              <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{node.diskUsage}%</td>
              <td className="px-3 py-3 whitespace-nowrap text-sm text-slate-300">{node.podsCount}</td>
              <td className="px-3 py-3 whitespace-nowrap">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${node.status === 'Ready' ? 'bg-emerald-900/50 text-emerald-300' : 'bg-rose-900/50 text-rose-300'}`}>
                  {node.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
