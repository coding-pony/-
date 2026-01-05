
import React, { useState, useRef, useEffect } from 'react';
import { ProjectNode } from '../types';

interface GanttChartProps {
  project: ProjectNode;
  onUpdateTask: (taskId: string, start: string, end: string) => void;
}

const GanttChart: React.FC<GanttChartProps> = ({ project, onUpdateTask }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<{
    id: string;
    type: 'move' | 'resize-left' | 'resize-right';
    startX: number;
    initialStart: string;
    initialEnd: string;
  } | null>(null);

  // 定义甘特图范围：2024-01-01 到 2024-06-30
  const CHART_START = new Date('2024-01-01').getTime();
  const CHART_END = new Date('2024-06-30').getTime();
  const TOTAL_MS = CHART_END - CHART_START;

  const dateToPercent = (dateStr: string) => {
    const time = new Date(dateStr).getTime();
    return Math.max(0, Math.min(100, ((time - CHART_START) / TOTAL_MS) * 100));
  };

  const percentToDate = (percent: number) => {
    const time = CHART_START + (percent / 100) * TOTAL_MS;
    return new Date(time).toISOString().split('T')[0];
  };

  const flattenTasks = (node: ProjectNode, level = 0): (ProjectNode & { level: number })[] => {
    let result: (ProjectNode & { level: number })[] = [];
    if (node.type !== 'project') result.push({ ...node, level });
    if (node.children) {
      node.children.forEach(child => {
        result = [...result, ...flattenTasks(child, level + 1)];
      });
    }
    return result;
  };

  const tasks = flattenTasks(project);

  const handleMouseDown = (e: React.MouseEvent, task: ProjectNode, type: 'move' | 'resize-left' | 'resize-right') => {
    e.stopPropagation();
    setDragState({
      id: task.id,
      type,
      startX: e.clientX,
      initialStart: task.startDate,
      initialEnd: task.endDate
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragState || !chartRef.current) return;

      const rect = chartRef.current.getBoundingClientRect();
      const pixelsPerPercent = (rect.width * 0.7) / 100; // 假设任务条区域占70%宽度
      const deltaPercent = (e.clientX - dragState.startX) / pixelsPerPercent;

      let newStartPercent = dateToPercent(dragState.initialStart);
      let newEndPercent = dateToPercent(dragState.initialEnd);

      if (dragState.type === 'move') {
        newStartPercent += deltaPercent;
        newEndPercent += deltaPercent;
      } else if (dragState.type === 'resize-left') {
        newStartPercent += deltaPercent;
        if (newStartPercent > newEndPercent - 2) newStartPercent = newEndPercent - 2;
      } else if (dragState.type === 'resize-right') {
        newEndPercent += deltaPercent;
        if (newEndPercent < newStartPercent + 2) newEndPercent = newStartPercent + 2;
      }

      onUpdateTask(dragState.id, percentToDate(newStartPercent), percentToDate(newEndPercent));
    };

    const handleMouseUp = () => setDragState(null);

    if (dragState) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragState]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden select-none">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-800">项目进度甘特图</h3>
        <span className="text-xs text-slate-400">提示：拖拽任务条调整日期</span>
      </div>
      <div className="overflow-x-auto" ref={chartRef}>
        <div className="min-w-[900px] p-6">
          {/* 表头日期标识 */}
          <div className="flex mb-4 border-b border-slate-100 pb-2">
            <div className="w-[30%] font-bold text-xs text-slate-400 uppercase">结构/任务项</div>
            <div className="w-[70%] flex text-[10px] text-slate-400">
              {['一月', '二月', '三月', '四月', '五月', '六月'].map(m => (
                <div key={m} className="flex-1 text-center border-l border-slate-100">{m}</div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {tasks.map(task => {
              const start = dateToPercent(task.startDate);
              const end = dateToPercent(task.endDate);
              const width = Math.max(end - start, 3);

              return (
                <div key={task.id} className="flex items-center group">
                  <div className={`w-[30%] truncate text-sm flex items-center gap-2 ${task.type === 'phase' ? 'font-bold text-slate-800' : 'text-slate-500 pl-4'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${task.status === 'completed' ? 'bg-emerald-500' : task.status === 'in-progress' ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                    {task.name}
                  </div>
                  <div className="w-[70%] h-8 bg-slate-50 rounded-lg relative overflow-hidden">
                    <div 
                      className={`absolute top-1 bottom-1 rounded-full cursor-move shadow-sm transition-shadow hover:shadow-md flex items-center justify-center
                        ${task.status === 'completed' ? 'bg-emerald-500' : task.status === 'in-progress' ? 'bg-blue-500' : 'bg-slate-300'}`}
                      style={{ left: `${start}%`, width: `${width}%` }}
                      onMouseDown={(e) => handleMouseDown(e, task, 'move')}
                    >
                      {/* 进度百分比内显 */}
                      <div className="h-full bg-white/20 absolute left-0 top-0" style={{ width: `${task.progress}%` }}></div>
                      <span className="text-[10px] text-white font-bold z-10">{task.progress}%</span>
                      
                      {/* 缩放手柄 */}
                      <div className="absolute left-0 top-0 bottom-0 w-2 cursor-ew-resize hover:bg-white/30" onMouseDown={(e) => handleMouseDown(e, task, 'resize-left')}></div>
                      <div className="absolute right-0 top-0 bottom-0 w-2 cursor-ew-resize hover:bg-white/30" onMouseDown={(e) => handleMouseDown(e, task, 'resize-right')}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
