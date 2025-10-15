
export type ArticleStatus = 'Draft' | 'Published';

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: string;
  status: ArticleStatus;
  createdAt: string;
  updatedAt: string;
}

export type ViewType = 'editor' | 'list';
