import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = 'digital-arrest-scam-cbi-case-2565-lakh';
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function DigitalArrestCaseArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
