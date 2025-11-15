
import React from 'react';

interface HeaderProps {
  title: string;
  leading?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, leading }) => {
  return (
    <header className="flex items-center h-16 px-6 lg:px-8 bg-card border-b border-border flex-shrink-0">
      <div className="flex items-center gap-4">
        {leading}
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      </div>
      {/* User profile section can be added here */}
    </header>
  );
};

export default Header;
