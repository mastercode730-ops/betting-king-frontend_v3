import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "ahmedabad-pension-apk-fraud-case";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function AhmedabadPensionApkFraudCaseArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
