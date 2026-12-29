import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "india-science-technology-quantum-milestones-2026";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function IndiaScienceTechnologyQuantumMilestones2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
