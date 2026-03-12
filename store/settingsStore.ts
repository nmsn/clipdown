import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Settings, HistoryRecord } from '../types';
import { DEFAULT_SETTINGS } from '../types';
import { generateId } from '../lib/utils';

interface SettingsState {
  settings: Settings;
  history: HistoryRecord[];
}

interface SettingsActions {
  updateSettings: (settings: Partial<Settings>) => void;
  resetSettings: () => void;
  addHistory: (record: Omit<HistoryRecord, 'id' | 'timestamp'>) => void;
  removeHistory: (id: string) => void;
  clearHistory: () => void;
}

const initialState: SettingsState = {
  settings: DEFAULT_SETTINGS,
  history: [],
};

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      resetSettings: () =>
        set({ settings: DEFAULT_SETTINGS }),

      addHistory: (record) => {
        const { settings, history } = get();
        
        if (!settings.saveHistory) return;

        const newRecord: HistoryRecord = {
          ...record,
          id: generateId(),
          timestamp: Date.now(),
        };

        // 限制历史记录数量
        const updatedHistory = [newRecord, ...history].slice(0, settings.historyLimit);
        set({ history: updatedHistory });
      },

      removeHistory: (id) =>
        set((state) => ({
          history: state.history.filter((record) => record.id !== id),
        })),

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'web-to-md-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
        history: state.history,
      }),
    }
  )
);

// 用于非 React 环境访问设置
export function getSettings(): Settings {
  return useSettingsStore.getState().settings;
}

export function getHistory(): HistoryRecord[] {
  return useSettingsStore.getState().history;
}
