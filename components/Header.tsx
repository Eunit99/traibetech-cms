
import React from 'react';
import type { ViewType } from '../types';

interface HeaderProps {
    currentView: ViewType;
    setCurrentView: (view: ViewType) => void;
}

const TraibeTechLogo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <svg className="w-8 h-8 text-brand-accent" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 15.5v-5l-3.75 3.75L5.34 14.84l5.16-5.16h2.99v5.82h-2v-3.5l3.75 3.75 1.41-1.41-5.16-5.16H18.5v-2H6.5v2h3.25L15 15.25V17.5h-4.5z"/>
        </svg>
        <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-wide">TraibeTech</span>
            <span className="text-xs text-gray-400 -mt-1">Content Management</span>
        </div>
    </div>
);

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
    const activeClass = "bg-brand-accent text-white";
    const inactiveClass = "bg-brand-secondary text-gray-300 hover:bg-gray-600";
    
    return (
        <header className="flex items-center justify-between p-3 bg-brand-primary shadow-md z-10">
            <TraibeTechLogo />
            <div className="flex items-center bg-brand-secondary rounded-lg p-1">
                <button
                    onClick={() => setCurrentView('editor')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${currentView === 'editor' ? activeClass : inactiveClass}`}
                >
                    Editor View
                </button>
                <button
                    onClick={() => setCurrentView('list')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${currentView === 'list' ? activeClass : inactiveClass}`}
                >
                    Article List
                </button>
            </div>
        </header>
    );
};

export default Header;
