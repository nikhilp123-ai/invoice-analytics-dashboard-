
import React from 'react';
import { AppView } from '../../types';
import Icon from '../ui/Icon';

interface SidebarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  view: AppView;
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ view, label, icon, isActive, onClick }) => (
  <li>
    <a
      href={`#${view}`}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`flex items-center p-3 my-1 rounded-lg transition-colors ${
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}
    >
      <Icon name={icon} className="w-5 h-5 mr-3" />
      <span className="font-medium">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isSidebarOpen, setIsSidebarOpen }) => {
  const handleNavigation = (view: AppView) => {
    setCurrentView(view);
    setIsSidebarOpen(false); // Close sidebar on navigation in mobile
  };

  return (
    <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border p-4
        flex-col flex transition-transform duration-300 ease-in-out
        lg:static lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <Icon name="logo" className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold ml-2">Analytics</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 rounded-md hover:bg-muted" aria-label="Close sidebar">
            <Icon name="x" className="w-6 h-6" />
        </button>
      </div>
      <nav>
        <ul>
          <NavItem
            view={AppView.DASHBOARD}
            label="Dashboard"
            icon="dashboard"
            isActive={currentView === AppView.DASHBOARD}
            onClick={() => handleNavigation(AppView.DASHBOARD)}
          />
          <NavItem
            view={AppView.CHAT}
            label="Chat with Data"
            icon="chat"
            isActive={currentView === AppView.CHAT}
            onClick={() => handleNavigation(AppView.CHAT)}
          />
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
