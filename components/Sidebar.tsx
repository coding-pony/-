
import React from 'react';
import { 
  LayoutDashboard, 
  Network, 
  BarChart3, 
  Clock, 
  Users, 
  FileSpreadsheet,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: '仪表盘', icon: LayoutDashboard },
    { id: 'breakdown', label: '项目分解', icon: Network },
    { id: 'gantt', label: '进度计划 (甘特图)', icon: Clock },
    { id: 'resources', label: '资源管理', icon: Users },
    { id: 'reports', label: '自动报表', icon: FileSpreadsheet },
    { id: 'analysis', label: 'AI 洞察', icon: BarChart3 },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">
          F
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none">FlowSync</h1>
          <p className="text-xs text-slate-400 mt-1">企业专业版</p>
        </div>
      </div>
      
      <nav className="flex-1 mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <button className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
          <Settings size={20} />
          <span className="font-medium">系统设置</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
