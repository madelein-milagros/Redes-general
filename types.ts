
export enum ItemType {
  TECH = 'TECH',
  CHECKPOINT = 'CHECKPOINT'
}

export interface RoadmapItem {
  id: string;
  title: string;
  type: ItemType;
  cycle: number;
  description: string;
  subtasks?: string[];
}

export interface CycleData {
  number: number;
  title: string;
  items: RoadmapItem[];
}
