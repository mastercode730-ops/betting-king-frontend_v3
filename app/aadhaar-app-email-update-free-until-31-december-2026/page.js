import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "aadhaar-app-email-update-free-until-31-december-2026";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function AadhaarAppEmailUpdateFreeUntilDec2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
