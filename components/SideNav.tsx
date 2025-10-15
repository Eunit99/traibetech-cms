
import React, { useState, useMemo } from 'react';
import { useArticles } from '../hooks/useArticles';
import { FolderIcon } from './icons/FolderIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { PlusIcon } from './icons/PlusIcon';
import type { Article } from '../types';

interface SideNavProps {
    onSelectArticle: (id: string) => void;
    onCreateNew: () => void;
}

interface Category {
    name: string;
    articles: Article[];
}

const SideNav: React.FC<SideNavProps> = ({ onSelectArticle, onCreateNew }) => {
    const { articles, selectedArticleId } = useArticles();
    const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});

    const categories = useMemo(() => {
        const grouped = articles.reduce((acc, article) => {
            const category = article.category || 'Uncategorized';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(article);
            return acc;
        }, {} as Record<string, Article[]>);

        return Object.keys(grouped).sort().map(name => ({
            name,
            articles: grouped[name].sort((a, b) => a.title.localeCompare(b.title)),
        }));
    }, [articles]);
    
    const toggleCategory = (name: string) => {
        setOpenCategories(prev => ({ ...prev, [name]: !prev[name] }));
    };

    return (
        <aside className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-700">Articles</h2>
                <button onClick={onCreateNew} className="flex items-center justify-center p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors duration-200" title="Create New Article">
                    <PlusIcon className="w-5 h-5" />
                </button>
            </div>
            <nav className="flex-1 space-y-2">
                {categories.map(category => (
                    <div key={category.name}>
                        <button onClick={() => toggleCategory(category.name)} className="w-full flex items-center text-left py-2 px-3 rounded-md text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            {openCategories[category.name] ? <ChevronDownIcon className="w-5 h-5 mr-2" /> : <ChevronRightIcon className="w-5 h-5 mr-2" />}
                            <FolderIcon className="w-5 h-5 mr-2 text-yellow-500" />
                            <span className="font-medium flex-1 truncate">{category.name}</span>
                            <span className="text-xs bg-gray-300 text-gray-600 rounded-full px-2 py-0.5">{category.articles.length}</span>
                        </button>
                        {openCategories[category.name] && (
                            <ul className="pl-6 mt-1 border-l-2 border-gray-200">
                                {category.articles.map(article => (
                                    <li key={article.id}>
                                        <button 
                                            onClick={() => onSelectArticle(article.id)}
                                            className={`w-full flex items-center text-left py-2 px-3 rounded-md text-sm truncate transition-colors duration-150 ${
                                                selectedArticleId === article.id
                                                    ? 'bg-blue-100 text-blue-700 font-semibold'
                                                    : 'text-gray-500 hover:bg-gray-200'
                                            }`}
                                        >
                                            <DocumentTextIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                                            {article.title}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </nav>
        </aside>
    );
};

export default SideNav;
