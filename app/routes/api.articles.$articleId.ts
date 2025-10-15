import { json, type ActionFunctionArgs } from '@remix-run/node';
import { prisma } from '../lib/db.server';

// Corresponds to PATCH /api/articles/:articleId and DELETE /api/articles/:articleId
export async function action({ request, params }: ActionFunctionArgs) {
  const { articleId } = params;

  if (!articleId) {
    return json({ error: 'Article ID is required' }, { status: 400 });
  }

  switch (request.method) {
    case 'PATCH': {
      try {
        const data = await request.json();
        const updatedArticle = await prisma.article.update({
          where: { id: articleId },
          data: {
            title: data.title,
            slug: data.slug,
            content: data.content,
            category: data.category,
            status: data.status,
          },
        });
        return json(updatedArticle);
      } catch (error) {
        console.error(`Failed to update article ${articleId}:`, error);
        return json({ error: `Failed to update article` }, { status: 500 });
      }
    }
    case 'DELETE': {
      try {
        await prisma.article.delete({
          where: { id: articleId },
        });
        return json({ success: true }, { status: 200 });
      } catch (error) {
        console.error(`Failed to delete article ${articleId}:`, error);
        return json({ error: `Failed to delete article` }, { status: 500 });
      }
    }
    default: {
      return json({ message: 'Method not allowed' }, { status: 405 });
    }
  }
}
