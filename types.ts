export interface NotebookItem {
  id: string | number;
  type: 'notebook' | 'new';
  title?: string;
  date?: string;
  sourcesCount?: number;
  icon?: string;
  colorTheme?: 'cyan' | 'indigo' | 'purple' | 'amber' | 'orange' | 'blue' | 'emerald' | 'stone' | 'sky';
  favorite?: boolean;
}