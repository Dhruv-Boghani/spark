export type EntryCategory = string;

export interface Entry {
  id: string;
  category: EntryCategory;
  title: string;
  isCompleted: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface TabConfig {
  id: string;
  label: string;
  subtitle: string;
  placeholder: string;
  showCheckbox: boolean;
  color: string;
  isBuiltIn: boolean;
  isActive: boolean;
}
