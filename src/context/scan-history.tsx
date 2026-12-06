import { createContext, useCallback, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import type { MessageAnalysis } from '@/utils/message-analysis';

export type ScanRecord = MessageAnalysis & {
  id: string;
  message: string;
  createdAt: string;
};

type ScanHistoryValue = {
  scans: ScanRecord[];
  addScan: (scan: Omit<ScanRecord, 'id' | 'createdAt'>) => void;
};

const ScanHistoryContext = createContext<ScanHistoryValue | null>(null);

export function ScanHistoryProvider({ children }: PropsWithChildren) {
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const addScan = useCallback((scan: Omit<ScanRecord, 'id' | 'createdAt'>) => {
    setScans((current) => [
      { ...scan, id: `${Date.now()}-${current.length}`, createdAt: new Date().toISOString() },
      ...current,
    ]);
  }, []);
  const value = useMemo(() => ({ scans, addScan }), [scans, addScan]);

  return <ScanHistoryContext.Provider value={value}>{children}</ScanHistoryContext.Provider>;
}

export function useScanHistory() {
  const context = useContext(ScanHistoryContext);
  if (!context) {
    throw new Error('useScanHistory must be used within ScanHistoryProvider');
  }
  return context;
}
