
export interface ProjectNode {
  id: string;
  name: string;
  type: 'project' | 'phase' | 'task' | 'subtask';
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
  startDate: string;
  endDate: string;
  assignee?: string;
  children?: ProjectNode[];
}

export interface ManpowerData {
  date: string;
  count: number;
  teams: {
    name: string;
    count: number;
  }[];
}

export interface ResourceSchedule {
  id: string;
  name: string;
  type: 'equipment' | 'material' | 'personnel';
  entryDate: string;
  exitDate: string;
  status: 'active' | 'scheduled' | 'released';
}
