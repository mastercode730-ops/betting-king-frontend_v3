import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "upi-fraud-india-payment-safety-checklist";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function UpiFraudIndiaPaymentSafetyChecklistArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
