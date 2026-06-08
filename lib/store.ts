import { create } from 'zustand';

interface DashboardState {
  selectedIndicatorId: string | null;
  selectedSectorId: string | null;
  setSelectedIndicator: (id: string | null) => void;
  setSelectedSector: (id: string | null) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  selectedIndicatorId: null,
  selectedSectorId: null,
  setSelectedIndicator: (id) => set({ selectedIndicatorId: id }),
  setSelectedSector: (id) => set({ selectedSectorId: id }),
}));
