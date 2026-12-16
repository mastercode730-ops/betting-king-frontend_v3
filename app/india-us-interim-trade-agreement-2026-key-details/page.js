import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "india-us-interim-trade-agreement-2026-key-details";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function IndiaUsInterimTradeAgreement2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
