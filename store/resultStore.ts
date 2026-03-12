import { create } from 'zustand';
import type { ResultState, PageMeta, ViewMode } from '../types';

interface ResultActions {
  setMarkdown: (markdown: string) => void;
  setRawHtml: (html: string) => void;
  setMeta: (meta: PageMeta | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setIsSelection: (isSelection: boolean) => void;
  reset: () => void;
}

const initialState: ResultState = {
  markdown: '',
  rawHtml: '',
  meta: null,
  isLoading: false,
  error: null,
  viewMode: 'preview',
  isSelection: false,
};

export const useResultStore = create<ResultState & ResultActions>((set) => ({
  ...initialState,

  setMarkdown: (markdown) => set({ markdown }),
  setRawHtml: (rawHtml) => set({ rawHtml }),
  setMeta: (meta) => set({ meta }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setViewMode: (viewMode) => set({ viewMode }),
  setIsSelection: (isSelection) => set({ isSelection }),
  reset: () => set(initialState),
}));
