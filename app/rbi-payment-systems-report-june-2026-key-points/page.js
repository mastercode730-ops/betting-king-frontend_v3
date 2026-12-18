import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "rbi-payment-systems-report-june-2026-key-points";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function RbiPaymentSystemsReportJune2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
