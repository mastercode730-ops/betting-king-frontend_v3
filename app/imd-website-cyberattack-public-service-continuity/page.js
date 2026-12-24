import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "imd-website-cyberattack-public-service-continuity";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function ImdWebsiteCyberattackPublicServiceContinuityArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
