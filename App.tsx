
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import GanttChart from './components/GanttChart';
import ManpowerMetrics from './components/ManpowerMetrics';
import { INITIAL_PROJECT_DATA, MOCK_RESOURCES } from './constants';
import { geminiService } from './services/geminiService';
import { ProjectNode } from './types';
import { 
  Plus, 
  Zap, 
  Cpu, 
  Clock, 
  HardHat, 
  FileSpreadsheet, 
  Download,
  AlertCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [projectData, setProjectData] = useState<ProjectNode>(INITIAL_PROJECT_DATA);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  // 任务更新逻辑：递归查找并更新节点
  const handleUpdateTask = useCallback((taskId: string, start: string, end: string) => {
    const updateNode = (node: ProjectNode): ProjectNode => {
      if (node.id === taskId) return { ...node, startDate: start, endDate: end };
      if (node.children) return { ...node, children: node.children.map(updateNode) };
      return node;
    };
    setProjectData(prev => updateNode(prev));
  }, []);

  const handleAiBreakdown = async () => {
    if (!aiPrompt) return;
    setIsAiLoading(true);
    try {
      const result = await geminiService.generateProjectBreakdown(aiPrompt);
      // 这里的 result 需适配 ProjectNode 结构，简单起见我们追加到 mock 数据
      const newNode: ProjectNode = {
        id: `ai-${Date.now()}`,
        name: result.name || aiPrompt,
        type: 'project',
        status: 'in-progress',
        progress: 10,
        startDate: '2024-03-01',
        endDate: '2024-06-30',
        children: result.children.map((c: any) => ({
          ...c,
          id: `ai-phase-${Math.random()}`,
          type: 'phase',
          status: 'pending',
          progress: 0
        }))
      };
      setProjectData(newNode);
      setActiveTab('gantt');
    } catch (err) {
      console.error(err);
      alert('AI 生成失败，请检查网络或 API Key。');
    } finally {
      setIsAiLoading(false);
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '项目总进度', value: `${projectData.progress}%`, icon: Zap, color: 'text-blue-600', bg: 'bg-blue-100' },
          { label: '在场作业班组', value: '14 组', icon: HardHat, color: 'text-orange-600', bg: 'bg-orange-100' },
          { label: '关键路径负荷', value: '88%', icon: Cpu, color: 'text-purple-600', bg: 'bg-purple-100' },
          { label: '预计交付天数', value: '112 天', icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-100' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className={`${item.bg} ${item.color} p-3 rounded-xl`}><item.icon size={24} /></div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">{item.label}</p>
              <h4 className="text-xl font-extrabold text-slate-800">{item.value}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ManpowerMetrics />
          <GanttChart project={projectData} onUpdateTask={handleUpdateTask} />
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Plus className="text-blue-600" size={20} /> AI 智能拆解流程
            </h3>
            <p className="text-sm text-slate-500 mb-4">输入项目类型，AI 自动同步标准化施工逻辑</p>
            <textarea 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-3 outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="例如：30层住宅主体结构、地下车库防水工程..."
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
            />
            <button 
              onClick={handleAiBreakdown}
              disabled={isAiLoading}
              className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
            >
              {isAiLoading ? 'AI 思考中...' : '生成标准化流程表'}
            </button>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2"><FileSpreadsheet size={20} /> 自动化报表中心</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm transition-all group">
                <span>每日用工分布.xlsx</span>
                <Download size={16} className="text-slate-500 group-hover:text-white" />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm transition-all group">
                <span>班组效能分析.py</span>
                <Download size={16} className="text-slate-500 group-hover:text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-slate-900">FlowSync Pro</h1>
            <p className="text-slate-500 font-medium">流程标准化与信息同步系统</p>
          </div>
          <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            云端数据已同步
          </div>
        </header>

        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'gantt' && <GanttChart project={projectData} onUpdateTask={handleUpdateTask} />}
        {activeTab === 'resources' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">资源名称</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">类型</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">进场时间</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">预计退场</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">当前状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_RESOURCES.map(res => (
                  <tr key={res.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-700">{res.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{res.type}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{res.entryDate}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{res.exitDate}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${res.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                        {res.status === 'active' ? '在场运行' : '待命/退场'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
