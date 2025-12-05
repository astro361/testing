export interface AppItem {
  id: string;
  name: string;
  developer: string;
  category: string;
  rating: number;
  icon: string;
  description: string;
  downloads: string;
  screenshots: string[];
}

export type ViewState = 'home' | 'apps' | 'games' | 'admin' | 'details';

export interface ViewProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  selectedAppId: string | null;
  setSelectedAppId: (id: string | null) => void;
}
