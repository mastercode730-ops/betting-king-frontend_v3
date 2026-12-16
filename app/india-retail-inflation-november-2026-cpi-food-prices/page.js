import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "india-retail-inflation-november-2026-cpi-food-prices";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function NovemberInflationCpi2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
