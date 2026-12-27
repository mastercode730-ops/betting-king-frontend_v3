import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "cert-in-apple-security-alert-december-2026-update-devices";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function CertInAppleSecurityAlertDecember2026UpdateDevicesArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
