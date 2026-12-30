import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "sbi-data-exposure-4280-customers-october-2026";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function SbiDataExposure4280CustomersOctober2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
