
import React from 'react';
import { useArticles } from '../hooks/useArticles';
import { PencilIcon } from './icons/PencilIcon';
import type { Article } from '../types';

interface ArticleListProps {
    onEditArticle: (id: string) => void;
}

const ArticleList: React.FC<ArticleListProps> = ({ onEditArticle }) => {
    const { articles } = useArticles();

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    return (
        <div className="flex-1 p-8 bg-white overflow-x-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Articles</h1>
            <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                <table className="w-full text-sm text-left text-gray-600">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-semibold">Title</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Category</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Status</th>
                            <th scope="col" className="px-6 py-3 font-semibold">Last Updated</th>
                            <th scope="col" className="px-6 py-3 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map((article: Article) => (
                            <tr key={article.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {article.title}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">{article.category}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        article.status === 'Published'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {article.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {formatDate(article.updatedAt)}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => onEditArticle(article.id)} className="flex items-center ml-auto font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200">
                                        <PencilIcon className="w-4 h-4 mr-1" />
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {articles.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        <p>No articles found.</p>
                        <p className="text-sm mt-2">Create your first article from the Editor view.</p>
                    </div>
                 )}
            </div>
        </div>
    );
};

export default ArticleList;
