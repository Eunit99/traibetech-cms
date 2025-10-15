
import React, { useState, useEffect } from 'react';
import type { Article, ArticleStatus } from '../types';
import { useArticles } from '../hooks/useArticles';
import { TrashIcon } from './icons/TrashIcon';
import { EyeIcon } from './icons/EyeIcon';

interface EditorProps {
    article: Article | null;
}

const Editor: React.FC<EditorProps> = ({ article }) => {
    const { saveArticle, deleteArticle } = useArticles();
    const [formData, setFormData] = useState<Partial<Article>>({
        title: '',
        slug: '',
        category: '',
        content: '',
        status: 'Draft',
    });
    const [isPreview, setIsPreview] = useState(false);
    
    useEffect(() => {
        if (article) {
            setFormData(article);
        } else {
            setFormData({
                title: 'New Article',
                slug: 'new-article',
                category: 'General',
                content: '# Start writing your masterpiece...',
                status: 'Draft',
            });
        }
    }, [article]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (name === 'title') {
            const slug = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
            setFormData(prev => ({...prev, slug}));
        }
    };

    const handleSave = () => {
        saveArticle(formData as Article);
        alert('Article saved successfully!');
    };

    const handleDelete = () => {
        if (article && window.confirm(`Are you sure you want to delete "${article.title}"?`)) {
            deleteArticle(article.id);
        }
    };

    return (
        <div className="flex-1 bg-white flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex-1 min-w-0">
                    <h1 className="text-xl font-bold text-gray-800 truncate">{formData.title || "New Article"}</h1>
                    <p className="text-sm text-gray-500">
                        Status: <span className={`font-semibold ${formData.status === 'Published' ? 'text-green-600' : 'text-yellow-600'}`}>{formData.status}</span>
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <button onClick={() => setIsPreview(!isPreview)} className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
                        <EyeIcon className="w-4 h-4 mr-2"/>
                        {isPreview ? 'Edit' : 'Preview'}
                    </button>
                    {article && (
                         <button onClick={handleDelete} className="p-2 text-red-500 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-red-50 hover:text-red-700">
                             <TrashIcon className="w-5 h-5"/>
                         </button>
                    )}
                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">
                        Save Article
                    </button>
                </div>
            </div>
            
            {isPreview ? (
                <div className="p-8 overflow-y-auto prose lg:prose-xl max-w-none">
                    <h1>{formData.title}</h1>
                    <div dangerouslySetInnerHTML={{ __html: formData.content || '' }} />
                </div>
            ) : (
                <div className="flex flex-col p-4 space-y-4 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                            <input
                                type="text"
                                id="slug"
                                name="slug"
                                value={formData.slug}
                                onChange={handleInputChange}
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
                                readOnly
                            />
                        </div>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <input
                                type="text"
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option>Draft</option>
                                <option>Published</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">Content (Markdown)</label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleInputChange}
                            rows={20}
                            className="w-full p-2 border border-gray-300 rounded-md shadow-sm font-mono text-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Write your article content here..."
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Editor;
