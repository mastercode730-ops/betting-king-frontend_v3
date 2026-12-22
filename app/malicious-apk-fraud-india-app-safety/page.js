import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "malicious-apk-fraud-india-app-safety";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function MaliciousApkFraudIndiaAppSafetyArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
