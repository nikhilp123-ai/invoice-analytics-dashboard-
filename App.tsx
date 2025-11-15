
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardView from './views/DashboardView';
import ChatView from './views/ChatView';
import { AppView } from './types';
import Icon from './components/ui/Icon';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <DashboardView />;
      case AppView.CHAT:
        return <ChatView />;
      default:
        return <DashboardView />;
    }
  };

  const getTitle = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return 'Dashboard';
      case AppView.CHAT:
        return 'Chat with Data';
      default:
        return 'Dashboard';
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={getTitle()}
          leading={
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-md hover:bg-muted"
              aria-label="Open sidebar"
            >
              <Icon name="menu" className="w-6 h-6" />
            </button>
          }
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
      {isSidebarOpen && (
          <div 
            onClick={() => setIsSidebarOpen(false)} 
            className="lg:hidden fixed inset-0 bg-black/50 z-30"
            aria-hidden="true"
          ></div>
      )}
    </div>
  );
};

export default App;
