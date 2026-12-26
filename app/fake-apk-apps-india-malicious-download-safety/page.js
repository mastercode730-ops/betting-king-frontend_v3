import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "fake-apk-apps-india-malicious-download-safety";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function FakeApkAppsIndiaMaliciousDownloadSafetyArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
