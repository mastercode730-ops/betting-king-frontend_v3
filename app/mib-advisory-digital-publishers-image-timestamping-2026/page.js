import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = 'mib-advisory-digital-publishers-image-timestamping-2026';
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function MibAdvisoryImageTimestampingArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
