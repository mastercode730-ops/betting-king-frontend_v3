import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "uttarakhand-digital-arrest-scam-cyber-safety";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function UttarakhandDigitalArrestScamCyberSafetyArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
