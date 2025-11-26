import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  FileText, 
  Table2, 
  ShoppingBag,
  Menu,
  X
} from 'lucide-react';
import { MOCK_DATA } from './constants';
import { AppView } from './types';
import Dashboard from './components/Dashboard';
import SqlLab from './components/SqlLab';
import InsightsReport from './components/InsightsReport';
import DataGrid from './components/DataGrid';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard data={MOCK_DATA} />;
      case AppView.SQL_LAB:
        return <SqlLab />;
      case AppView.INSIGHTS_REPORT:
        return <InsightsReport data={MOCK_DATA} />;
      case AppView.DATA_GRID:
        return <DataGrid data={MOCK_DATA} />;
      default:
        return <Dashboard data={MOCK_DATA} />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView, icon: React.ElementType, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
        ${currentView === view 
          ? 'bg-indigo-600 text-white shadow-md' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <ShoppingBag className="w-8 h-8 text-indigo-600 mr-2" />
            <span className="text-xl font-bold text-gray-900">RetailPulse</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem view={AppView.SQL_LAB} icon={Database} label="SQL Generator" />
            <NavItem view={AppView.INSIGHTS_REPORT} icon={FileText} label="Strategy Report" />
            <NavItem view={AppView.DATA_GRID} icon={Table2} label="Data Source" />
          </nav>

          {/* User Profile Stub */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                JD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                <p className="text-xs text-gray-500 truncate">Senior Analyst</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8">
          <button 
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-md"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <h1 className="text-lg font-semibold text-gray-800">
            {currentView === AppView.DASHBOARD && 'Business Overview'}
            {currentView === AppView.SQL_LAB && 'SQL Query Lab'}
            {currentView === AppView.INSIGHTS_REPORT && 'Strategic Insights'}
            {currentView === AppView.DATA_GRID && 'Data Management'}
          </h1>

          <div className="flex items-center gap-4">
             {/* Header Actions could go here */}
             <span className="text-xs text-gray-400 font-medium px-2 py-1 border border-gray-200 rounded">
                v1.0.0
             </span>
          </div>
        </header>

        {/* View Container */}
        <main className="flex-1 overflow-auto bg-gray-50/50 p-2 md:p-4">
          {renderContent()}
        </main>
      </div>
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
