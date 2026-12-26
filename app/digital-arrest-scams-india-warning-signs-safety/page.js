import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "digital-arrest-scams-india-warning-signs-safety";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function DigitalArrestScamsIndiaWarningSignsSafetyArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
