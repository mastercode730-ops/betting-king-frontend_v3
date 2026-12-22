import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "panchkula-fake-challan-sms-fraud-case-2026";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function PanchkulaFakeChallanSmsFraudCase2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
