import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "digital-arrest-scam-warning-india-how-to-stay-safe";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function DigitalArrestScamWarningIndiaHowToStaySafeArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
