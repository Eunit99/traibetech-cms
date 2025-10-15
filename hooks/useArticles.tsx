import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback, useEffect } from 'react';
import type { Article } from '../types';

interface ArticlesContextType {
  articles: Article[];
  selectedArticleId: string | null;
  selectedArticle: Article | null;
  isLoading: boolean;
  error: string | null;
  setSelectedArticleId: (id: string | null) => void;
  saveArticle: (articleData: Partial<Article>) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  createNewArticle: () => void;
  refetchArticles: () => void;
}

const ArticlesContext = createContext<ArticlesContextType | undefined>(undefined);

export const ArticlesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/articles');
      if (!response.ok) {
        throw new Error('Failed to fetch articles');
      }
      const data: Article[] = await response.json();
      setArticles(data);
      if (data.length > 0 && !selectedArticleId) {
        setSelectedArticleId(data[0].id);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [selectedArticleId]);

  useEffect(() => {
    fetchArticles();
  }, []); // Removed fetchArticles from dependency array to prevent re-fetching on every state change

  const selectedArticle = useMemo(() => {
    return articles.find(a => a.id === selectedArticleId) || null;
  }, [articles, selectedArticleId]);

  const saveArticle = useCallback(async (articleData: Partial<Article>) => {
    try {
      const isNew = !articleData.id;
      const url = isNew ? '/api/articles' : `/api/articles/${articleData.id}`;
      const method = isNew ? 'POST' : 'PATCH';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(articleData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to ${isNew ? 'create' : 'update'} article`);
      }

      const savedArticle: Article = await response.json();

      setArticles(prevArticles => {
        if (isNew) {
          return [...prevArticles, savedArticle];
        }
        return prevArticles.map(a => a.id === savedArticle.id ? savedArticle : a);
      });
      setSelectedArticleId(savedArticle.id);

    } catch (err: any) {
      setError(err.message);
      alert(`Error: ${err.message}`);
    }
  }, []);

  const deleteArticle = useCallback(async (id: string) => {
    try {
      const response = await fetch(`/api/articles/${id}`, { method: 'DELETE' });

      if (!response.ok) {
        throw new Error('Failed to delete article');
      }

      setArticles(prev => prev.filter(a => a.id !== id));

      if (selectedArticleId === id) {
        const remainingArticles = articles.filter(a => a.id !== id);
        setSelectedArticleId(remainingArticles.length > 0 ? remainingArticles[0].id : null);
      }

    } catch (err: any) {
      setError(err.message);
      alert(`Error: ${err.message}`);
    }
  }, [articles, selectedArticleId]);

  const createNewArticle = useCallback(() => {
    setSelectedArticleId(null);
  }, []);

  const value = {
    articles,
    selectedArticleId,
    selectedArticle,
    isLoading,
    error,
    setSelectedArticleId,
    saveArticle,
    deleteArticle,
    createNewArticle,
    refetchArticles: fetchArticles
  };

  return <ArticlesContext.Provider value={value}>{children}</ArticlesContext.Provider>;
};

export const useArticles = (): ArticlesContextType => {
  const context = useContext(ArticlesContext);
  if (context === undefined) {
    throw new Error('useArticles must be used within an ArticlesProvider');
  }
  return context;
};