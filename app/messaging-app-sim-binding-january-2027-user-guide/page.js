import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "messaging-app-sim-binding-january-2027-user-guide";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function MessagingAppSimBinding2027Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
