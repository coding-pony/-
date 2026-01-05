
import { ProjectNode, ManpowerData, ResourceSchedule } from './types';

export const INITIAL_PROJECT_DATA: ProjectNode = {
  id: 'root-1',
  name: '核心主体建设 - A区',
  type: 'project',
  status: 'in-progress',
  progress: 45,
  startDate: '2024-01-01',
  endDate: '2024-06-30',
  children: [
    {
      id: 'phase-1',
      name: '地基工程',
      type: 'phase',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-05',
      endDate: '2024-02-15',
      children: [
        { id: 'task-1-1', name: '土方开挖', type: 'task', status: 'completed', progress: 100, startDate: '2024-01-05', endDate: '2024-01-20' },
        { id: 'task-1-2', name: '混凝土浇筑', type: 'task', status: 'completed', progress: 100, startDate: '2024-01-21', endDate: '2024-02-10' },
        { id: 'task-1-3', name: '防水处理', type: 'task', status: 'completed', progress: 100, startDate: '2024-02-11', endDate: '2024-02-15' },
      ]
    },
    {
      id: 'phase-2',
      name: '主体结构施工',
      type: 'phase',
      status: 'in-progress',
      progress: 35,
      startDate: '2024-02-16',
      endDate: '2024-05-15',
      children: [
        { id: 'task-2-1', name: '一层立柱', type: 'task', status: 'completed', progress: 100, startDate: '2024-02-16', endDate: '2024-03-05' },
        { id: 'task-2-2', name: '二层楼板', type: 'task', status: 'in-progress', progress: 60, startDate: '2024-03-06', endDate: '2024-03-25' },
        { id: 'task-2-3', name: '垂直核心筒结构', type: 'task', status: 'pending', progress: 0, startDate: '2024-03-26', endDate: '2024-05-15' },
      ]
    },
    {
      id: 'phase-3',
      name: '装修与验收',
      type: 'phase',
      status: 'pending',
      progress: 0,
      startDate: '2024-05-16',
      endDate: '2024-06-30',
      children: [
        { id: 'task-3-1', name: '外立面施工', type: 'task', status: 'pending', progress: 0, startDate: '2024-05-16', endDate: '2024-06-10' },
        { id: 'task-3-2', name: '内部布线', type: 'task', status: 'pending', progress: 0, startDate: '2024-06-11', endDate: '2024-06-25' },
        { id: 'task-3-3', name: '最终交付', type: 'task', status: 'pending', progress: 0, startDate: '2024-06-26', endDate: '2024-06-30' },
      ]
    }
  ]
};

export const MOCK_MANPOWER: ManpowerData[] = [
  { date: '2024-03-01', count: 45, teams: [{ name: '土建班组', count: 30 }, { name: '机电班组', count: 10 }, { name: '管理', count: 5 }] },
  { date: '2024-03-02', count: 48, teams: [{ name: '土建班组', count: 32 }, { name: '机电班组', count: 11 }, { name: '管理', count: 5 }] },
  { date: '2024-03-03', count: 42, teams: [{ name: '土建班组', count: 28 }, { name: '机电班组', count: 9 }, { name: '管理', count: 5 }] },
  { date: '2024-03-04', count: 55, teams: [{ name: '土建班组', count: 35 }, { name: '机电班组', count: 15 }, { name: '管理', count: 5 }] },
  { date: '2024-03-05', count: 58, teams: [{ name: '土建班组', count: 38 }, { name: '机电班组', count: 15 }, { name: '管理', count: 5 }] },
  { date: '2024-03-06', count: 62, teams: [{ name: '土建班组', count: 40 }, { name: '机电班组', count: 16 }, { name: '管理', count: 6 }] },
  { date: '2024-03-07', count: 60, teams: [{ name: '土建班组', count: 40 }, { name: '机电班组', count: 15 }, { name: '管理', count: 5 }] },
];

export const MOCK_RESOURCES: ResourceSchedule[] = [
  { id: 'r1', name: 'C-01号塔吊', type: 'equipment', entryDate: '2024-01-05', exitDate: '2024-06-30', status: 'active' },
  { id: 'r2', name: '混凝土搅拌车', type: 'equipment', entryDate: '2024-02-10', exitDate: '2024-03-15', status: 'active' },
  { id: 'r3', name: '4号高强钢材', type: 'material', entryDate: '2024-03-05', exitDate: '2024-03-25', status: 'active' },
  { id: 'r4', name: 'E-44号挖掘机', type: 'equipment', entryDate: '2024-01-05', exitDate: '2024-02-15', status: 'released' },
  { id: 'r5', name: '1号玻璃幕墙组件', type: 'material', entryDate: '2024-05-10', exitDate: '2024-05-30', status: 'scheduled' },
];
