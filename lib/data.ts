export interface ClusterSummary {
  totalNodes: number;
  totalPods: number;
  avgCpuPercent: number;
  avgMemoryPercent: number;
  diskPressure: boolean;
  memoryPressure: boolean;
  lastUpdated: string;
}

export interface Node {
  name: string;
  status: 'Ready' | 'NotReady';
  cpuUsage: number; // percent
  memoryUsage: number; // percent
  diskUsage: number; // percent
  podsCount: number;
  role: 'master' | 'worker';
}

export interface Pod {
  name: string;
  namespace: string;
  node: string;
  cpuUsage: number; // millicores
  memoryUsage: number; // MiB
  status: 'Running' | 'Pending' | 'Failed';
  restarts: number;
  age: string; // e.g., '2d'
}

export const clusterSummary: ClusterSummary = {
  totalNodes: 5,
  totalPods: 48,
  avgCpuPercent: 62,
  avgMemoryPercent: 74,
  diskPressure: false,
  memoryPressure: true,
  lastUpdated: '2025-04-17T14:32:00Z',
};

export const namespaces = ['default', 'kube-system', 'monitoring', 'production', 'staging'];

export const nodes: Node[] = [
  { name: 'node-1', status: 'Ready', cpuUsage: 68, memoryUsage: 81, diskUsage: 45, podsCount: 12, role: 'master' },
  { name: 'node-2', status: 'Ready', cpuUsage: 55, memoryUsage: 70, diskUsage: 38, podsCount: 10, role: 'worker' },
  { name: 'node-3', status: 'Ready', cpuUsage: 72, memoryUsage: 88, diskUsage: 62, podsCount: 14, role: 'worker' },
  { name: 'node-4', status: 'NotReady', cpuUsage: 0, memoryUsage: 0, diskUsage: 99, podsCount: 0, role: 'worker' },
  { name: 'node-5', status: 'Ready', cpuUsage: 45, memoryUsage: 60, diskUsage: 30, podsCount: 12, role: 'worker' },
];

export const pods: Pod[] = [
  { name: 'api-server-7f8c9', namespace: 'default', node: 'node-1', cpuUsage: 120, memoryUsage: 256, status: 'Running', restarts: 0, age: '5d' },
  { name: 'frontend-6d4e2', namespace: 'default', node: 'node-2', cpuUsage: 85, memoryUsage: 128, status: 'Running', restarts: 1, age: '3d' },
  { name: 'db-mongo-9a2b1', namespace: 'production', node: 'node-3', cpuUsage: 340, memoryUsage: 1024, status: 'Running', restarts: 0, age: '12d' },
  { name: 'cache-redis-3f7a0', namespace: 'production', node: 'node-2', cpuUsage: 60, memoryUsage: 64, status: 'Running', restarts: 2, age: '7d' },
  { name: 'mon-agent-1c4d8', namespace: 'monitoring', node: 'node-1', cpuUsage: 40, memoryUsage: 96, status: 'Running', restarts: 0, age: '1d' },
  { name: 'kube-dns-5e2f1', namespace: 'kube-system', node: 'node-1', cpuUsage: 25, memoryUsage: 48, status: 'Running', restarts: 0, age: '30d' },
  { name: 'scheduler-0b3c7', namespace: 'kube-system', node: 'node-1', cpuUsage: 15, memoryUsage: 32, status: 'Running', restarts: 0, age: '30d' },
  { name: 'staging-web-8d4e6', namespace: 'staging', node: 'node-5', cpuUsage: 110, memoryUsage: 192, status: 'Running', restarts: 3, age: '2d' },
  { name: 'staging-db-2f9a4', namespace: 'staging', node: 'node-5', cpuUsage: 200, memoryUsage: 512, status: 'Pending', restarts: 5, age: '2d' },
  { name: 'broken-pod-7e1b0', namespace: 'default', node: 'node-4', cpuUsage: 0, memoryUsage: 0, status: 'Failed', restarts: 12, age: '1h' },
];

export const alerts = [
  { severity: 'critical', message: 'Node node-4 is NotReady with disk pressure' },
  { severity: 'warning', message: 'Pod broken-pod-7e1b0 in crash loop (12 restarts)' },
  { severity: 'warning', message: 'Memory pressure on node-3 (88%)' },
];
// trying
// good enough
// works
