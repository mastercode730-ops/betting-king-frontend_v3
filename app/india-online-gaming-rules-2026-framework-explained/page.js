import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "india-online-gaming-rules-2026-framework-explained";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function OnlineGamingRules2026FrameworkArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
