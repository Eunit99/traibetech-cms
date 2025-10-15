import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SideNav from './components/SideNav';
import Editor from './components/Editor';
import ArticleList from './components/ArticleList';
import type { ViewType } from './types';
import { useArticles } from './hooks/useArticles';


const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-accent"></div>
    </div>
);


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('editor');
  const { selectedArticle, setSelectedArticleId, createNewArticle, isLoading } = useArticles();

  const handleCreateNew = useCallback(() => {
    createNewArticle();
    setCurrentView('editor');
  }, [createNewArticle]);

  const handleSelectArticle = useCallback((id: string) => {
    setSelectedArticleId(id);
    setCurrentView('editor');
  }, [setSelectedArticleId]);

  return (
    <div className="flex flex-col h-screen font-sans text-gray-800 bg-gray-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex flex-1 overflow-hidden">
        {isLoading ? <LoadingSpinner /> : (
          currentView === 'editor' ? (
            <div className="flex flex-1 overflow-hidden">
              <SideNav 
                onSelectArticle={handleSelectArticle} 
                onCreateNew={handleCreateNew} 
              />
              <Editor key={selectedArticle?.id || 'new'} article={selectedArticle} />
            </div>
          ) : (
            <ArticleList onEditArticle={handleSelectArticle} />
          )
        )}
      </main>
    </div>
  );
};

export default App;