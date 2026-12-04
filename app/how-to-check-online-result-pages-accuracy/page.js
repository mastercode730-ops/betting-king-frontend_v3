import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = 'how-to-check-online-result-pages-accuracy';
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function OnlineResultPagesAccuracyArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
