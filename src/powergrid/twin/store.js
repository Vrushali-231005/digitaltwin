import { create } from 'zustand'

export const useTwinStore = create((set) => ({
  selectedInstanceId: null,
  selectedCatalogId: null,
  selectedLabel: null,
  hoveredInstanceId: null,
  select: (instanceId, catalogId, label) =>
    set({ selectedInstanceId: instanceId, selectedCatalogId: catalogId, selectedLabel: label ?? null }),
  selectCatalogOnly: (catalogId, label) =>
    set({ selectedInstanceId: null, selectedCatalogId: catalogId, selectedLabel: label ?? null }),
  hover: (instanceId) => set({ hoveredInstanceId: instanceId }),
  close: () => set({ selectedInstanceId: null, selectedCatalogId: null, selectedLabel: null }),
}))
