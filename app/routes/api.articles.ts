import { json, type ActionFunctionArgs, type LoaderFunctionArgs } from '@remix-run/node';
import { prisma } from '../lib/db.server';

// Corresponds to GET /api/articles
export async function loader({ request }: LoaderFunctionArgs) {
  try {
    const articles = await prisma.article.findMany({
      orderBy: {
        updatedAt: 'desc',
      },
    });
    return json(articles);
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    return json({ error: 'Failed to fetch articles' }, { status: 500 });
  }
}

// Corresponds to POST /api/articles
export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return json({ message: 'Method not allowed' }, { status: 405 });
  }

  try {
    const data = await request.json();

    // Basic validation
    if (!data.title || !data.slug || !data.category) {
      return json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newArticle = await prisma.article.create({
      data: {
        title: data.title,
        slug: data.slug,
        content: data.content || '',
        category: data.category,
        status: data.status || 'Draft',
      },
    });
    return json(newArticle, { status: 201 });
  } catch (error: any) {
    console.error('Failed to create article:', error);
    // Handle potential unique constraint violation for slug
    if (error.code === 'P2002') {
      return json({ error: 'An article with this slug already exists' }, { status: 409 });
    }
    return json({ error: 'Failed to create article' }, { status: 500 });
  }
}
